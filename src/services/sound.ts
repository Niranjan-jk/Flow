// Sound service for playing sounds in the app
// This service works in conjunction with the native Android service for low-latency playback

import { NativeModules, Platform } from 'react-native';

// Define the native sound module interface
interface NativeSoundModule {
  playSound(soundName: string): Promise<void>;
  setVolume(volume: number): Promise<void>;
  preloadSounds(): Promise<void>;
}

// Get the native sound module
const { FlowSoundManager } = NativeModules as {
  FlowSoundManager?: NativeSoundModule;
};

class SoundService {
  private static instance: SoundService;
  private volume: number = 1.0;

  private constructor() {}

  static getInstance(): SoundService {
    if (!SoundService.instance) {
      SoundService.instance = new SoundService();
    }
    return SoundService.instance;
  }

  // Play a sound by name
  async playSound(soundName: string): Promise<void> {
    // If native module is available, use it for low latency
    if (FlowSoundManager && Platform.OS === 'android') {
      try {
        await FlowSoundManager.playSound(soundName);
        return;
      } catch (error) {
        console.warn('Native sound playback failed, falling back to JS', error);
      }
    }

    // Fallback to JavaScript sound playback
    // In a real implementation, you would use a library like react-native-sound
    console.log(`Playing sound: ${soundName}`);
  }

  // Set volume for all sounds
  async setVolume(volume: number): Promise<void> {
    this.volume = Math.max(0, Math.min(1, volume)); // Clamp between 0 and 1
    
    if (FlowSoundManager && Platform.OS === 'android') {
      try {
        await FlowSoundManager.setVolume(this.volume);
        return;
      } catch (error) {
        console.warn('Failed to set native sound volume', error);
      }
    }

    // Fallback for JS implementation
    console.log(`Setting volume to: ${this.volume}`);
  }

  // Preload all sounds for immediate playback
  async preloadSounds(): Promise<void> {
    if (FlowSoundManager && Platform.OS === 'android') {
      try {
        await FlowSoundManager.preloadSounds();
        return;
      } catch (error) {
        console.warn('Failed to preload sounds in native module', error);
      }
    }

    // Fallback for JS implementation
    console.log('Preloading sounds in JS');
  }

  // Sound names for easy reference
  static SoundNames = {
    ROUND_BELL_SHORT: 'round_bell_short',
    ROUND_BELL_DOUBLE: 'round_bell_double',
    GLOVE_WHOOSH: 'glove_whoosh',
    COUNTDOWN_BEEP: 'countdown_beep_1',
    SESSION_END_FANFARE: 'session_end_fanfare',
    CLICK_SOFT: 'click_soft',
    REST_TONE: 'rest_tone',
  };
}

export default SoundService.getInstance();

// Export sound names for convenience
export const Sounds = SoundService.SoundNames;