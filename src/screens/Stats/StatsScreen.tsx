import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import GlassView from '../../components/atoms/GlassView';
import { SmallIconButton } from '../../components/atoms/SmallIconButton';
import { colors, typography, spacing } from '../../theme/tokens';

const StatsScreen = () => {
  // Mock data for stats
  const stats = {
    totalSessions: 24,
    totalRounds: 142,
    totalTime: 720, // in minutes
    bestStreak: 7,
    caloriesBurned: 2450,
  };
  
  const weeklyData = [
    { day: 'Mon', rounds: 12 },
    { day: 'Tue', rounds: 8 },
    { day: 'Wed', rounds: 16 },
    { day: 'Thu', rounds: 10 },
    { day: 'Fri', rounds: 14 },
    { day: 'Sat', rounds: 20 },
    { day: 'Sun', rounds: 6 },
  ];
  
  const formatTime = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Statistics</Text>
        <SmallIconButton
          iconName="file-download"
          onPress={() => console.log('Export CSV')}
          variant="ghost"
          testID="export-button"
        />
      </View>
      
      <View style={styles.statsGrid}>
        <GlassView style={styles.statCard}>
          <Text style={styles.statValue}>{stats.totalSessions}</Text>
          <Text style={styles.statLabel}>Sessions</Text>
        </GlassView>
        
        <GlassView style={styles.statCard}>
          <Text style={styles.statValue}>{stats.totalRounds}</Text>
          <Text style={styles.statLabel}>Rounds</Text>
        </GlassView>
        
        <GlassView style={styles.statCard}>
          <Text style={styles.statValue}>{formatTime(stats.totalTime)}</Text>
          <Text style={styles.statLabel}>Total Time</Text>
        </GlassView>
        
        <GlassView style={styles.statCard}>
          <Text style={styles.statValue}>{stats.bestStreak}</Text>
          <Text style={styles.statLabel}>Best Streak</Text>
        </GlassView>
      </View>
      
      <GlassView style={styles.chartContainer}>
        <Text style={styles.sectionTitle}>Weekly Activity</Text>
        <View style={styles.chart}>
          {weeklyData.map((item, index) => (
            <View key={index} style={styles.chartColumn}>
              <View style={styles.chartBarContainer}>
                <View 
                  style={[
                    styles.chartBar, 
                    { height: `${(item.rounds / 20) * 100}%` }
                  ]} 
                />
              </View>
              <Text style={styles.chartLabel}>{item.day}</Text>
            </View>
          ))}
        </View>
      </GlassView>
      
      <GlassView style={styles.caloriesCard}>
        <Text style={styles.statValue}>{stats.caloriesBurned}</Text>
        <Text style={styles.statLabel}>Calories Burned</Text>
      </GlassView>
    </ScrollView>
  );
};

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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  statCard: {
    width: '48%',
    padding: spacing.xl,
    marginBottom: spacing.lg,
    borderRadius: 24,
    alignItems: 'center',
  },
  statValue: {
    fontSize: typography.heading3,
    fontWeight: typography.bold as any,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  statLabel: {
    fontSize: typography.bodyLarge,
    color: colors.textSecondary,
  },
  chartContainer: {
    padding: spacing.lg,
    borderRadius: 24,
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: typography.heading3,
    fontWeight: typography.bold as any,
    color: colors.textPrimary,
    marginBottom: spacing.xl,
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 150,
  },
  chartColumn: {
    alignItems: 'center',
    width: '14%',
  },
  chartBarContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    width: 30,
  },
  chartBar: {
    backgroundColor: colors.accent,
    borderRadius: 4,
  },
  chartLabel: {
    fontSize: typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  caloriesCard: {
    padding: spacing.xl,
    borderRadius: 24,
    alignItems: 'center',
  },
});

export default StatsScreen;