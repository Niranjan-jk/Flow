#!/usr/bin/env node

// Script to verify project structure
const fs = require('fs');
const path = require('path');

// Define expected files and directories
const expectedStructure = {
  directories: [
    'src',
    'src/components',
    'src/components/atoms',
    'src/components/molecules',
    'src/screens',
    'src/screens/Onboarding',
    'src/screens/TimerScreen',
    'src/screens/RoutineEditor',
    'src/screens/RoutinesList',
    'src/screens/Stats',
    'src/screens/Settings',
    'src/services',
    'src/store',
    'src/theme',
    'src/utils',
    'src/assets',
    'src/assets/sounds',
    'src/assets/lottie',
    'android_native',
    'android',
    'ios',
    '__tests__',
    'docs',
    'scripts'
  ],
  files: [
    'App.tsx',
    'index.js',
    'app.json',
    'package.json',
    'tsconfig.json',
    'babel.config.js',
    'metro.config.js',
    'jest.config.js',
    'README.md',
    'PROJECT_SUMMARY.md',
    'src/components/atoms/GlassView.tsx',
    'src/components/atoms/ProgressRing.tsx',
    'src/components/atoms/SmallIconButton.tsx',
    'src/components/molecules/RoundTimerDial.tsx',
    'src/components/molecules/TimerControls.tsx',
    'src/components/molecules/RoutineCard.tsx',
    'src/screens/Onboarding/OnboardingScreen.tsx',
    'src/screens/TimerScreen/TimerScreen.tsx',
    'src/screens/RoutineEditor/RoutineEditorScreen.tsx',
    'src/screens/RoutinesList/RoutinesListScreen.tsx',
    'src/screens/Stats/StatsScreen.tsx',
    'src/screens/Settings/SettingsScreen.tsx',
    'src/services/TimerServiceBridge.ts',
    'src/services/sound.ts',
    'src/store/AppContext.tsx',
    'src/store/appReducer.ts',
    'src/theme/tokens.ts',
    'src/theme/FlowThemeProvider.tsx',
    'src/utils/persistence.ts',
    'android_native/RoundupTimerService.kt',
    '__tests__/timerLogic.test.ts',
    'docs/routine-schema.json',
    'docs/sample-session-export.csv'
  ]
};

// Function to check if a path exists
function pathExists(relativePath) {
  return fs.existsSync(path.join(__dirname, '..', relativePath));
}

// Function to verify structure
function verifyStructure() {
  console.log('🔍 Verifying project structure...\n');
  
  let missingDirectories = [];
  let missingFiles = [];
  
  // Check directories
  console.log('📁 Checking directories...');
  expectedStructure.directories.forEach(dir => {
    if (pathExists(dir)) {
      console.log(`  ✅ ${dir}`);
    } else {
      console.log(`  ❌ ${dir}`);
      missingDirectories.push(dir);
    }
  });
  
  console.log('\n📄 Checking files...');
  expectedStructure.files.forEach(file => {
    if (pathExists(file)) {
      console.log(`  ✅ ${file}`);
    } else {
      console.log(`  ❌ ${file}`);
      missingFiles.push(file);
    }
  });
  
  // Summary
  console.log('\n📊 Summary:');
  console.log(`  Total directories expected: ${expectedStructure.directories.length}`);
  console.log(`  Total files expected: ${expectedStructure.files.length}`);
  console.log(`  Missing directories: ${missingDirectories.length}`);
  console.log(`  Missing files: ${missingFiles.length}`);
  
  if (missingDirectories.length === 0 && missingFiles.length === 0) {
    console.log('\n🎉 All expected files and directories are present!');
    return true;
  } else {
    console.log('\n⚠️  Some files or directories are missing:');
    if (missingDirectories.length > 0) {
      console.log('  Missing directories:');
      missingDirectories.forEach(dir => console.log(`    - ${dir}`));
    }
    if (missingFiles.length > 0) {
      console.log('  Missing files:');
      missingFiles.forEach(file => console.log(`    - ${file}`));
    }
    return false;
  }
}

// Run verification
verifyStructure();