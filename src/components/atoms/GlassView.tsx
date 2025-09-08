import React, { ReactNode } from 'react';
import { View, ViewStyle, StyleSheet, Platform } from 'react-native';
import { colors, borderRadius, glassEffect, elevation } from '../../theme/tokens';

interface GlassViewProps {
  children: ReactNode;
  style?: ViewStyle;
  blurIntensity?: number;
  tintColor?: string;
  borderRadius?: number;
  elevation?: number;
  testID?: string;
}

const GlassView: React.FC<GlassViewProps> = ({
  children,
  style,
  blurIntensity = glassEffect.blurRadius,
  tintColor = colors.glassTint,
  borderRadius: customBorderRadius = borderRadius.card,
  elevation: customElevation = elevation.card,
  testID,
}) => {
  return (
    <View
      testID={testID}
      style={[
        styles.container,
        {
          backgroundColor: tintColor,
          borderRadius: customBorderRadius,
          elevation: customElevation,
        },
        style,
      ]}
    >
      {Platform.OS === 'ios' ? (
        // iOS blur effect (simplified for this example)
        <View style={[StyleSheet.absoluteFill, { backgroundColor: 'transparent' }]} />
      ) : (
        // Android blur fallback
        <View style={[StyleSheet.absoluteFill, { backgroundColor: tintColor }]} />
      )}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
});

export default GlassView;