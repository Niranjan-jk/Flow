import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import RoundTimerDial from '../../components/molecules/RoundTimerDial';
import TimerControls from '../../components/molecules/TimerControls';
import GlassView from '../../components/atoms/GlassView';
import { colors, spacing } from '../../theme/tokens';

const TimerScreen = () => {
  // Timer state
  const [isRunning, setIsRunning] = useState(false);
  const [totalSeconds, setTotalSeconds] = useState(300); // 5 minutes
  const [remainingSeconds, setRemainingSeconds] = useState(300);
  const [currentRound, setCurrentRound] = useState(1);
  const [totalRounds, setTotalRounds] = useState(12);

  // Mock timer effect (in a real app, this would be connected to the native service)
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isRunning && remainingSeconds > 0) {
      interval = setInterval(() => {
        setRemainingSeconds(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, remainingSeconds]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleStop = () => {
    setIsRunning(false);
    setRemainingSeconds(totalSeconds);
  };

  const handleSkip = () => {
    // In a real implementation, this would communicate with the native service
    console.log('Skipping round');
  };

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <GlassView style={styles.timerCard}>
        <RoundTimerDial
          totalSeconds={totalSeconds}
          remainingSeconds={remainingSeconds}
          currentRound={currentRound}
          totalRounds={totalRounds}
          testID="round-timer-dial"
        />
      </GlassView>
      
      <View style={styles.controlsContainer}>
        <TimerControls
          isRunning={isRunning}
          onStart={handleStart}
          onPause={handlePause}
          onStop={handleStop}
          onSkip={handleSkip}
          testID="timer-controls"
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  contentContainer: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  timerCard: {
    padding: spacing.xl,
    borderRadius: 24,
    width: '100%',
    alignItems: 'center',
  },
  controlsContainer: {
    marginTop: spacing.xxl,
    width: '100%',
    alignItems: 'center',
  },
});

export default TimerScreen;