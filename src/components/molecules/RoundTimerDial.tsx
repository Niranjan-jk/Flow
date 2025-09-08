import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import ProgressRing from '../atoms/ProgressRing';
import { colors, typography, spacing } from '../../theme/tokens';

interface RoundTimerDialProps {
  totalSeconds: number;
  remainingSeconds: number;
  currentRound: number;
  totalRounds: number;
  size?: number;
  strokeWidth?: number;
  onTap?: () => void;
  onLongPress?: () => void;
  testID?: string;
}

const RoundTimerDial: React.FC<RoundTimerDialProps> = ({
  totalSeconds,
  remainingSeconds,
  currentRound,
  totalRounds,
  size = 280,
  strokeWidth = 12,
  onTap,
  onLongPress,
  testID,
}) => {
  const [isAnalogView, setIsAnalogView] = useState(false);
  
  const progress = totalSeconds > 0 ? remainingSeconds / totalSeconds : 0;
  
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleView = () => {
    setIsAnalogView(!isAnalogView);
  };

  const handleTap = () => {
    if (onTap) onTap();
    toggleView();
  };

  return (
    <TouchableOpacity
      testID={testID}
      style={styles.container}
      onPress={handleTap}
      onLongPress={onLongPress}
      activeOpacity={0.8}
    >
      <ProgressRing
        size={size}
        strokeWidth={strokeWidth}
        progress={progress}
        progressColor={colors.accent}
      />
      
      <View style={styles.content}>
        <Text style={styles.roundText}>
          Round {currentRound}/{totalRounds}
        </Text>
        
        {isAnalogView ? (
          // Analog view placeholder
          <View style={styles.analogView}>
            <Text style={styles.timeText}>Analog</Text>
          </View>
        ) : (
          // Digital view
          <Text style={styles.timeText}>
            {formatTime(remainingSeconds)}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundText: {
    fontSize: typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: typography.semiBold as any,
    marginBottom: spacing.lg,
  },
  timeText: {
    fontSize: typography.heading1,
    color: colors.textPrimary,
    fontWeight: typography.bold as any,
    fontFamily: typography.fontFamily,
  },
  analogView: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default RoundTimerDial;