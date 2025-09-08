import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import GlassView from '../atoms/GlassView';
import { SmallIconButton } from '../atoms/SmallIconButton';
import ProgressRing from '../atoms/ProgressRing';
import { colors, typography, spacing, borderRadius } from '../../theme/tokens';

interface RoutineCardProps {
  id: string;
  name: string;
  rounds: number;
  roundLength: number;
  restLength: number;
  accentColor?: string;
  onStart: () => void;
  onEdit: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  testID?: string;
}

const RoutineCard: React.FC<RoutineCardProps> = ({
  id,
  name,
  rounds,
  roundLength,
  restLength,
  accentColor = colors.accent,
  onStart,
  onEdit,
  onDuplicate,
  onDelete,
  testID,
}) => {
  // Calculate a preview progress (simplified)
  const previewProgress = 0.7;
  
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <GlassView
      testID={testID}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.name}>{name}</Text>
        <View style={[styles.colorBadge, { backgroundColor: accentColor }]} />
      </View>
      
      <View style={styles.content}>
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Rounds</Text>
            <Text style={styles.infoValue}>{rounds}</Text>
          </View>
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Round</Text>
            <Text style={styles.infoValue}>{formatTime(roundLength)}</Text>
          </View>
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Rest</Text>
            <Text style={styles.infoValue}>{formatTime(restLength)}</Text>
          </View>
        </View>
        
        <View style={styles.progressContainer}>
          <ProgressRing 
            size={60} 
            strokeWidth={4} 
            progress={previewProgress} 
            progressColor={accentColor}
          />
        </View>
      </View>
      
      <View style={styles.actions}>
        <SmallIconButton
          iconName="play-arrow"
          onPress={onStart}
          variant="glass"
          size="small"
          testID={`start-${id}`}
        />
        <SmallIconButton
          iconName="edit"
          onPress={onEdit}
          variant="ghost"
          size="small"
          testID={`edit-${id}`}
        />
        <SmallIconButton
          iconName="content-copy"
          onPress={onDuplicate}
          variant="ghost"
          size="small"
          testID={`duplicate-${id}`}
        />
        <SmallIconButton
          iconName="delete"
          onPress={onDelete}
          variant="ghost"
          size="small"
          testID={`delete-${id}`}
        />
      </View>
    </GlassView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
    marginVertical: spacing.sm,
    borderRadius: borderRadius.card,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  name: {
    fontSize: typography.heading3,
    fontWeight: typography.bold as any,
    color: colors.textPrimary,
  },
  colorBadge: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  infoRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoItem: {
    marginRight: spacing.lg,
  },
  infoLabel: {
    fontSize: typography.bodySmall,
    color: colors.textMuted,
    marginBottom: spacing.xs,
  },
  infoValue: {
    fontSize: typography.bodyLarge,
    fontWeight: typography.semiBold as any,
    color: colors.textPrimary,
  },
  progressContainer: {
    alignItems: 'center',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export default RoutineCard;