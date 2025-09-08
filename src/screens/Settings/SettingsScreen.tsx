import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, Alert } from 'react-native';
import GlassView from '../../components/atoms/GlassView';
import { SmallIconButton } from '../../components/atoms/SmallIconButton';
import { colors, typography, spacing } from '../../theme/tokens';
import { useAppContext } from '../../store/AppContext';

const SettingsScreen = () => {
  const { state, dispatch } = useAppContext();
  
  const toggleTheme = () => {
    // In a real app, you would update the theme context
    console.log('Toggle theme');
  };
  
  const toggleVibration = (value: boolean) => {
    dispatch({
      type: 'UPDATE_SETTINGS',
      payload: { vibration: value },
    });
  };
  
  const toggleNotifications = (value: boolean) => {
    dispatch({
      type: 'UPDATE_SETTINGS',
      payload: { notifications: value },
    });
  };
  
  const handleBackup = () => {
    Alert.alert(
      'Backup Data',
      'Your routines and settings will be backed up to a local file.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Backup', onPress: () => console.log('Backup data') },
      ]
    );
  };
  
  const handleRestore = () => {
    Alert.alert(
      'Restore Data',
      'This will replace your current routines and settings with the backup data.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Restore', onPress: () => console.log('Restore data') },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      
      <GlassView style={styles.section}>
        <Text style={styles.sectionTitle}>Appearance</Text>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Dark Mode</Text>
          <Switch
            value={state.settings.theme === 'dark'}
            onValueChange={toggleTheme}
            trackColor={{ false: colors.muted, true: colors.accent }}
            thumbColor={state.settings.theme === 'dark' ? '#FFFFFF' : '#FFFFFF'}
          />
        </View>
      </GlassView>
      
      <GlassView style={styles.section}>
        <Text style={styles.sectionTitle}>Sound & Haptics</Text>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Vibration</Text>
          <Switch
            value={state.settings.vibration}
            onValueChange={toggleVibration}
            trackColor={{ false: colors.muted, true: colors.accent }}
            thumbColor={state.settings.vibration ? '#FFFFFF' : '#FFFFFF'}
          />
        </View>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Sound Pack</Text>
          <SmallIconButton
            iconName="arrow-forward"
            onPress={() => console.log('Select sound pack')}
            variant="ghost"
            testID="sound-pack-button"
          />
        </View>
      </GlassView>
      
      <GlassView style={styles.section}>
        <Text style={styles.sectionTitle}>Permissions</Text>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Notifications</Text>
          <Switch
            value={state.settings.notifications}
            onValueChange={toggleNotifications}
            trackColor={{ false: colors.muted, true: colors.accent }}
            thumbColor={state.settings.notifications ? '#FFFFFF' : '#FFFFFF'}
          />
        </View>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Background Timer</Text>
          <SmallIconButton
            iconName="arrow-forward"
            onPress={() => console.log('Request background permission')}
            variant="ghost"
            testID="background-permission-button"
          />
        </View>
      </GlassView>
      
      <GlassView style={styles.section}>
        <Text style={styles.sectionTitle}>Data Management</Text>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Backup Data</Text>
          <SmallIconButton
            iconName="backup"
            onPress={handleBackup}
            variant="ghost"
            testID="backup-button"
          />
        </View>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Restore Data</Text>
          <SmallIconButton
            iconName="restore"
            onPress={handleRestore}
            variant="ghost"
            testID="restore-button"
          />
        </View>
      </GlassView>
      
      <GlassView style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Share App</Text>
          <SmallIconButton
            iconName="share"
            onPress={() => console.log('Share app')}
            variant="ghost"
            testID="share-button"
          />
        </View>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Send Feedback</Text>
          <SmallIconButton
            iconName="feedback"
            onPress={() => console.log('Send feedback')}
            variant="ghost"
            testID="feedback-button"
          />
        </View>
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
  title: {
    fontSize: typography.heading2,
    fontWeight: typography.bold as any,
    color: colors.textPrimary,
    marginBottom: spacing.xl,
  },
  section: {
    padding: spacing.lg,
    borderRadius: 24,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.heading3,
    fontWeight: typography.bold as any,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  settingLabel: {
    fontSize: typography.bodyLarge,
    color: colors.textPrimary,
  },
});

export default SettingsScreen;