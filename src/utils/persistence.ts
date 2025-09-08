// Persistence utility for storing app data
// Uses SQLite as primary storage with AsyncStorage fallback

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Routine, Settings } from '../store/appReducer';

// SQLite setup (simplified - in a real app you would use a library like react-native-sqlite-storage)
class SQLiteWrapper {
  static async initialize(): Promise<void> {
    // Initialize database
    console.log('Initializing SQLite database');
  }

  static async executeQuery(query: string, params: any[] = []): Promise<any[]> {
    // Execute SQL query
    console.log('Executing query:', query, params);
    return [];
  }

  static async executeTransaction(queries: { query: string; params: any[] }[]): Promise<void> {
    // Execute multiple queries in a transaction
    console.log('Executing transaction with queries:', queries);
  }
}

// Data access objects for different entities
class RoutineDAO {
  static async createTable(): Promise<void> {
    const query = `
      CREATE TABLE IF NOT EXISTS routines (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        data TEXT NOT NULL,
        accentColor TEXT NOT NULL,
        createdAt TEXT NOT NULL,
        updatedAt TEXT NOT NULL
      )
    `;
    await SQLiteWrapper.executeQuery(query);
  }

  static async getAllRoutines(): Promise<Routine[]> {
    try {
      const result = await SQLiteWrapper.executeQuery('SELECT * FROM routines ORDER BY createdAt DESC');
      return result.map(row => ({
        ...JSON.parse(row.data),
        id: row.id,
        name: row.name,
        accentColor: row.accentColor,
        createdAt: new Date(row.createdAt),
        updatedAt: new Date(row.updatedAt),
      }));
    } catch (error) {
      console.error('Failed to fetch routines from SQLite, falling back to AsyncStorage', error);
      return await this.getAllRoutinesFallback();
    }
  }

  static async getRoutineById(id: string): Promise<Routine | null> {
    try {
      const result = await SQLiteWrapper.executeQuery('SELECT * FROM routines WHERE id = ?', [id]);
      if (result.length === 0) return null;
      
      const row = result[0];
      return {
        ...JSON.parse(row.data),
        id: row.id,
        name: row.name,
        accentColor: row.accentColor,
        createdAt: new Date(row.createdAt),
        updatedAt: new Date(row.updatedAt),
      };
    } catch (error) {
      console.error('Failed to fetch routine from SQLite, falling back to AsyncStorage', error);
      return await this.getRoutineByIdFallback(id);
    }
  }

  static async saveRoutine(routine: Routine): Promise<void> {
    const data = {
      ...routine,
      createdAt: routine.createdAt.toISOString(),
      updatedAt: routine.updatedAt.toISOString(),
    };
    
    delete (data as any).id;
    delete (data as any).name;
    delete (data as any).accentColor;
    
    try {
      await SQLiteWrapper.executeTransaction([
        {
          query: `
            INSERT OR REPLACE INTO routines (id, name, data, accentColor, createdAt, updatedAt)
            VALUES (?, ?, ?, ?, ?, ?)
          `,
          params: [
            routine.id,
            routine.name,
            JSON.stringify(data),
            routine.accentColor,
            routine.createdAt.toISOString(),
            routine.updatedAt.toISOString(),
          ],
        },
      ]);
    } catch (error) {
      console.error('Failed to save routine to SQLite, falling back to AsyncStorage', error);
      await this.saveRoutineFallback(routine);
    }
  }

  static async deleteRoutine(id: string): Promise<void> {
    try {
      await SQLiteWrapper.executeQuery('DELETE FROM routines WHERE id = ?', [id]);
    } catch (error) {
      console.error('Failed to delete routine from SQLite, falling back to AsyncStorage', error);
      await this.deleteRoutineFallback(id);
    }
  }

  // AsyncStorage fallback methods
  private static async getAllRoutinesFallback(): Promise<Routine[]> {
    try {
      const routinesJson = await AsyncStorage.getItem('routines');
      if (!routinesJson) return [];
      
      const routines = JSON.parse(routinesJson);
      return routines.map((routine: any) => ({
        ...routine,
        createdAt: new Date(routine.createdAt),
        updatedAt: new Date(routine.updatedAt),
      }));
    } catch (error) {
      console.error('Failed to fetch routines from AsyncStorage', error);
      return [];
    }
  }

  private static async getRoutineByIdFallback(id: string): Promise<Routine | null> {
    try {
      const routines = await this.getAllRoutinesFallback();
      return routines.find(routine => routine.id === id) || null;
    } catch (error) {
      console.error('Failed to fetch routine from AsyncStorage', error);
      return null;
    }
  }

