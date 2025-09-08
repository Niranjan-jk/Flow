import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import GlassView from '../../components/atoms/GlassView';
import { SmallIconButton } from '../../components/atoms/SmallIconButton';
import RoutineCard from '../../components/molecules/RoutineCard';
import { colors, typography, spacing } from '../../theme/tokens';
import { useAppContext } from '../../store/AppContext';

const RoutinesListScreen = ({ navigation }: any) => {
  const { state, dispatch } = useAppContext();
  
  const handleCreateNew = () => {
    navigation.navigate('RoutineEditor');
  };
  
  const handleStartRoutine = (id: string) => {
    // Set current routine and navigate to timer
    dispatch({ type: 'SET_CURRENT_ROUTINE', payload: id });
    navigation.navigate('Timer');
  };
  
  const handleEditRoutine = (id: string) => {
    navigation.navigate('RoutineEditor', { routineId: id });
  };
  
  const handleDuplicateRoutine = (id: string) => {
    const routine = state.routines.find(r => r.id === id);
    if (routine) {
      // Create a copy with a new ID
      const newRoutine = {
        ...routine,
        id: Date.now().toString(),
        name: `${routine.name} (Copy)`,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      dispatch({ type: 'ADD_ROUTINE', payload: newRoutine });
    }
  };
  
  const handleDeleteRoutine = (id: string) => {
    Alert.alert(
      'Delete Routine',
      'Are you sure you want to delete this routine?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch({ type: 'DELETE_ROUTINE', payload: id });
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Routines</Text>
        <SmallIconButton
          iconName="add"
          onPress={handleCreateNew}
          variant="glass"
          backgroundColor={colors.accent}
          iconColor="#FFFFFF"
          testID="add-routine-button"
        />
      </View>
      
      <ScrollView contentContainerStyle={styles.contentContainer}>
        {state.routines.length === 0 ? (
          <GlassView style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No routines yet</Text>
            <Text style={styles.emptyStateSubtext}>
              Create your first boxing routine to get started
            </Text>
            <SmallIconButton
              iconName="add"
              onPress={handleCreateNew}
              variant="glass"
              size="large"
              backgroundColor={colors.accent}
              iconColor="#FFFFFF"
              style={styles.emptyStateButton}
            />
          </GlassView>
        ) : (
          state.routines.map((routine) => (
            <RoutineCard
              key={routine.id}
              id={routine.id}
              name={routine.name}
              rounds={routine.rounds}
              roundLength={routine.roundLength}
              restLength={routine.restLength}
              accentColor={routine.accentColor}
              onStart={() => handleStartRoutine(routine.id)}
              onEdit={() => handleEditRoutine(routine.id)}
              onDuplicate={() => handleDuplicateRoutine(routine.id)}
              onDelete={() => handleDeleteRoutine(routine.id)}
              testID={`routine-card-${routine.id}`}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    paddingTop: spacing.xl,
  },
  title: {
    fontSize: typography.heading2,
    fontWeight: typography.bold as any,
    color: colors.textPrimary,
  },
  contentContainer: {
    padding: spacing.lg,
  },
  emptyState: {
    padding: spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
  },
  emptyStateText: {
    fontSize: typography.heading3,
    fontWeight: typography.bold as any,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  emptyStateSubtext: {
    fontSize: typography.bodyLarge,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  emptyStateButton: {
    marginTop: spacing.lg,
  },
});

export default RoutinesListScreen;