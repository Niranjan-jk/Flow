# Flow - Premium Boxing Timer & Routines App

Flow is a premium Android app for boxing training that features accurate timers, custom routines, and a sleek dark-themed UI with glassmorphism effects.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the App](#running-the-app)
- [Project Structure](#project-structure)
- [Native Android Service](#native-android-service)
- [Testing Background Timer Reliability](#testing-background-timer-reliability)
- [Building for Release](#building-for-release)
- [Components](#components)
- [Data Model](#data-model)
- [Contributing](#contributing)
- [License](#license)

## Features

- **Accurate Timer**: Foreground service ensures timers keep running even when the app is backgrounded
- **Custom Routines**: Create and save personalized training sessions
- **Glassmorphism UI**: Beautiful dark theme with glass-like components
- **Sound & Haptics**: Boxing-style sound pack with haptic feedback
- **Statistics**: Track your progress with detailed session history
- **Offline First**: All data is stored locally with SQLite

## Tech Stack

- React Native CLI (TypeScript template)
- No third-party UI libraries - all components built from scratch
- Native Android foreground service for timer accuracy
- SQLite for data persistence
- React Navigation for navigation
- React Context + useReducer for state management

## Prerequisites

- Node.js >= 18
- JDK >= 11
- Android Studio with Android SDK
- Android device or emulator

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd flow
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install CocoaPods dependencies (iOS):
   ```bash
   cd ios && pod install && cd ..
   ```

## Running the App

### Android

1. Start Metro bundler:
   ```bash
   npm start
   ```

2. In a new terminal, run on Android:
   ```bash
   npm run android
   ```

### iOS

1. Start Metro bundler:
   ```bash
   npm start
   ```

2. In a new terminal, run on iOS:
   ```bash
   npm run ios
   ```

## Project Structure

```
flow/
├─ android/
├─ ios/
├─ src/
│  ├─ components/
│  │  ├─ atoms/
│  │  └─ molecules/
│  ├─ screens/
│  │  ├─ Onboarding/
│  │  ├─ TimerScreen/
│  │  ├─ RoutineEditor/
│  │  ├─ RoutinesList/
│  │  ├─ Stats/
│  │  └─ Settings/
│  ├─ services/
│  │  ├─ TimerServiceBridge.ts
│  │  └─ sound.ts
│  ├─ navigation/
│  ├─ store/
│  ├─ theme/
│  ├─ utils/
│  └─ assets/
├─ android_native/
│  └─ RoundupTimerService.kt
├─ App.tsx
├─ package.json
└─ README.md
```

## Native Android Service

The app uses a native Android foreground service (`RoundupTimerService.kt`) to ensure timer accuracy even when the app is backgrounded or the device is locked. The service:

- Runs in the foreground with a persistent notification
- Uses a wake lock to keep the CPU awake
- Plays sounds via SoundPool for low latency
- Communicates with the React Native layer via broadcasts

### Timer Engine

The timer engine implements the following states:

- `idle`: Timer is not running
- `precountdown`: Countdown before starting (3..1)
- `running`: Active round in progress
- `rest`: Rest period between rounds
- `paused`: Timer is paused
- `finished`: Training session completed

The engine follows these core rules:

1. Precountdown (3..1) plays countdown_beep each second
2. Warmup plays optionally at the beginning
3. When a round starts, fire start sound + vibration pattern [0, 40] (short)
4. At 10s left and 3..1 play short beeps optionally
5. At round end play round_bell_short.mp3 and vibrate [0, 120]
6. During rest, play a rest tone at start and 3..1 beeps close to rest end
7. When whole routine finishes play double bell + fanfare and show full-screen celebration animation (Lottie)
8. Mark session in DB with granular events: roundStart, roundEnd, restStart, restEnd, lap events with timestamps

## Sound & Haptics

The app includes a boxing-style sound pack with the following assets:

- `round_bell_short.mp3`: Classic ring for end of round (0.6s)
- `round_bell_double.mp3`: Double bell for session finish (1.2s)
- `glove_whoosh.mp3`: Soft whoosh for start (0.3s)
- `countdown_beep_1.mp3`: Per-second beep for 3..1 countdown
- `session_end_fanfare.mp3`: Small upbeat short loop for session finish (1.8s)
- `click_soft.wav`: UI button click

Sounds are played with low latency using Android's SoundPool in the native service, ensuring they fire even when the JavaScript thread is backgrounded.

Haptic feedback is implemented using React Native's Vibration API with the following patterns:

- Start/pause: Short vibration [0, 40]
- Round end: Longer vibration [0, 120]
- Round change: Custom pattern based on user settings

## Testing Background Timer Reliability

To test the background timer reliability:

1. Start a timer in the app
2. Press the home button to background the app
3. Use adb to check if the service is running:
   ```bash
   adb shell dumpsys activity services com.roundup.app.RoundupTimerService
   ```
4. Lock the device and verify the timer continues
5. Check logcat for timer tick events:
   ```bash
   adb logcat | grep TIMER_TICK
   ```

## Building for Release

### Android

1. Generate a signed APK:
   ```bash
   cd android
   ./gradlew assembleRelease
   ```

2. The APK will be located at:
   ```
   android/app/build/outputs/apk/release/app-release.apk
   ```

### iOS

1. Open the project in Xcode:
   ```bash
   cd ios
   open flow.xcworkspace
   ```

2. Configure signing and build for release

## Design System

Flow implements a comprehensive design system with the following tokens:

### Color Palette

- **Background**: `#0B0D10` (dark default)
- **Card**: `rgba(255,255,255,0.04)`
- **Glass Tint**: `rgba(255,255,255,0.06)`
- **Accent**: `#FF3B30` (punch red)
- **Accent Alt**: `#FF8A65` (soft orange)
- **Muted**: `#9CA3AF`
- **Success**: `#34C759`

### Typography

- **Heading 1**: 40px
- **Heading 2**: 32px
- **Heading 3**: 24px
- **Body Large**: 16px
- **Body Small**: 14px

### Spacing Scale

- xs: 4px
- sm: 8px
- md: 12px
- lg: 16px
- xl: 24px
- xxl: 32px
- xxxl: 40px

### Motion Tokens

- **Default Duration**: 320ms
- **Short Duration**: 160ms
- **Long Duration**: 520ms
- **Entrance Curve**: cubic-bezier(0.22, 1, 0.36, 1)
- **Exit Curve**: linear-out-slow-in

## Components

All UI components are built from scratch and can be found in `src/components/`:

- **Atoms**: Basic UI elements (GlassView, ProgressRing, SmallIconButton)
- **Molecules**: Composite components (RoundTimerDial, TimerControls, RoutineCard)

### Component Props & Style Conventions

All components follow consistent props:

- `style?: ViewStyle` - Custom styling
- `onPress?: () => void` - Touch handlers
- `testID?: string` - Testing identifiers

Components use TypeScript interfaces for type safety and expose CSS-like variants via props rather than creating new components for each variation.

## Data Model

### Routines
```sql
CREATE TABLE routines (
  id TEXT PRIMARY KEY,
  name TEXT,
  data TEXT, -- JSON string
  accentColor TEXT,
  createdAt TEXT, -- ISO string
  updatedAt TEXT  -- ISO string
);
```

### Sessions
```sql
CREATE TABLE sessions (
  id TEXT PRIMARY KEY,
  routineId TEXT,
  startAt TEXT, -- ISO string
  endAt TEXT, -- ISO string
  roundCount INTEGER,
  durationSec INTEGER,
  eventsJson TEXT, -- JSON array string
  caloriesEstimate REAL
);
```

### Settings
```sql
CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value TEXT -- JSON string
);
```

## Testing

The app includes a comprehensive testing strategy:

### Unit Tests

Timer logic is tested with Jest:

```bash
npm test
```

Tests cover:
- Timer state transitions
- Round and rest period calculations
- Time formatting
- Routine management

### Integration Tests

Integration tests verify the interaction between components and services.

### Manual Testing

Manual testing procedures:

1. Background timer reliability (using adb commands)
2. Sound playback in various states
3. Haptic feedback on different devices
4. UI responsiveness and animations
5. Data persistence across app restarts

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License.