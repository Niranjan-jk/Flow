import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SmallIconButton } from '../atoms/SmallIconButton';
import { colors, spacing } from '../../theme/tokens';

interface TimerControlsProps {
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onStop: () => void;
  onSkip: () => void;
  testID?: string;
}

const TimerControls: React.FC<TimerControlsProps> = ({
  isRunning,
  onStart,
  onPause,
  onStop,
  onSkip,
  testID,
}) => {
  return (
    <View testID={testID} style={styles.container}>
      <SmallIconButton
        iconName="skip-previous"
        onPress={onSkip}
        variant="ghost"
        size="large"
        testID="skip-button"
      />
      
      {isRunning ? (
        <SmallIconButton
          iconName="pause"
          onPress={onPause}
          variant="glass"
          size="extraLarge"
          backgroundColor={colors.accent}
          iconColor="#FFFFFF"
          testID="pause-button"
        />
      ) : (
        <SmallIconButton
          iconName="play-arrow"
          onPress={onStart}
          variant="glass"
          size="extraLarge"
          backgroundColor={colors.accent}
          iconColor="#FFFFFF"
          testID="start-button"
        />
      )}
      
      <SmallIconButton
        iconName="stop"
        onPress={onStop}
        variant="ghost"
        size="large"
        testID="stop-button"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '80%',
    maxWidth: 300,
    paddingHorizontal: spacing.xl,
  },
});

export default TimerControls;