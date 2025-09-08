import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import {
  OnboardingScreen,
  TimerScreen,
  RoutineEditorScreen,
  RoutinesListScreen,
  StatsScreen,
  SettingsScreen
} from './src/screens';

// Import custom components
import { FlowThemeProvider } from './src/theme';
import { AppProvider, useAppContext } from './src/store';
import { initializeDatabase } from './src/utils';

export type RootStackParamList = {
  Onboarding: undefined;
  Timer: undefined;
  RoutineEditor: { routineId?: string } | undefined;
  RoutinesList: undefined;
  Stats: undefined;
  Settings: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const AppContent = () => {
  const { dispatch } = useAppContext();
  
  useEffect(() => {
    // Initialize database
    initializeDatabase();
    
    // Load initial data
    // In a real app, you would load routines and settings from persistence
    console.log('App initialized');
  }, []);

  return (
    <FlowThemeProvider>
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="Onboarding"
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="Timer" component={TimerScreen} />
          <Stack.Screen name="RoutineEditor" component={RoutineEditorScreen} />
          <Stack.Screen name="RoutinesList" component={RoutinesListScreen} />
          <Stack.Screen name="Stats" component={StatsScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </FlowThemeProvider>
  );
};

const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;