  private static async saveRoutineFallback(routine: Routine): Promise<void> {
    try {
      const routines = await this.getAllRoutinesFallback();
      const existingIndex = routines.findIndex(r => r.id === routine.id);
      
      if (existingIndex >= 0) {
        routines[existingIndex] = routine;
      } else {
        routines.push(routine);
      }
      
      await AsyncStorage.setItem('routines', JSON.stringify(routines));
    } catch (error) {
      console.error('Failed to save routine to AsyncStorage', error);
    }
  }

  private static async deleteRoutineFallback(id: string): Promise<void> {
    try {
      const routines = await this.getAllRoutinesFallback();
      const filteredRoutines = routines.filter(routine => routine.id !== id);
      await AsyncStorage.setItem('routines', JSON.stringify(filteredRoutines));
    } catch (error) {
      console.error('Failed to delete routine from AsyncStorage', error);
    }
  }
}

class SettingsDAO {
  static async createTable(): Promise<void> {
    const query = `
      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      )
    `;
    await SQLiteWrapper.executeQuery(query);
  }

  static async getSettings(): Promise<Settings> {
    try {
      const result = await SQLiteWrapper.executeQuery('SELECT * FROM settings');
      const settings: Partial<Settings> = {};
      
      for (const row of result) {
        try {
          (settings as any)[row.key] = JSON.parse(row.value);
        } catch (e) {
          (settings as any)[row.key] = row.value;
        }
      }
      
      // Return default settings merged with saved settings
      return {
        defaultRounds: 12,
        defaultRoundLength: 180,
        defaultRestLength: 60,
        soundPack: 'default',
        vibration: true,
        notifications: true,
        theme: 'dark',
        ...settings,
      };
    } catch (error) {
      console.error('Failed to fetch settings from SQLite, falling back to AsyncStorage', error);
      return await this.getSettingsFallback();
    }
  }

  static async saveSettings(settings: Settings): Promise<void> {
    try {
      const queries = Object.entries(settings).map(([key, value]) => ({
        query: 'INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)',
        params: [key, JSON.stringify(value)],
      }));
      
      await SQLiteWrapper.executeTransaction(queries);
    } catch (error) {
      console.error('Failed to save settings to SQLite, falling back to AsyncStorage', error);
      await this.saveSettingsFallback(settings);
    }
  }

  // AsyncStorage fallback methods
  private static async getSettingsFallback(): Promise<Settings> {
    try {
      const settingsJson = await AsyncStorage.getItem('settings');
      if (!settingsJson) {
        return {
          defaultRounds: 12,
          defaultRoundLength: 180,
          defaultRestLength: 60,
          soundPack: 'default',
          vibration: true,
          notifications: true,
          theme: 'dark',
        };
      }
      
      return JSON.parse(settingsJson);
    } catch (error) {
      console.error('Failed to fetch settings from AsyncStorage', error);
      return {
        defaultRounds: 12,
        defaultRoundLength: 180,
        defaultRestLength: 60,
        soundPack: 'default',
        vibration: true,
        notifications: true,
        theme: 'dark',
      };
    }
  }

  private static async saveSettingsFallback(settings: Settings): Promise<void> {
    try {
      await AsyncStorage.setItem('settings', JSON.stringify(settings));
    } catch (error) {
      console.error('Failed to save settings to AsyncStorage', error);
    }
  }
}

// Session DAO for storing training session data
class SessionDAO {
  static async createTable(): Promise<void> {
    const query = `
      CREATE TABLE IF NOT EXISTS sessions (
        id TEXT PRIMARY KEY,
        routineId TEXT NOT NULL,
        startAt TEXT NOT NULL,
        endAt TEXT,
        roundCount INTEGER NOT NULL,
        durationSec INTEGER NOT NULL,
        eventsJson TEXT NOT NULL,
        caloriesEstimate REAL
      )
    `;
    await SQLiteWrapper.executeQuery(query);
  }

  // Export session data as CSV
  static async exportSessionCSV(sessionId: string): Promise<string> {
    // This is a simplified implementation
    // In a real app, you would generate proper CSV format
    return `Session data for ${sessionId}`;
  }

  // Export all sessions as CSV
  static async exportAllCSV(): Promise<string> {
    // This is a simplified implementation
    return 'All session data';
  }
}

// Initialize database tables
export const initializeDatabase = async (): Promise<void> => {
  await SQLiteWrapper.initialize();
  await RoutineDAO.createTable();
  await SettingsDAO.createTable();
  await SessionDAO.createTable();
};

// Export DAOs
export { RoutineDAO, SettingsDAO, SessionDAO };