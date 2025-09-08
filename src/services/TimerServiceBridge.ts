// TimerServiceBridge.ts
// This is a bridge to the native Android service

import { NativeModules, NativeEventEmitter, Platform } from 'react-native';

// Define the native module interface
interface NativeTimerService {
  startTimer(
    routineId: string,
    rounds: number,
    roundLength: number,
    restLength: number,
    warmup?: number,
    cooldown?: number,
    preRoundCountdown?: number
  ): Promise<void>;
  
  pauseTimer(): Promise<void>;
  
  resumeTimer(): Promise<void>;
  
  stopTimer(): Promise<void>;
  
  skipRound(): Promise<void>;
  
  requestPermissions(): Promise<boolean>;
  
  isServiceForegrounded(): Promise<boolean>;
}

// Get the native module
const { RoundupTimerService } = NativeModules as {
  RoundupTimerService?: NativeTimerService;
};

// Create event emitter for receiving updates from native service
const eventEmitter = new NativeEventEmitter(
  Platform.OS === 'android' ? RoundupTimerService : undefined
);

// Timer service bridge class
class TimerServiceBridge {
  private static instance: TimerServiceBridge;
  private listeners: Map<string, Function> = new Map();

  private constructor() {}

  static getInstance(): TimerServiceBridge {
    if (!TimerServiceBridge.instance) {
      TimerServiceBridge.instance = new TimerServiceBridge();
    }
    return TimerServiceBridge.instance;
  }

  // Start the timer with routine parameters
  async startTimer(
    routineId: string,
    rounds: number,
    roundLength: number,
    restLength: number,
    warmup?: number,
    cooldown?: number,
    preRoundCountdown: number = 3
  ): Promise<void> {
    if (!RoundupTimerService) {
      console.warn('Native timer service not available');
      return;
    }

    try {
      await RoundupTimerService.startTimer(
        routineId,
        rounds,
        roundLength,
        restLength,
        warmup,
        cooldown,
        preRoundCountdown
      );
    } catch (error) {
      console.error('Failed to start timer:', error);
      throw error;
    }
  }

  // Pause the timer
  async pauseTimer(): Promise<void> {
    if (!RoundupTimerService) {
      console.warn('Native timer service not available');
      return;
    }

    try {
      await RoundupTimerService.pauseTimer();
    } catch (error) {
      console.error('Failed to pause timer:', error);
      throw error;
    }
  }

  // Resume the timer
  async resumeTimer(): Promise<void> {
    if (!RoundupTimerService) {
      console.warn('Native timer service not available');
      return;
    }

    try {
      await RoundupTimerService.resumeTimer();
    } catch (error) {
      console.error('Failed to resume timer:', error);
      throw error;
    }
  }

  // Stop the timer
  async stopTimer(): Promise<void> {
    if (!RoundupTimerService) {
      console.warn('Native timer service not available');
      return;
    }

    try {
      await RoundupTimerService.stopTimer();
    } catch (error) {
      console.error('Failed to stop timer:', error);
      throw error;
    }
  }

  // Skip current round
  async skipRound(): Promise<void> {
    if (!RoundupTimerService) {
      console.warn('Native timer service not available');
      return;
    }

    try {
      await RoundupTimerService.skipRound();
    } catch (error) {
      console.error('Failed to skip round:', error);
      throw error;
    }
  }

  // Request necessary permissions
  async requestPermissions(): Promise<boolean> {
    if (!RoundupTimerService) {
      console.warn('Native timer service not available');
      return false;
    }

    try {
      return await RoundupTimerService.requestPermissions();
    } catch (error) {
      console.error('Failed to request permissions:', error);
      return false;
    }
  }

  // Check if service is running in foreground
  async isServiceForegrounded(): Promise<boolean> {
    if (!RoundupTimerService) {
      console.warn('Native timer service not available');
      return false;
    }

    try {
      return await RoundupTimerService.isServiceForegrounded();
    } catch (error) {
      console.error('Failed to check service status:', error);
      return false;
    }
  }

  // Event listeners
  addEventListener(event: string, callback: Function): void {
    const subscription = eventEmitter.addListener(event, callback);
    this.listeners.set(event, subscription.remove);
  }

  removeEventListener(event: string): void {
    const removeListener = this.listeners.get(event);
    if (removeListener) {
      removeListener();
      this.listeners.delete(event);
    }
  }

  // Timer events
  onTimerTick(callback: (data: { timeRemaining: number; currentRound: number }) => void): void {
    this.addEventListener('TIMER_TICK', callback);
  }

  onTimerStateChange(callback: (state: string) => void): void {
    this.addEventListener('TIMER_STATE_CHANGE', callback);
  }

  onTimerFinished(callback: () => void): void {
    this.addEventListener('TIMER_FINISHED', callback);
  }

  removeTimerTickListener(): void {
    this.removeEventListener('TIMER_TICK');
  }

  removeTimerStateChangeListener(): void {
    this.removeEventListener('TIMER_STATE_CHANGE');
  }

  removeTimerFinishedListener(): void {
    this.removeEventListener('TIMER_FINISHED');
  }
}

export default TimerServiceBridge.getInstance();