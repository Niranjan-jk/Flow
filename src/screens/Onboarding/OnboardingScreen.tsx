import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import GlassView from '../../components/atoms/GlassView';
import { SmallIconButton } from '../../components/atoms/SmallIconButton';
import { colors, typography, spacing, borderRadius } from '../../theme/tokens';

const { width } = Dimensions.get('window');

const OnboardingScreen = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      title: 'Welcome to Flow',
      description: 'The premium boxing timer and routines app',
      // In a real app, you would use actual Lottie animations
      animation: 'boxing-animation-1',
    },
    {
      title: 'Create Routines',
      description: 'Build custom training sessions with rounds and rest periods',
      animation: 'boxing-animation-2',
    },
    {
      title: 'Track Progress',
      description: 'Monitor your performance and improve over time',
      animation: 'boxing-animation-3',
    },
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      // Navigate to main app
      console.log('Navigate to main app');
    }
  };

  const handleSkip = () => {
    // Navigate to main app
    console.log('Navigate to main app');
  };

  return (
    <View style={styles.container}>
      <View style={styles.skipContainer}>
        <SmallIconButton
          iconName="close"
          onPress={handleSkip}
          variant="ghost"
          testID="skip-button"
        />
      </View>
      
      <View style={styles.carouselContainer}>
        {slides.map((slide, index) => (
          <View
            key={index}
            style={[
              styles.slide,
              { transform: [{ translateX: (index - currentSlide) * width }] },
            ]}
          >
            <GlassView style={styles.animationContainer}>
              {/* Animation placeholder */}
              <View style={styles.animationPlaceholder} />
            </GlassView>
            
            <Text style={styles.title}>{slide.title}</Text>
            <Text style={styles.description}>{slide.description}</Text>
          </View>
        ))}
      </View>
      
      <View style={styles.indicatorsContainer}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.indicator,
              index === currentSlide ? styles.activeIndicator : styles.inactiveIndicator,
            ]}
          />
        ))}
      </View>
      
      <View style={styles.buttonContainer}>
        <SmallIconButton
          iconName="arrow-forward"
          onPress={handleNext}
          variant="glass"
          size="large"
          backgroundColor={colors.accent}
          iconColor="#FFFFFF"
          testID="next-button"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  skipContainer: {
    position: 'absolute',
    top: spacing.xl,
    right: spacing.xl,
    zIndex: 1,
  },
  carouselContainer: {
    width: width * slides.length,
    height: '60%',
    flexDirection: 'row',
    overflow: 'hidden',
  },
  slide: {
    width,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  animationContainer: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginBottom: spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  animationPlaceholder: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: colors.glassTint,
  },
  title: {
    fontSize: typography.heading2,
    fontWeight: typography.bold as any,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  description: {
    fontSize: typography.bodyLarge,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  indicatorsContainer: {
    flexDirection: 'row',
    marginBottom: spacing.xxl,
  },
  indicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: spacing.sm,
  },
  activeIndicator: {
    backgroundColor: colors.accent,
  },
  inactiveIndicator: {
    backgroundColor: colors.muted,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: spacing.xxl,
  },
});

export default OnboardingScreen;