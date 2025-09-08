// Timer logic unit tests

// Mock the timer state
let timerState = {
  status: 'idle',
  timeRemaining: 300, // 5 minutes
  currentRound: 1,
  totalRounds: 12,
};

// Mock timer functions
const startTimer = () => {
  timerState.status = 'running';
};

const pauseTimer = () => {
  timerState.status = 'paused';
};

const stopTimer = () => {
  timerState.status = 'idle';
  timerState.timeRemaining = 300;
};

const skipRound = () => {
  if (timerState.currentRound < timerState.totalRounds) {
    timerState.currentRound++;
    timerState.timeRemaining = timerState.currentRound % 2 === 1 ? 180 : 60; // 3 min round, 1 min rest
  }
};

// Format time helper
const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

describe('Timer Logic', () => {
  beforeEach(() => {
    // Reset timer state before each test
    timerState = {
      status: 'idle',
      timeRemaining: 300,
      currentRound: 1,
      totalRounds: 12,
    };
  });

  test('should start the timer', () => {
    startTimer();
    expect(timerState.status).toBe('running');
  });

  test('should pause the timer', () => {
    startTimer();
    pauseTimer();
    expect(timerState.status).toBe('paused');
  });

  test('should stop the timer and reset', () => {
    startTimer();
    timerState.timeRemaining = 150; // Change time
    stopTimer();
    expect(timerState.status).toBe('idle');
    expect(timerState.timeRemaining).toBe(300); // Should be reset
  });

  test('should skip to next round', () => {
    const initialRound = timerState.currentRound;
    skipRound();
    expect(timerState.currentRound).toBe(initialRound + 1);
  });

  test('should format time correctly', () => {
    expect(formatTime(0)).toBe('00:00');
    expect(formatTime(30)).toBe('00:30');
    expect(formatTime(60)).toBe('01:00');
    expect(formatTime(90)).toBe('01:30');
    expect(formatTime(300)).toBe('05:00');
    expect(formatTime(3600)).toBe('60:00');
  });

  test('should alternate between round and rest periods when skipping', () => {
    // Start with round 1 (odd)
    expect(timerState.currentRound % 2).toBe(1);
    
    // Skip to round 2 (even) - should be rest period
    skipRound();
    expect(timerState.currentRound % 2).toBe(0);
    
    // Skip to round 3 (odd) - should be round period
    skipRound();
    expect(timerState.currentRound % 2).toBe(1);
  });
});