// Types
export interface Routine {
  id: string;
  name: string;
  rounds: number;
  roundLength: number; // in seconds
  restLength: number; // in seconds
  warmup?: number; // in seconds
  cooldown?: number; // in seconds
  preRoundCountdown: number; // in seconds
  autoStartNextRound: boolean;
  soundProfile: string;
  lighting: boolean;
  vibrationPattern: number[];
  accentColor: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Settings {
  defaultRounds: number;
  defaultRoundLength: number;
  defaultRestLength: number;
  soundPack: string;
  vibration: boolean;
  notifications: boolean;
  theme: 'dark' | 'light';
}

export interface TimerState {
  status: 'idle' | 'precountdown' | 'running' | 'rest' | 'paused' | 'finished';
  currentRoutineId: string | null;
  currentRound: number;
  totalRounds: number;
  timeRemaining: number;
  totalTime: number;
}

export interface AppState {
  routines: Routine[];
  settings: Settings;
  timer: TimerState;
  currentRoutineId: string | null;
}

// Action Types
export type AppAction =
  | { type: 'SET_ROUTINES'; payload: Routine[] }
  | { type: 'ADD_ROUTINE'; payload: Routine }
  | { type: 'UPDATE_ROUTINE'; payload: Routine }
  | { type: 'DELETE_ROUTINE'; payload: string }
  | { type: 'SET_SETTINGS'; payload: Settings }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<Settings> }
  | { type: 'SET_TIMER_STATE'; payload: TimerState }
  | { type: 'UPDATE_TIMER_STATUS'; payload: TimerState['status'] }
  | { type: 'SET_CURRENT_ROUTINE'; payload: string | null }
  | { type: 'RESET_TIMER' };

// Initial State
export const initialAppState: AppState = {
  routines: [],
  settings: {
    defaultRounds: 12,
    defaultRoundLength: 180,
    defaultRestLength: 60,
    soundPack: 'default',
    vibration: true,
    notifications: true,
    theme: 'dark',
  },
  timer: {
    status: 'idle',
    currentRoutineId: null,
    currentRound: 1,
    totalRounds: 12,
    timeRemaining: 180,
    totalTime: 180,
  },
  currentRoutineId: null,
};

// Reducer
export const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_ROUTINES':
      return {
        ...state,
        routines: action.payload,
      };
    
    case 'ADD_ROUTINE':
      return {
        ...state,
        routines: [...state.routines, action.payload],
      };
    
    case 'UPDATE_ROUTINE':
      return {
        ...state,
        routines: state.routines.map(routine =>
          routine.id === action.payload.id ? action.payload : routine
        ),
      };
    
    case 'DELETE_ROUTINE':
      return {
        ...state,
        routines: state.routines.filter(routine => routine.id !== action.payload),
      };
    
    case 'SET_SETTINGS':
      return {
        ...state,
        settings: action.payload,
      };
    
    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: {
          ...state.settings,
          ...action.payload,
        },
      };
    
    case 'SET_TIMER_STATE':
      return {
        ...state,
        timer: action.payload,
      };
    
    case 'UPDATE_TIMER_STATUS':
      return {
        ...state,
        timer: {
          ...state.timer,
          status: action.payload,
        },
      };
    
    case 'SET_CURRENT_ROUTINE':
      return {
        ...state,
        currentRoutineId: action.payload,
      };
    
    case 'RESET_TIMER':
      return {
        ...state,
        timer: {
          ...state.timer,
          status: 'idle',
          currentRound: 1,
          timeRemaining: state.timer.totalTime,
        },
      };
    
    default:
      return state;
  }
};