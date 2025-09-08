import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import GlassView from '../../components/atoms/GlassView';
import { SmallIconButton } from '../../components/atoms/SmallIconButton';
import { colors, typography, spacing, borderRadius } from '../../theme/tokens';
import { useAppContext } from '../../store/AppContext';
import { Routine } from '../../store/appReducer';

const RoutineEditorScreen = ({ route, navigation }: any) => {
  const { state, dispatch } = useAppContext();
  const { routineId } = route.params || {};
  
  // Determine if we're editing an existing routine or creating a new one
  const existingRoutine = routineId 
    ? state.routines.find(r => r.id === routineId)
    : null;
  
  // Form state
  const [name, setName] = useState(existingRoutine?.name || '');
  const [rounds, setRounds] = useState(existingRoutine?.rounds.toString() || '12');
  const [roundLength, setRoundLength] = useState(existingRoutine?.roundLength.toString() || '180');
  const [restLength, setRestLength] = useState(existingRoutine?.restLength.toString() || '60');
  const [warmup, setWarmup] = useState(existingRoutine?.warmup?.toString() || '');
  const [cooldown, setCooldown] = useState(existingRoutine?.cooldown?.toString() || '');
  const [accentColor, setAccentColor] = useState(existingRoutine?.accentColor || colors.accent);
  
  const handleSave = () => {
    // Basic validation
    if (!name.trim()) {
      Alert.alert('Validation Error', 'Please enter a routine name');
      return;
    }
    
    if (!rounds || parseInt(rounds) <= 0) {
      Alert.alert('Validation Error', 'Please enter a valid number of rounds');
      return;
    }
    
    if (!roundLength || parseInt(roundLength) <= 0) {
      Alert.alert('Validation Error', 'Please enter a valid round length');
      return;
    }
    
    if (!restLength || parseInt(restLength) <= 0) {
      Alert.alert('Validation Error', 'Please enter a valid rest length');
      return;
    }
    
    // Create routine object
    const routine: Routine = {
      id: existingRoutine?.id || Date.now().toString(),
      name: name.trim(),
      rounds: parseInt(rounds),
      roundLength: parseInt(roundLength),
      restLength: parseInt(restLength),
      warmup: warmup ? parseInt(warmup) : undefined,
      cooldown: cooldown ? parseInt(cooldown) : undefined,
      preRoundCountdown: 3,
      autoStartNextRound: true,
      soundProfile: 'default',
      lighting: true,
      vibrationPattern: [0, 40],
      accentColor,
      createdAt: existingRoutine?.createdAt || new Date(),
      updatedAt: new Date(),
    };
    
    // Dispatch action to save routine
    if (existingRoutine) {
      dispatch({ type: 'UPDATE_ROUTINE', payload: routine });
    } else {
      dispatch({ type: 'ADD_ROUTINE', payload: routine });
    }
    
    // Navigate back
    navigation.goBack();
  };
  
  const handleCancel = () => {
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <SmallIconButton
          iconName="arrow-back"
          onPress={handleCancel}
          variant="ghost"
          testID="cancel-button"
        />
        <Text style={styles.title}>
          {existingRoutine ? 'Edit Routine' : 'New Routine'}
        </Text>
        <SmallIconButton
          iconName="check"
          onPress={handleSave}
          variant="ghost"
          testID="save-button"
        />
      </View>
      
      <GlassView style={styles.formContainer}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Routine Name</Text>
          <GlassView style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Enter routine name"
              placeholderTextColor={colors.textMuted}
            />
          </GlassView>
        </View>
        
        <View style={styles.formGroup}>
          <Text style={styles.label}>Rounds</Text>
          <GlassView style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={rounds}
              onChangeText={setRounds}
              placeholder="12"
              placeholderTextColor={colors.textMuted}
              keyboardType="numeric"
            />
          </GlassView>
        </View>
        
        <View style={styles.formGroup}>
          <Text style={styles.label}>Round Length (seconds)</Text>
          <GlassView style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={roundLength}
              onChangeText={setRoundLength}
              placeholder="180"
              placeholderTextColor={colors.textMuted}
              keyboardType="numeric"
            />
          </GlassView>
        </View>
        
        <View style={styles.formGroup}>
          <Text style={styles.label}>Rest Length (seconds)</Text>
          <GlassView style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={restLength}
              onChangeText={setRestLength}
              placeholder="60"
              placeholderTextColor={colors.textMuted}
              keyboardType="numeric"
            />
          </GlassView>
        </View>
        
        <View style={styles.formGroup}>
          <Text style={styles.label}>Warmup (optional, seconds)</Text>
          <GlassView style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={warmup}
              onChangeText={setWarmup}
              placeholder="300"
              placeholderTextColor={colors.textMuted}
              keyboardType="numeric"
            />
          </GlassView>
        </View>
        
        <View style={styles.formGroup}>
          <Text style={styles.label}>Cooldown (optional, seconds)</Text>
          <GlassView style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={cooldown}
              onChangeText={setCooldown}
              placeholder="300"
              placeholderTextColor={colors.textMuted}
              keyboardType="numeric"
            />
          </GlassView>
        </View>
        
        <View style={styles.formGroup}>
          <Text style={styles.label}>Accent Color</Text>
          <View style={styles.colorOptions}>
            {[colors.accent, colors.accentAlt, '#3B82F6', '#8B5CF6', '#10B981'].map((color) => (
              <GlassView
                key={color}
                style={[
                  styles.colorOption,
                  { backgroundColor: color },
                  accentColor === color && styles.selectedColorOption,
                ]}
                onTouchEnd={() => setAccentColor(color)}
              />
            ))}
          </View>
        </View>
      </GlassView>
    </ScrollView>
  );
};

// TextInput component (simplified for this example)
const TextInput = ({ style, ...props }: any) => (
  <Text style={style} {...props} />
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: typography.heading2,
    fontWeight: typography.bold as any,
    color: colors.textPrimary,
  },
  formContainer: {
    padding: spacing.lg,
    borderRadius: borderRadius.card,
  },
  formGroup: {
    marginBottom: spacing.xl,
  },
  label: {
    fontSize: typography.bodyLarge,
    fontWeight: typography.semiBold as any,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  inputContainer: {
    borderRadius: borderRadius.card,
    padding: spacing.md,
  },
  input: {
    fontSize: typography.bodyLarge,
    color: colors.textPrimary,
    padding: spacing.sm,
  },
  colorOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  colorOption: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  selectedColorOption: {
    borderWidth: 2,
    borderColor: colors.textPrimary,
  },
});

export default RoutineEditorScreen;