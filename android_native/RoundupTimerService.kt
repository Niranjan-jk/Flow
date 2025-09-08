// RoundupTimerService.kt
// Native Android foreground service for accurate timer functionality

package com.roundup.app

import android.app.*
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.media.MediaPlayer
import android.media.SoundPool
import android.os.*
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import java.util.*

class RoundupTimerService : Service() {
    companion object {
        const val CHANNEL_ID = "TimerServiceChannel"
        const val NOTIFICATION_ID = 1
        
        // Intent actions
        const val ACTION_START = "com.roundup.app.action.START"
        const val ACTION_PAUSE = "com.roundup.app.action.PAUSE"
        const val ACTION_RESUME = "com.roundup.app.action.RESUME"
        const val ACTION_STOP = "com.roundup.app.action.STOP"
        const val ACTION_SKIP = "com.roundup.app.action.SKIP"
        
        // Broadcast events
        const val EVENT_TIMER_TICK = "com.roundup.app.EVENT_TIMER_TICK"
        const val EVENT_STATE_CHANGE = "com.roundup.app.EVENT_STATE_CHANGE"
        const val EVENT_TIMER_FINISHED = "com.roundup.app.EVENT_TIMER_FINISHED"
        
        // Timer states
        const val STATE_IDLE = "idle"
        const val STATE_PRECOUNTDOWN = "precountdown"
        const val STATE_RUNNING = "running"
        const val STATE_REST = "rest"
        const val STATE_PAUSED = "paused"
        const val STATE_FINISHED = "finished"
    }
    
    private lateinit var timer: Timer
    private lateinit var soundPool: SoundPool
    private val soundMap = mutableMapOf<String, Int>()
    
    private var isRunning = false
    private var isPaused = false
    private var currentState = STATE_IDLE
    
    // Timer parameters
    private var totalTime = 0
    private var timeRemaining = 0
    private var currentRound = 1
    private var totalRounds = 12
    private var roundLength = 180
    private var restLength = 60
    
    // Wake lock to keep CPU awake
    private lateinit var wakeLock: PowerManager.WakeLock
    
    override fun onCreate() {
        super.onCreate()
        
        createNotificationChannel()
        initializeSoundPool()
        acquireWakeLock()
    }
    
    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        when (intent?.action) {
            ACTION_START -> startTimer(intent)
            ACTION_PAUSE -> pauseTimer()
            ACTION_RESUME -> resumeTimer()
            ACTION_STOP -> stopTimer()
            ACTION_SKIP -> skipRound()
        }
        
