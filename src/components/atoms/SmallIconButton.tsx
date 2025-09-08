import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import GlassView from './GlassView';
import { colors, spacing, borderRadius, motion } from '../../theme/tokens';

type ButtonVariant = 'glass' | 'solid' | 'ghost';
type ButtonSize = 'small' | 'medium' | 'large' | 'extraLarge';

interface SmallIconButtonProps {
  onPress: () => void;
  iconName: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  backgroundColor?: string;
  iconColor?: string;
  disabled?: boolean;
  style?: ViewStyle;
  testID?: string;
}

export const SmallIconButton: React.FC<SmallIconButtonProps> = ({
  onPress,
  iconName,
  variant = 'glass',
  size = 'medium',
  backgroundColor = colors.card,
  iconColor = colors.textPrimary,
  disabled = false,
  style,
  testID,
}) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return { width: 36, height: 36, borderRadius: 18 };
      case 'medium':
        return { width: 44, height: 44, borderRadius: 22 };
      case 'large':
        return { width: 56, height: 56, borderRadius: 28 };
      case 'extraLarge':
        return { width: 72, height: 72, borderRadius: 36 };
      default:
        return { width: 44, height: 44, borderRadius: 22 };
    }
  };

  const renderButtonContent = () => {
    // In a real implementation, you would use an icon library like react-native-vector-icons
    // For this example, we'll use a simple text placeholder
    return (
      <GlassView
        style={[
          styles.buttonBase,
          getSizeStyles(),
          variant === 'solid' && { backgroundColor },
          style,
        ]}
      >
        {/* Icon placeholder - in a real app you would use an actual icon component */}
        <GlassView 
          style={[
            styles.iconPlaceholder,
            { backgroundColor: iconColor }
          ]} 
        />
      </GlassView>
    );
  };

  if (variant === 'ghost') {
    return (
      <TouchableOpacity
        testID={testID}
        onPress={onPress}
        disabled={disabled}
        activeOpacity={disabled ? 1 : 0.7}
        style={[styles.ghostButton, getSizeStyles(), style]}
      >
        <GlassView 
          style={[
            styles.iconPlaceholder,
            { backgroundColor: iconColor }
          ]} 
        />
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      testID={testID}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={disabled ? 1 : 0.7}
      style={style}
    >
      {renderButtonContent()}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  buttonBase: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0,
  },
  ghostButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPlaceholder: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
});

export default SmallIconButton;