        return START_STICKY
    }
    
    override fun onBind(intent: Intent?): IBinder? {
        return null
    }
    
    override fun onDestroy() {
        super.onDestroy()
        stopTimer()
        releaseWakeLock()
        soundPool.release()
    }
    
    private fun startTimer(intent: Intent) {
        // Extract parameters from intent
        totalRounds = intent.getIntExtra("rounds", 12)
        roundLength = intent.getIntExtra("roundLength", 180)
        restLength = intent.getIntExtra("restLength", 60)
        val warmup = intent.getIntExtra("warmup", 0)
        val cooldown = intent.getIntExtra("cooldown", 0)
        val preRoundCountdown = intent.getIntExtra("preRoundCountdown", 3)
        
        // Initialize timer
        currentRound = 1
        totalTime = if (warmup > 0) warmup else roundLength
        timeRemaining = totalTime
        
        isRunning = true
        isPaused = false
        currentState = if (warmup > 0) STATE_RUNNING else STATE_PRECOUNTDOWN
        
        startForeground(NOTIFICATION_ID, createNotification())
        
        // Start the timer
        timer = Timer()
        timer.scheduleAtFixedRate(object : TimerTask() {
            override fun run() {
                if (!isPaused) {
                    onTimerTick()
                }
            }
        }, 0, 1000)
        
        sendStateChangeBroadcast()
    }
    
    private fun pauseTimer() {
        isPaused = true
        currentState = STATE_PAUSED
        updateNotification()
        sendStateChangeBroadcast()
    }
    
    private fun resumeTimer() {
        isPaused = false
        currentState = if (currentRound % 2 == 1) STATE_RUNNING else STATE_REST
        updateNotification()
        sendStateChangeBroadcast()
    }
    
    private fun stopTimer() {
        isRunning = false
        isPaused = false
        
        try {
            timer.cancel()
        } catch (e: Exception) {
            // Timer might already be cancelled
        }
        
        stopForeground(true)
        stopSelf()
        
        currentState = STATE_IDLE
        sendStateChangeBroadcast()
    }
    
    private fun skipRound() {
        // Move to next round or finish if at end
        if (currentRound < totalRounds * 2 - 1) {
            currentRound++
            totalTime = if (currentRound % 2 == 1) roundLength else restLength
            timeRemaining = totalTime
            
            currentState = if (currentRound % 2 == 1) STATE_RUNNING else STATE_REST
            playSound("round_bell_short")
        } else {
            finishTimer()
        }
        
        updateNotification()
        sendStateChangeBroadcast()
    }
    
    private fun onTimerTick() {
        timeRemaining--
        
        // Send tick broadcast
        val intent = Intent(EVENT_TIMER_TICK)
        intent.putExtra("timeRemaining", timeRemaining)
        intent.putExtra("currentRound", currentRound)
        sendBroadcast(intent)
        
        // Check if round/rest is finished
        if (timeRemaining <= 0) {
            onRoundFinished()
        } else if (timeRemaining <= 3) {
            // Play countdown beeps for last 3 seconds
            playSound("countdown_beep_1")
        }
    }
    
    private fun onRoundFinished() {
        if (currentRound < totalRounds * 2 - 1) {
            // Move to next round/rest
            currentRound++
            totalTime = if (currentRound % 2 == 1) roundLength else restLength
            timeRemaining = totalTime
            
            currentState = if (currentRound % 2 == 1) STATE_RUNNING else STATE_REST
            
            // Play appropriate sound
            if (currentRound % 2 == 1) {
                playSound("round_bell_short")
            } else {
                playSound("rest_tone")
            }
        } else {
            // Timer finished
            finishTimer()
        }
        
        updateNotification()
        sendStateChangeBroadcast()
    }
    
    private fun finishTimer() {
        isRunning = false
        currentState = STATE_FINISHED
        
        playSound("round_bell_double")
        playSound("session_end_fanfare")
        
        // Send finished broadcast
        val intent = Intent(EVENT_TIMER_FINISHED)
        sendBroadcast(intent)
        
        // Stop the service after a delay to allow sounds to play
        Handler(Looper.getMainLooper()).postDelayed({
            stopForeground(true)
            stopSelf()
        }, 3000)
    }
    
    private fun createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                CHANNEL_ID,
                "Timer Service",
                NotificationManager.IMPORTANCE_LOW
            ).apply {
                description = "Shows timer status and controls"
            }
            
            val notificationManager = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            notificationManager.createNotificationChannel(channel)
        }
    }
    
    private fun createNotification(): Notification {
        val pauseIntent = Intent(this, TimerActionReceiver::class.java).apply {
            action = ACTION_PAUSE
        }
        
        val stopIntent = Intent(this, TimerActionReceiver::class.java).apply {
            action = ACTION_STOP
        }
        
        val pendingPauseIntent = PendingIntent.getBroadcast(this, 0, pauseIntent, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        val pendingStopIntent = PendingIntent.getBroadcast(this, 0, stopIntent, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        
        return NotificationCompat.Builder(this, CHANNEL_ID)
            .setContentTitle("Flow Timer")
            .setContentText("Round $currentRound: ${formatTime(timeRemaining)}")
            .setSmallIcon(R.drawable.ic_notification)
            .addAction(R.drawable.ic_pause, "Pause", pendingPauseIntent)
            .addAction(R.drawable.ic_stop, "Stop", pendingStopIntent)
            .setOngoing(true)
            .build()
    }
    
    private fun updateNotification() {
        val notification = createNotification()
        val notificationManager = NotificationManagerCompat.from(this)
        notificationManager.notify(NOTIFICATION_ID, notification)
    }
    
    private fun initializeSoundPool() {
        soundPool = SoundPool.Builder()
            .setMaxStreams(5)
            .build()
        
        // Load sounds (these should be in res/raw/)
        try {
            soundMap["round_bell_short"] = soundPool.load(this, R.raw.round_bell_short, 1)
            soundMap["round_bell_double"] = soundPool.load(this, R.raw.round_bell_double, 1)
            soundMap["glove_whoosh"] = soundPool.load(this, R.raw.glove_whoosh, 1)
            soundMap["countdown_beep_1"] = soundPool.load(this, R.raw.countdown_beep_1, 1)
            soundMap["session_end_fanfare"] = soundPool.load(this, R.raw.session_end_fanfare, 1)
            soundMap["click_soft"] = soundPool.load(this, R.raw.click_soft, 1)
            soundMap["rest_tone"] = soundPool.load(this, R.raw.rest_tone, 1)
        } catch (e: Exception) {
            // Handle case where sound files are not available
        }
    }
    
    private fun playSound(soundName: String) {
        soundMap[soundName]?.let { soundId ->
            soundPool.play(soundId, 1.0f, 1.0f, 1, 0, 1.0f)
        }
    }
    
    private fun acquireWakeLock() {
        val powerManager = getSystemService(Context.POWER_SERVICE) as PowerManager
        wakeLock = powerManager.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "Flow::TimerWakeLock")
        wakeLock.acquire(30 * 60 * 1000L) // 30 minutes
    }
    
    private fun releaseWakeLock() {
        if (wakeLock.isHeld) {
            wakeLock.release()
        }
    }
    
    private fun sendStateChangeBroadcast() {
        val intent = Intent(EVENT_STATE_CHANGE)
        intent.putExtra("state", currentState)
        sendBroadcast(intent)
    }
    
    private fun formatTime(seconds: Int): String {
        val mins = seconds / 60
        val secs = seconds % 60
        return String.format("%02d:%02d", mins, secs)
    }
    
    // Broadcast receiver for timer actions
    class TimerActionReceiver : BroadcastReceiver() {
        override fun onReceive(context: Context, intent: Intent) {
            val serviceIntent = Intent(context, RoundupTimerService::class.java)
            serviceIntent.action = intent.action
            context.startService(serviceIntent)
        }
    }
}