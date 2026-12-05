import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Clock,
  Timer,
  Hourglass,
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  Check,
  Plus,
  Trash2,
  Edit3,
  ChevronUp,
  ChevronDown,
  SlidersHorizontal,
  X,
  Volume2,
  VolumeX,
  ListTodo,
  Type,
  Sparkles,
  CheckCircle2,
  GripVertical,
  Maximize2,
  Minimize2
} from 'lucide-react';

/**
 * ============================================================================
 * FOCUSFLOW — COMMERCIAL-GRADE MINIMALIST PRODUCTIVITY DASHBOARD
 * Architecture: Single-file React application ready for GitHub + Vercel deploy
 * Features:
 *  - Mechanical 3D split-flap flip clock with realistic upper/lower folding flaps
 *  - Timestamp-based drift-free Clock, Pomodoro, and Custom Timer modes
 *  - Pure Web Audio API harmonic chime synthesis (zero external assets)
 *  - Interactive Font Switcher (SF Pro, Geometric Sans, Technical Mono, Serif)
 *  - Full CSS Custom Property Theme Engine with 7 curated themes + granular pickers
 *  - Persistent Task Checklist with inline editing, reordering & progress tracking
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// 1. TYPOGRAPHY & THEME DEFINITIONS
// ----------------------------------------------------------------------------

const FONT_OPTIONS = [
  {
    id: 'sf-pro',
    label: 'SF Pro',
    description: 'Apple System Display',
    family: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", system-ui, sans-serif',
  },
  {
    id: 'geometric',
    label: 'Geometric',
    description: 'Clean Modern Sans',
    family: '"Inter", "Plus Jakarta Sans", "Helvetica Neue", Arial, sans-serif',
  },
  {
    id: 'mono',
    label: 'Precision Mono',
    description: 'Technical Monospace',
    family: '"JetBrains Mono", "SF Mono", Menlo, Monaco, Consolas, monospace',
  },
  {
    id: 'serif',
    label: 'Editorial Serif',
    description: 'New York / Classic',
    family: '"New York", "Iowan Old Style", "Playfair Display", Georgia, serif',
  },
];

const PRESET_THEMES = {
  midnight: {
    id: 'midnight',
    name: 'Midnight',
    isLight: false,
    colors: {
      pageBg: '#090b10',
      pageAccent: '#172554',
      ambientGradient: true,
      clockBg: '#0d1017',
      clockPanel: '#141923',
      clockDigit: '#f1f5f9',
      clockHinge: '#07090e',
      clockBorder: '#1e2636',
      clockShadow: 0.55,
      primaryAccent: '#3b82f6',
      secondaryAccent: '#60a5fa',
      buttonBg: '#1e293b',
      progressBar: '#3b82f6',
      highlight: '#1e3a8a',
      taskBg: '#0f131c',
      checkboxColor: '#3b82f6',
      completedTask: '#475569',
      taskText: '#e2e8f0',
      pomoFocus: '#3b82f6',
      pomoShort: '#10b981',
      pomoLong: '#8b5cf6',
      pomoProgress: '#3b82f6',
    },
  },
  obsidian: {
    id: 'obsidian',
    name: 'Obsidian',
    isLight: false,
    colors: {
      pageBg: '#050505',
      pageAccent: '#18181b',
      ambientGradient: false,
      clockBg: '#0a0a0a',
      clockPanel: '#121212',
      clockDigit: '#fafafa',
      clockHinge: '#000000',
      clockBorder: '#242424',
      clockShadow: 0.7,
      primaryAccent: '#e4e4e7',
      secondaryAccent: '#a1a1aa',
      buttonBg: '#1c1c1e',
      progressBar: '#d4d4d8',
      highlight: '#27272a',
      taskBg: '#0c0c0c',
      checkboxColor: '#e4e4e7',
      completedTask: '#52525b',
      taskText: '#f4f4f5',
      pomoFocus: '#e4e4e7',
      pomoShort: '#a1a1aa',
      pomoLong: '#71717a',
      pomoProgress: '#e4e4e7',
    },
  },
  arctic: {
    id: 'arctic',
    name: 'Arctic',
    isLight: true,
    colors: {
      pageBg: '#f4f7fb',
      pageAccent: '#dbeafe',
      ambientGradient: true,
      clockBg: '#eaf0f8',
      clockPanel: '#ffffff',
      clockDigit: '#0f172a',
      clockHinge: '#cbd5e1',
      clockBorder: '#dce5f2',
      clockShadow: 0.14,
      primaryAccent: '#0284c7',
      secondaryAccent: '#0ea5e9',
      buttonBg: '#e2e8f0',
      progressBar: '#0284c7',
      highlight: '#e0f2fe',
      taskBg: '#ffffff',
      checkboxColor: '#0284c7',
      completedTask: '#94a3b8',
      taskText: '#1e293b',
      pomoFocus: '#0284c7',
      pomoShort: '#0d9488',
      pomoLong: '#4f46e5',
      pomoProgress: '#0284c7',
    },
  },
  forest: {
    id: 'forest',
    name: 'Forest',
    isLight: false,
    colors: {
      pageBg: '#08100d',
      pageAccent: '#064e3b',
      ambientGradient: true,
      clockBg: '#0c1612',
      clockPanel: '#12211b',
      clockDigit: '#ecfdf5',
      clockHinge: '#050a08',
      clockBorder: '#1b332a',
      clockShadow: 0.6,
      primaryAccent: '#34d399',
      secondaryAccent: '#6ee7b7',
      buttonBg: '#162b23',
      progressBar: '#34d399',
      highlight: '#065f46',
      taskBg: '#0d1914',
      checkboxColor: '#34d399',
      completedTask: '#4b6b5e',
      taskText: '#d1fae5',
      pomoFocus: '#34d399',
      pomoShort: '#a3e635',
      pomoLong: '#2dd4bf',
      pomoProgress: '#34d399',
    },
  },
  lavender: {
    id: 'lavender',
    name: 'Lavender',
    isLight: false,
    colors: {
      pageBg: '#0d0a14',
      pageAccent: '#3b0764',
      ambientGradient: true,
      clockBg: '#130f1d',
      clockPanel: '#1b1629',
      clockDigit: '#f5f3ff',
      clockHinge: '#08060d',
      clockBorder: '#2a223f',
      clockShadow: 0.58,
      primaryAccent: '#a78bfa',
      secondaryAccent: '#c4b5fd',
      buttonBg: '#241d38',
      progressBar: '#a78bfa',
      highlight: '#4c1d95',
      taskBg: '#141020',
      checkboxColor: '#a78bfa',
      completedTask: '#5b5175',
      taskText: '#ede9fe',
      pomoFocus: '#a78bfa',
      pomoShort: '#f472b6',
      pomoLong: '#818cf8',
      pomoProgress: '#a78bfa',
    },
  },
  sunset: {
    id: 'sunset',
    name: 'Sunset',
    isLight: false,
    colors: {
      pageBg: '#120b08',
      pageAccent: '#7c2d12',
      ambientGradient: true,
      clockBg: '#1a100c',
      clockPanel: '#241712',
      clockDigit: '#fff7ed',
      clockHinge: '#0a0604',
      clockBorder: '#38231b',
      clockShadow: 0.6,
      primaryAccent: '#f59e0b',
      secondaryAccent: '#fb923c',
      buttonBg: '#2e1d16',
      progressBar: '#f59e0b',
      highlight: '#78350f',
      taskBg: '#19100c',
      checkboxColor: '#f59e0b',
      completedTask: '#6e5044',
      taskText: '#ffedd5',
      pomoFocus: '#f59e0b',
      pomoShort: '#fb7185',
      pomoLong: '#ea580c',
      pomoProgress: '#f59e0b',
    },
  },
  monochrome: {
    id: 'monochrome',
    name: 'Monochrome',
    isLight: false,
    colors: {
      pageBg: '#111111',
      pageAccent: '#262626',
      ambientGradient: false,
      clockBg: '#171717',
      clockPanel: '#202020',
      clockDigit: '#ffffff',
      clockHinge: '#0a0a0a',
      clockBorder: '#333333',
      clockShadow: 0.5,
      primaryAccent: '#ffffff',
      secondaryAccent: '#a3a3a3',
      buttonBg: '#262626',
      progressBar: '#ffffff',
      highlight: '#404040',
      taskBg: '#171717',
      checkboxColor: '#ffffff',
      completedTask: '#666666',
      taskText: '#f5f5f5',
      pomoFocus: '#ffffff',
      pomoShort: '#a3a3a3',
      pomoLong: '#737373',
      pomoProgress: '#ffffff',
    },
  },
};

const DEFAULT_SETTINGS = {
  themeId: 'midnight',
  isLight: false,
  fontId: 'sf-pro',
  colors: { ...PRESET_THEMES.midnight.colors },
  clockSize: 1.0, // scale multiplier 0.65 to 1.35
  clockRadius: 14, // px
  use24Hour: false,
  showSeconds: true,
  showDate: true,
  showClockProgress: true,
  showProgressPercent: true,
  soundEnabled: true,
  autoStartPomodoro: false,
  animationsEnabled: true,
  pomoDurations: {
    focus: 25,
    shortBreak: 5,
    longBreak: 15,
  },
};

const INITIAL_TASKS = [
  { id: 't-1', text: 'Review architectural specifications and priorities', completed: true },
  { id: 't-2', text: 'Complete deep work block without notifications', completed: false },
  { id: 't-3', text: 'Refine design tokens and responsive layout polish', completed: false },
];

// ----------------------------------------------------------------------------
// 2. WEB AUDIO API HARMONIC CHIME SYNTHESIZER (ZERO EXTERNAL DEPENDENCIES)
// ----------------------------------------------------------------------------

function playHarmonicChime(type = 'complete') {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const notes =
      type === 'complete'
        ? [523.25, 659.25, 783.99, 1046.5] // C5, E5, G5, C6 warm major chord
        : [587.33, 880.0]; // D5, A5 subtle interval

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.11);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.11 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 1.45);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.11);
      osc.stop(now + idx * 0.11 + 1.5);
    });
  } catch {
    // Fail gracefully if browser blocks audio prior to interaction
  }
}

// ----------------------------------------------------------------------------
// 3. MECHANICAL SPLIT-FLAP DIGIT & PAIR COMPONENTS
// ----------------------------------------------------------------------------

/**
 * Single Split-Flap Digit Card
 * Renders an authentic 4-layer split-flap mechanism:
 *  1. Static Top Half (displays target/new digit)
 *  2. Static Bottom Half (displays previous digit during flip, then new digit)
 *  3. Animated Top Flap (displays previous digit, folds down 0 -> -90deg)
 *  4. Animated Bottom Flap (displays new digit, unfolds 90 -> 0deg)
 */
const SplitFlapDigit = React.memo(({ digit, animationsEnabled }) => {
  const [currentDigit, setCurrentDigit] = useState(digit);
  const [previousDigit, setPreviousDigit] = useState(digit);
  const [flipKey, setFlipKey] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    if (digit !== currentDigit) {
      if (!animationsEnabled) {
        setPreviousDigit(digit);
        setCurrentDigit(digit);
        setIsFlipping(false);
        return;
      }
      setPreviousDigit(currentDigit);
      setCurrentDigit(digit);
      setIsFlipping(true);
      setFlipKey((k) => k + 1);

      const timer = setTimeout(() => {
        setIsFlipping(false);
        setPreviousDigit(digit);
      }, 540);

      return () => clearTimeout(timer);
    }
  }, [digit, currentDigit, animationsEnabled]);

  return (
    <div className="flip-digit-card select-none">
      {/* Static Upper Half: Always shows the incoming/current digit */}
      <div className="flap-half flap-top">
        <span className="flap-glyph">{currentDigit}</span>
      </div>

      {/* Static Lower Half: Shows previous digit while top flap falls, then current */}
      <div className="flap-half flap-bottom">
        <span className="flap-glyph">{isFlipping ? previousDigit : currentDigit}</span>
      </div>

      {/* Animated Mechanical Flaps */}
      {isFlipping && animationsEnabled && (
        <React.Fragment key={flipKey}>
          {/* Top Flap folding down from 0deg to -90deg */}
          <div className="flap-half flap-top flap-anim-top">
            <span className="flap-glyph">{previousDigit}</span>
            <div className="flap-shade-top" />
          </div>

          {/* Bottom Flap unfolding from 90deg to 0deg */}
          <div className="flap-half flap-bottom flap-anim-bottom">
            <span className="flap-glyph">{currentDigit}</span>
            <div className="flap-shade-bottom" />
          </div>
        </React.Fragment>
      )}

      {/* Center Mechanical Hinge Line & Side Notches */}
      <div className="flap-hinge" />
      <div className="flap-pin flap-pin-left" />
      <div className="flap-pin flap-pin-right" />
    </div>
  );
});

/**
 * Paired Two-Digit Group (e.g., HH, MM, SS) inside a refined housing
 */
const FlipUnitGroup = React.memo(({ value, label, badge, animationsEnabled }) => {
  const padded = String(Math.max(0, Math.min(99, value))).padStart(2, '0');
  const d1 = padded[0];
  const d2 = padded[1];

  return (
    <div className="flex flex-col items-center">
      <div className="flip-group-housing relative flex items-center gap-[3px] sm:gap-[5px]">
        <SplitFlapDigit digit={d1} animationsEnabled={animationsEnabled} />
        <SplitFlapDigit digit={d2} animationsEnabled={animationsEnabled} />
        {badge && (
          <span className="flip-meridiem-badge">
            {badge}
          </span>
        )}
      </div>
      {label && (
        <span className="mt-2.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] opacity-45">
          {label}
        </span>
      )}
    </div>
  );
});

const FlipColonSeparator = React.memo(({ pulse }) => (
  <div className={`flip-colon ${pulse ? 'is-pulsing' : ''}`} aria-hidden="true">
    <span className="flip-colon-dot" />
    <span className="flip-colon-dot" />
  </div>
));

// ----------------------------------------------------------------------------
// 4. MAIN APPLICATION COMPONENT
// ----------------------------------------------------------------------------

export default function App() {
  // --- Persistent Settings State ---
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('focusflow_settings_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_SETTINGS,
          ...parsed,
          colors: { ...DEFAULT_SETTINGS.colors, ...(parsed.colors || {}) },
          pomoDurations: { ...DEFAULT_SETTINGS.pomoDurations, ...(parsed.pomoDurations || {}) },
        };
      }
    } catch {
      // Fallback to defaults
    }
    return DEFAULT_SETTINGS;
  });

  // Respect OS reduced motion preference on initial mount if user hasn't explicitly overridden
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches && !localStorage.getItem('focusflow_settings_v1')) {
      setSettings((prev) => ({ ...prev, animationsEnabled: false }));
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('focusflow_settings_v1', JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  // --- Persistent Tasks State ---
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('focusflow_tasks_v1');
      return saved ? JSON.parse(saved) : INITIAL_TASKS;
    } catch {
      return INITIAL_TASKS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('focusflow_tasks_v1', JSON.stringify(tasks));
    } catch {
      // Ignore
    }
  }, [tasks]);

  // --- Mode & UI Panels State ---
  const [mode, setMode] = useState('clock'); // 'clock' | 'pomodoro' | 'timer'
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [tasksOpen, setTasksOpen] = useState(true);
  const [focusZenMode, setFocusZenMode] = useState(false);

  // --- Live Wall-Clock State ---
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 200); // High frequency polling ensures zero skipped seconds
    return () => clearInterval(interval);
  }, []);

  // --- Pomodoro Engine (Timestamp-based so inactive tabs never drift) ---
  const [pomoPhase, setPomoPhase] = useState('focus'); // 'focus' | 'shortBreak' | 'longBreak'
  const [pomoRunning, setPomoRunning] = useState(false);
  const [pomoEndTime, setPomoEndTime] = useState(null);
  const [pomoRemainingMs, setPomoRemainingMs] = useState(
    () => settings.pomoDurations.focus * 60 * 1000
  );
  const [completedFocusSessions, setCompletedFocusSessions] = useState(0);
  const [sessionBanner, setSessionBanner] = useState(null);

  const getPomoDurationMs = useCallback(
    (phase) => (settings.pomoDurations[phase] || 25) * 60 * 1000,
    [settings.pomoDurations]
  );

  // Sync remaining time when durations change while paused
  useEffect(() => {
    if (!pomoRunning && !pomoEndTime) {
      setPomoRemainingMs(getPomoDurationMs(pomoPhase));
    }
  }, [settings.pomoDurations, pomoPhase, pomoRunning, pomoEndTime, getPomoDurationMs]);

  const handlePomoPhaseComplete = useCallback(
    (finishedPhase, currentCompletedCount) => {
      if (settings.soundEnabled) {
        playHarmonicChime('complete');
      }

      let nextPhase = 'focus';
      let nextCompleted = currentCompletedCount;

      if (finishedPhase === 'focus') {
        nextCompleted = currentCompletedCount + 1;
        setCompletedFocusSessions(nextCompleted);
        nextPhase = nextCompleted % 4 === 0 ? 'longBreak' : 'shortBreak';
        setSessionBanner(
          nextPhase === 'longBreak'
            ? 'Focus session complete — Long break ready'
            : 'Focus session complete — Short break ready'
        );
      } else {
        nextPhase = 'focus';
        setSessionBanner('Break finished — Ready to focus');
      }

      const nextDuration = getPomoDurationMs(nextPhase);
      setPomoPhase(nextPhase);
      setPomoRemainingMs(nextDuration);

      if (settings.autoStartPomodoro) {
        setPomoEndTime(Date.now() + nextDuration);
        setPomoRunning(true);
      } else {
        setPomoEndTime(null);
        setPomoRunning(false);
      }
    },
    [settings.soundEnabled, settings.autoStartPomodoro, getPomoDurationMs]
  );

  useEffect(() => {
    if (!pomoRunning || !pomoEndTime) return;

    const tick = () => {
      const rem = pomoEndTime - Date.now();
      if (rem <= 0) {
        setPomoRemainingMs(0);
        handlePomoPhaseComplete(pomoPhase, completedFocusSessions);
      } else {
        setPomoRemainingMs(rem);
      }
    };

    tick();
    const id = setInterval(tick, 150);
    return () => clearInterval(id);
  }, [pomoRunning, pomoEndTime, pomoPhase, completedFocusSessions, handlePomoPhaseComplete]);

  const togglePomoStartPause = () => {
    setSessionBanner(null);
    if (pomoRunning) {
      const rem = Math.max(0, pomoEndTime - Date.now());
      setPomoRemainingMs(rem);
      setPomoEndTime(null);
      setPomoRunning(false);
    } else {
      const base = pomoRemainingMs > 0 ? pomoRemainingMs : getPomoDurationMs(pomoPhase);
      setPomoEndTime(Date.now() + base);
      setPomoRunning(true);
    }
  };

  const resetPomodoro = () => {
    setSessionBanner(null);
    setPomoRunning(false);
    setPomoEndTime(null);
    setPomoRemainingMs(getPomoDurationMs(pomoPhase));
  };

  const selectPomoPhase = (targetPhase) => {
    setSessionBanner(null);
    setPomoRunning(false);
    setPomoEndTime(null);
    setPomoPhase(targetPhase);
    setPomoRemainingMs(getPomoDurationMs(targetPhase));
  };

  const skipPomoPhase = () => {
    setSessionBanner(null);
    const nextPhase =
      pomoPhase === 'focus'
        ? (completedFocusSessions + 1) % 4 === 0
          ? 'longBreak'
          : 'shortBreak'
        : 'focus';
    selectPomoPhase(nextPhase);
  };

  // --- Custom Timer Engine (Timestamp-based) ---
  const [customInput, setCustomInput] = useState({ hours: 0, minutes: 15, seconds: 0 });
  const [customTotalMs, setCustomTotalMs] = useState(15 * 60 * 1000);
  const [customRemainingMs, setCustomRemainingMs] = useState(15 * 60 * 1000);
  const [customRunning, setCustomRunning] = useState(false);
  const [customEndTime, setCustomEndTime] = useState(null);
  const [customFinishedBanner, setCustomFinishedBanner] = useState(false);

  const applyCustomDuration = (h, m, s) => {
    const clampedH = Math.max(0, Math.min(99, Number(h) || 0));
    const clampedM = Math.max(0, Math.min(59, Number(m) || 0));
    const clampedS = Math.max(0, Math.min(59, Number(s) || 0));
    setCustomInput({ hours: clampedH, minutes: clampedM, seconds: clampedS });
    const total = (clampedH * 3600 + clampedM * 60 + clampedS) * 1000;
    setCustomRunning(false);
    setCustomEndTime(null);
    setCustomFinishedBanner(false);
    setCustomTotalMs(total);
    setCustomRemainingMs(total);
  };

  useEffect(() => {
    if (!customRunning || !customEndTime) return;

    const tick = () => {
      const rem = customEndTime - Date.now();
      if (rem <= 0) {
        setCustomRemainingMs(0);
        setCustomRunning(false);
        setCustomEndTime(null);
        setCustomFinishedBanner(true);
        if (settings.soundEnabled) {
          playHarmonicChime('complete');
        }
      } else {
        setCustomRemainingMs(rem);
      }
    };

    tick();
    const id = setInterval(tick, 150);
    return () => clearInterval(id);
  }, [customRunning, customEndTime, settings.soundEnabled]);

  const toggleCustomStartPause = () => {
    setCustomFinishedBanner(false);
    if (customRunning) {
      const rem = Math.max(0, customEndTime - Date.now());
      setCustomRemainingMs(rem);
      setCustomEndTime(null);
      setCustomRunning(false);
    } else {
      const startMs = customRemainingMs > 0 ? customRemainingMs : customTotalMs;
      if (startMs <= 0) return;
      setCustomEndTime(Date.now() + startMs);
      setCustomRunning(true);
    }
  };

  const resetCustomTimer = () => {
    setCustomFinishedBanner(false);
    setCustomRunning(false);
    setCustomEndTime(null);
    setCustomRemainingMs(customTotalMs);
  };

  // --- Task Checklist Handlers ---
  const [newTaskText, setNewTaskText] = useState('');
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTaskText, setEditingTaskText] = useState('');
  const [draggedTaskIdx, setDraggedTaskIdx] = useState(null);

  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmed = newTaskText.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      ...prev,
      { id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, text: trimmed, completed: false },
    ]);
    setNewTaskText('');
  };

  const toggleTaskComplete = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editingTaskId === id) setEditingTaskId(null);
  };

  const startEditingTask = (task) => {
    setEditingTaskId(task.id);
    setEditingTaskText(task.text);
  };

  const saveEditedTask = (id) => {
    const trimmed = editingTaskText.trim();
    if (trimmed) {
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, text: trimmed } : t)));
    }
    setEditingTaskId(null);
  };

  const moveTask = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= tasks.length) return;
    setTasks((prev) => {
      const copy = [...prev];
      const [removed] = copy.splice(index, 1);
      copy.splice(target, 0, removed);
      return copy;
    });
  };

  const handleDragStart = (index) => setDraggedTaskIdx(index);
  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (draggedTaskIdx === null || draggedTaskIdx === index) return;
    setTasks((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(draggedTaskIdx, 1);
      copy.splice(index, 0, item);
      return copy;
    });
    setDraggedTaskIdx(index);
  };
  const handleDragEnd = () => setDraggedTaskIdx(null);

  // --- Compute Display Digits & Progress for Active Mode ---
  const displayData = useMemo(() => {
    if (mode === 'clock') {
      const rawHours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();
      const meridiem = rawHours >= 12 ? 'PM' : 'AM';
      const hours = settings.use24Hour ? rawHours : rawHours % 12 || 12;

      const formattedDate = now.toLocaleDateString(undefined, {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });

      // Subtle day progress (percentage of 24h elapsed)
      const secondsToday = rawHours * 3600 + minutes * 60 + seconds;
      const dayProgress = Math.min(100, Math.max(0, (secondsToday / 86400) * 100));

      return {
        showHours: true,
        hours,
        minutes,
        seconds,
        meridiem: settings.use24Hour ? null : meridiem,
        showSeconds: settings.showSeconds,
        subtitle: settings.showDate ? formattedDate : null,
        progress: dayProgress,
        showProgress: settings.showClockProgress,
        progressColor: settings.colors.progressBar,
        isColonPulsing: true,
      };
    }

    if (mode === 'pomodoro') {
      const totalSeconds = Math.ceil(pomoRemainingMs / 1000);
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      const totalPhaseMs = getPomoDurationMs(pomoPhase);
      const elapsedRatio = totalPhaseMs > 0 ? 1 - pomoRemainingMs / totalPhaseMs : 0;
      const progress = Math.min(100, Math.max(0, elapsedRatio * 100));

      const phaseColor =
        pomoPhase === 'focus'
          ? settings.colors.pomoFocus
          : pomoPhase === 'shortBreak'
          ? settings.colors.pomoShort
          : settings.colors.pomoLong;

      return {
        showHours: hours > 0,
        hours,
        minutes,
        seconds,
        meridiem: null,
        showSeconds: true,
        subtitle: null,
        progress,
        showProgress: true,
        progressColor: settings.colors.pomoProgress || phaseColor,
        isColonPulsing: pomoRunning,
      };
    }

    // Custom Timer mode
    const totalSeconds = Math.ceil(customRemainingMs / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const elapsedRatio = customTotalMs > 0 ? 1 - customRemainingMs / customTotalMs : 0;
    const progress = Math.min(100, Math.max(0, elapsedRatio * 100));

    return {
      showHours: true,
      hours,
      minutes,
      seconds,
      meridiem: null,
      showSeconds: true,
      subtitle: null,
      progress,
      showProgress: true,
      progressColor: settings.colors.progressBar,
      isColonPulsing: customRunning,
    };
  }, [
    mode,
    now,
    settings,
    pomoRemainingMs,
    pomoPhase,
    pomoRunning,
    getPomoDurationMs,
    customRemainingMs,
    customTotalMs,
    customRunning,
  ]);

  // --- Theme & CSS Variable Injection ---
  const activeFont = useMemo(
    () => FONT_OPTIONS.find((f) => f.id === settings.fontId) || FONT_OPTIONS[0],
    [settings.fontId]
  );

  const applyPresetTheme = (themeKey) => {
    const theme = PRESET_THEMES[themeKey];
    if (!theme) return;
    setSettings((prev) => ({
      ...prev,
      themeId: theme.id,
      isLight: theme.isLight,
      colors: { ...theme.colors },
    }));
  };

  const updateColor = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      themeId: 'custom',
      colors: {
        ...prev.colors,
        [key]: value,
      },
    }));
  };

  const resetAllSettings = () => {
    setSettings(DEFAULT_SETTINGS);
  };

  const completedTasksCount = tasks.filter((t) => t.completed).length;
  const taskCompletionPct = tasks.length > 0 ? Math.round((completedTasksCount / tasks.length) * 100) : 0;

  // Dynamic CSS custom properties bound to root wrapper
  const cssVars = {
    '--ff-font': activeFont.family,
    '--page-bg': settings.colors.pageBg,
    '--page-accent': settings.colors.pageAccent,
    '--clock-bg': settings.colors.clockBg,
    '--clock-panel': settings.colors.clockPanel,
    '--clock-digit': settings.colors.clockDigit,
    '--clock-hinge': settings.colors.clockHinge,
    '--clock-border': settings.colors.clockBorder,
    '--clock-shadow-alpha': settings.colors.clockShadow,
    '--clock-scale': settings.clockSize,
    '--clock-radius': `${settings.clockRadius}px`,
    '--primary-accent': settings.colors.primaryAccent,
    '--secondary-accent': settings.colors.secondaryAccent,
    '--button-bg': settings.colors.buttonBg,
    '--progress-bar': settings.colors.progressBar,
    '--highlight': settings.colors.highlight,
    '--task-bg': settings.colors.taskBg,
    '--checkbox-color': settings.colors.checkboxColor,
    '--completed-task': settings.colors.completedTask,
    '--task-text': settings.colors.taskText,
    '--pomo-focus': settings.colors.pomoFocus,
    '--pomo-short': settings.colors.pomoShort,
    '--pomo-long': settings.colors.pomoLong,
    '--text-main': settings.isLight ? '#0f172a' : '#f8fafc',
    '--text-muted': settings.isLight ? 'rgba(15, 23, 42, 0.56)' : 'rgba(248, 250, 252, 0.54)',
    '--surface-glass': settings.isLight ? 'rgba(255, 255, 255, 0.72)' : 'rgba(255, 255, 255, 0.035)',
    '--surface-border': settings.isLight ? 'rgba(15, 23, 42, 0.09)' : 'rgba(255, 255, 255, 0.08)',
  };

  return (
    <div
      style={cssVars}
      className={`focusflow-root min-h-screen w-full flex flex-col justify-between relative overflow-x-hidden ${
        settings.animationsEnabled ? 'theme-animated' : 'no-animations'
      }`}
    >
      {/* Embedded Precision Styles for 3D Split-Flap & Custom Properties */}
      <style>{`
        .focusflow-root {
          font-family: var(--ff-font);
          background-color: var(--page-bg);
          color: var(--text-main);
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .theme-animated,
        .theme-animated * {
          transition: background-color 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      color 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        /* Exclude transform/opacity transitions on actively flipping 3D flaps */
        .theme-animated .flap-half,
        .theme-animated .flap-glyph {
          transition: background-color 0.35s ease, color 0.35s ease !important;
        }

        /* Subtle ambient radial glow */
        .ambient-backdrop {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          background: radial-gradient(
            circle at 50% 36%,
            color-mix(in srgb, var(--page-accent) 32%, transparent) 0%,
            transparent 68%
          );
          opacity: ${settings.colors.ambientGradient ? 1 : 0};
          transition: opacity 0.5s ease;
        }

        /* Responsive Split-Flap Sizing */
        .flip-clock-stage {
          --unit-w: clamp(54px, 11.5vw, 116px);
          --unit-h: clamp(82px, 17vw, 172px);
          --digit-font: clamp(46px, 9.8vw, 102px);
          transform: scale(var(--clock-scale));
          transform-origin: center center;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        @media (max-width: 640px) {
          .flip-clock-stage {
            --unit-w: clamp(40px, 12.2vw, 56px);
            --unit-h: clamp(64px, 18.5vw, 86px);
            --digit-font: clamp(34px, 10.5vw, 48px);
          }
        }

        .flip-group-housing {
          background-color: var(--clock-bg);
          padding: clamp(6px, 1vw, 10px);
          border-radius: calc(var(--clock-radius) + 4px);
          border: 1px solid var(--clock-border);
          box-shadow:
            0 24px 54px -16px rgba(0, 0, 0, var(--clock-shadow-alpha)),
            inset 0 1px 0 rgba(255, 255, 255, 0.06);
        }

        .flip-digit-card {
          position: relative;
          width: var(--unit-w);
          height: var(--unit-h);
          border-radius: var(--clock-radius);
          background-color: var(--clock-panel);
          perspective: 1100px;
          box-shadow:
            0 8px 20px -6px rgba(0, 0, 0, calc(var(--clock-shadow-alpha) * 0.85)),
            inset 0 0 0 1px rgba(255, 255, 255, 0.04);
        }

        .flap-half {
          position: absolute;
          left: 0;
          width: 100%;
          height: 50%;
          overflow: hidden;
          background-color: var(--clock-panel);
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          transform-style: preserve-3d;
        }

        .flap-top {
          top: 0;
          border-top-left-radius: var(--clock-radius);
          border-top-right-radius: var(--clock-radius);
          transform-origin: 50% 100%;
          background-image: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.045) 0%,
            rgba(0, 0, 0, 0.04) 100%
          );
        }

        .flap-bottom {
          bottom: 0;
          border-bottom-left-radius: var(--clock-radius);
          border-bottom-right-radius: var(--clock-radius);
          transform-origin: 50% 0%;
          background-image: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.14) 0%,
            rgba(255, 255, 255, 0.015) 100%
          );
        }

        .flap-glyph {
          position: absolute;
          left: 0;
          width: 100%;
          height: var(--unit-h);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: var(--digit-font);
          font-weight: 600;
          line-height: 1;
          letter-spacing: -0.03em;
          font-variant-numeric: tabular-nums;
          color: var(--clock-digit);
        }

        .flap-top .flap-glyph {
          top: 0;
        }

        .flap-bottom .flap-glyph {
          bottom: 0;
        }

        /* Realistic Split-Flap Keyframes */
        .flap-anim-top {
          z-index: 3;
          animation: flipTopDown 0.26s cubic-bezier(0.37, 0, 0.63, 1) forwards;
        }

        .flap-anim-bottom {
          z-index: 4;
          transform: rotateX(90deg);
          animation: flipBottomDown 0.28s cubic-bezier(0.22, 1, 0.36, 1) 0.25s forwards;
        }

        .flap-shade-top,
        .flap-shade-bottom {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .flap-shade-top {
          background: linear-gradient(180deg, transparent, rgba(0, 0, 0, 0.55));
          opacity: 0;
          animation: shadeIncrease 0.26s ease-in forwards;
        }

        .flap-shade-bottom {
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.45), transparent);
          opacity: 1;
          animation: shadeDecrease 0.28s ease-out 0.25s forwards;
        }

        @keyframes flipTopDown {
          0% {
            transform: rotateX(0deg);
          }
          100% {
            transform: rotateX(-90deg);
          }
        }

        @keyframes flipBottomDown {
          0% {
            transform: rotateX(90deg);
          }
          100% {
            transform: rotateX(0deg);
          }
        }

        @keyframes shadeIncrease {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }

        @keyframes shadeDecrease {
          0% { opacity: 1; }
          100% { opacity: 0; }
        }

        /* Center Mechanical Crease & Side Hinge Pins */
        .flap-hinge {
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          height: 2px;
          transform: translateY(-50%);
          background-color: var(--clock-hinge);
          z-index: 6;
          box-shadow: 0 1px 0 rgba(255, 255, 255, 0.06);
        }

        .flap-pin {
          position: absolute;
          top: 50%;
          width: 4px;
          height: 10px;
          transform: translateY(-50%);
          background-color: var(--clock-hinge);
          z-index: 7;
          border-radius: 1px;
        }
        .flap-pin-left { left: 0; }
        .flap-pin-right { right: 0; }

        .flip-meridiem-badge {
          position: absolute;
          bottom: 10px;
          left: 12px;
          z-index: 10;
          font-size: clamp(9px, 1.1vw, 11px);
          font-weight: 700;
          letter-spacing: 0.12em;
          padding: 2px 6px;
          border-radius: 5px;
          color: var(--clock-digit);
          background-color: rgba(128, 128, 128, 0.16);
          backdrop-filter: blur(4px);
        }

        .flip-colon {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: clamp(10px, 1.8vw, 18px);
          padding: 0 clamp(2px, 0.6vw, 8px);
          margin-bottom: 18px;
        }

        .flip-colon-dot {
          width: clamp(5px, 0.75vw, 8px);
          height: clamp(5px, 0.75vw, 8px);
          border-radius: 9999px;
          background-color: var(--clock-digit);
          opacity: 0.42;
        }

        .flip-colon.is-pulsing .flip-colon-dot {
          animation: colonPulse 2s ease-in-out infinite;
        }

        @keyframes colonPulse {
          0%, 100% { opacity: 0.45; }
          50% { opacity: 0.18; }
        }

        .no-animations .flip-colon.is-pulsing .flip-colon-dot {
          animation: none;
        }

        /* Custom sleek scrollbars */
        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(128, 128, 128, 0.25);
          border-radius: 9999px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(128, 128, 128, 0.4);
        }

        /* Custom range input styling */
        input[type='range'].ff-slider {
          -webkit-appearance: none;
          appearance: none;
          height: 4px;
          border-radius: 999px;
          background: var(--surface-border);
          outline: none;
        }
        input[type='range'].ff-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: var(--primary-accent);
          cursor: pointer;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
        }
      `}</style>

      {/* Ambient Radial Lighting */}
      <div className="ambient-backdrop" />

      {/* ====================================================================
          TOP NAVIGATION BAR
         ==================================================================== */}
      <header className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-8 pt-5 pb-2 flex flex-wrap items-center justify-between gap-3">
        {/* Brand Identity */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center border"
            style={{
              backgroundColor: 'var(--surface-glass)',
              borderColor: 'var(--surface-border)',
            }}
          >
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: 'var(--primary-accent)' }}
            />
          </div>
          <span className="text-[15px] font-semibold tracking-tight">FocusFlow</span>
        </div>

        {/* Center Segmented Mode Switcher */}
        <nav
          aria-label="Productivity Modes"
          className="flex items-center p-1 rounded-full border backdrop-blur-md order-3 sm:order-2 w-full sm:w-auto justify-center"
          style={{
            backgroundColor: 'var(--surface-glass)',
            borderColor: 'var(--surface-border)',
          }}
        >
          {[
            { id: 'clock', label: 'Clock', icon: Clock },
            { id: 'pomodoro', label: 'Pomodoro', icon: Timer },
            { id: 'timer', label: 'Timer', icon: Hourglass },
          ].map((item) => {
            const Icon = item.icon;
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setMode(item.id)}
                className="flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium cursor-pointer flex-1 sm:flex-initial"
                style={{
                  backgroundColor: active ? 'var(--primary-accent)' : 'transparent',
                  color: active ? (settings.isLight ? '#ffffff' : '#090b10') : 'var(--text-muted)',
                  fontWeight: active ? 600 : 500,
                }}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Quick Controls: Font Switcher, Sound, Tasks Toggle, Zen, Settings */}
        <div className="flex items-center gap-1.5 sm:gap-2 order-2 sm:order-3">
          {/* Interactive Font Switcher Pill */}
          <div
            className="hidden md:flex items-center p-0.5 rounded-full border"
            style={{
              backgroundColor: 'var(--surface-glass)',
              borderColor: 'var(--surface-border)',
            }}
            title="Switch Typography"
          >
            {FONT_OPTIONS.map((font) => {
              const isSelected = settings.fontId === font.id;
              return (
                <button
                  key={font.id}
                  onClick={() => setSettings((s) => ({ ...s, fontId: font.id }))}
                  className="px-2.5 py-1 rounded-full text-[11px] font-medium cursor-pointer"
                  style={{
                    fontFamily: font.family,
                    backgroundColor: isSelected ? 'var(--button-bg)' : 'transparent',
                    color: isSelected ? 'var(--text-main)' : 'var(--text-muted)',
                  }}
                >
                  {font.label}
                </button>
              );
            })}
          </div>

          {/* Sound Toggle */}
          <button
            onClick={() => setSettings((s) => ({ ...s, soundEnabled: !s.soundEnabled }))}
            aria-label={settings.soundEnabled ? 'Mute sound notifications' : 'Enable sound notifications'}
            title={settings.soundEnabled ? 'Sound On' : 'Sound Muted'}
            className="p-2 rounded-full border cursor-pointer hover:opacity-85"
            style={{
              backgroundColor: 'var(--surface-glass)',
              borderColor: 'var(--surface-border)',
              color: settings.soundEnabled ? 'var(--text-main)' : 'var(--text-muted)',
            }}
          >
            {settings.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Task Drawer Toggle */}
          <button
            onClick={() => {
              setFocusZenMode(false);
              setTasksOpen((o) => !o);
            }}
            aria-label="Toggle Task Checklist"
            title="Tasks"
            className="flex items-center gap-1.5 px-3 py-2 rounded-full border text-xs font-medium cursor-pointer hover:opacity-85"
            style={{
              backgroundColor: tasksOpen && !focusZenMode ? 'var(--button-bg)' : 'var(--surface-glass)',
              borderColor: 'var(--surface-border)',
              color: 'var(--text-main)',
            }}
          >
            <ListTodo className="w-4 h-4" />
            <span className="hidden sm:inline">Tasks</span>
            <span
              className="text-[10px] px-1.5 py-0.2 rounded-full font-semibold"
              style={{
                backgroundColor: 'var(--highlight)',
                color: 'var(--text-main)',
              }}
            >
              {completedTasksCount}/{tasks.length}
            </span>
          </button>

          {/* Zen Fullscreen Toggle */}
          <button
            onClick={() => setFocusZenMode((z) => !z)}
            aria-label={focusZenMode ? 'Exit Zen Mode' : 'Enter Zen Mode'}
            title={focusZenMode ? 'Show Tasks' : 'Zen Clock Focus'}
            className="hidden sm:flex p-2 rounded-full border cursor-pointer hover:opacity-85"
            style={{
              backgroundColor: focusZenMode ? 'var(--button-bg)' : 'var(--surface-glass)',
              borderColor: 'var(--surface-border)',
              color: 'var(--text-main)',
            }}
          >
            {focusZenMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Customization Studio Button */}
          <button
            onClick={() => setSettingsOpen(true)}
            aria-label="Customize Appearance & Settings"
            title="Customize"
            className="flex items-center gap-1.5 px-3 py-2 rounded-full border text-xs font-medium cursor-pointer hover:opacity-85"
            style={{
              backgroundColor: 'var(--surface-glass)',
              borderColor: 'var(--surface-border)',
              color: 'var(--text-main)',
            }}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Customize</span>
          </button>
        </div>
      </header>

      {/* ====================================================================
          MAIN CENTERPIECE STAGE
         ==================================================================== */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 py-6 flex flex-col items-center justify-center gap-7">
        {/* --- POMODORO PHASE PILLS & SESSION COUNTER (Visible in Pomodoro Mode) --- */}
        {mode === 'pomodoro' && (
          <div className="flex flex-col items-center gap-3">
            <div
              className="flex items-center p-1 rounded-full border"
              style={{
                backgroundColor: 'var(--surface-glass)',
                borderColor: 'var(--surface-border)',
              }}
            >
              {[
                { id: 'focus', label: 'Focus', color: settings.colors.pomoFocus },
                { id: 'shortBreak', label: 'Short Break', color: settings.colors.pomoShort },
                { id: 'longBreak', label: 'Long Break', color: settings.colors.pomoLong },
              ].map((phase) => {
                const isCurrent = pomoPhase === phase.id;
                return (
                  <button
                    key={phase.id}
                    onClick={() => selectPomoPhase(phase.id)}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer flex items-center gap-2"
                    style={{
                      backgroundColor: isCurrent ? 'var(--button-bg)' : 'transparent',
                      color: isCurrent ? 'var(--text-main)' : 'var(--text-muted)',
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor: phase.color,
                        opacity: isCurrent ? 1 : 0.45,
                      }}
                    />
                    {phase.label}
                  </button>
                );
              })}
            </div>

            {/* Completed Focus Session Dots */}
            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
              <span>Completed Sessions:</span>
              <div className="flex items-center gap-1.5">
                {[0, 1, 2, 3].map((slot) => {
                  const filled = slot < completedFocusSessions % 4 || (completedFocusSessions > 0 && completedFocusSessions % 4 === 0);
                  return (
                    <span
                      key={slot}
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor: filled ? settings.colors.pomoFocus : 'var(--surface-border)',
                      }}
                    />
                  );
                })}
              </div>
              <span className="font-semibold tabular-nums" style={{ color: 'var(--text-main)' }}>
                {completedFocusSessions}
              </span>
            </div>
          </div>
        )}

        {/* --- CUSTOM TIMER DURATION CONFIGURATOR (Visible in Timer Mode when paused) --- */}
        {mode === 'timer' && !customRunning && (
          <div
            className="flex flex-wrap items-center justify-center gap-3 px-4 py-2.5 rounded-2xl border backdrop-blur-md"
            style={{
              backgroundColor: 'var(--surface-glass)',
              borderColor: 'var(--surface-border)',
            }}
          >
            <div className="flex items-center gap-1.5 text-xs">
              <label className="flex items-center gap-1">
                <input
                  type="number"
                  min={0}
                  max={99}
                  value={customInput.hours}
                  onChange={(e) =>
                    applyCustomDuration(e.target.value, customInput.minutes, customInput.seconds)
                  }
                  className="w-12 text-center py-1 rounded-lg border font-semibold tabular-nums bg-transparent focus:outline-none"
                  style={{ borderColor: 'var(--surface-border)', color: 'var(--text-main)' }}
                />
                <span style={{ color: 'var(--text-muted)' }}>h</span>
              </label>
              <span style={{ color: 'var(--text-muted)' }}>:</span>
              <label className="flex items-center gap-1">
                <input
                  type="number"
                  min={0}
                  max={59}
                  value={customInput.minutes}
                  onChange={(e) =>
                    applyCustomDuration(customInput.hours, e.target.value, customInput.seconds)
                  }
                  className="w-12 text-center py-1 rounded-lg border font-semibold tabular-nums bg-transparent focus:outline-none"
                  style={{ borderColor: 'var(--surface-border)', color: 'var(--text-main)' }}
                />
                <span style={{ color: 'var(--text-muted)' }}>m</span>
              </label>
              <span style={{ color: 'var(--text-muted)' }}>:</span>
              <label className="flex items-center gap-1">
                <input
                  type="number"
                  min={0}
                  max={59}
                  value={customInput.seconds}
                  onChange={(e) =>
                    applyCustomDuration(customInput.hours, customInput.minutes, e.target.value)
                  }
                  className="w-12 text-center py-1 rounded-lg border font-semibold tabular-nums bg-transparent focus:outline-none"
                  style={{ borderColor: 'var(--surface-border)', color: 'var(--text-main)' }}
                />
                <span style={{ color: 'var(--text-muted)' }}>s</span>
              </label>
            </div>

            <div className="h-4 w-[1px]" style={{ backgroundColor: 'var(--surface-border)' }} />

            {/* Quick Duration Presets */}
            <div className="flex items-center gap-1.5">
              {[
                { label: '5m', h: 0, m: 5, s: 0 },
                { label: '10m', h: 0, m: 10, s: 0 },
                { label: '30m', h: 0, m: 30, s: 0 },
                { label: '1h', h: 1, m: 0, s: 0 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => applyCustomDuration(preset.h, preset.m, preset.s)}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer hover:opacity-80"
                  style={{
                    backgroundColor: 'var(--button-bg)',
                    color: 'var(--text-main)',
                  }}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* --- HERO MECHANICAL SPLIT-FLAP CLOCK --- */}
        <div className="my-2 sm:my-4 flex items-center justify-center">
          <div className="flip-clock-stage flex items-center justify-center gap-1.5 sm:gap-3">
            {displayData.showHours && (
              <>
                <FlipUnitGroup
                  value={displayData.hours}
                  label={mode === 'clock' ? 'Hours' : 'Hrs'}
                  badge={displayData.meridiem}
                  animationsEnabled={settings.animationsEnabled}
                />
                <FlipColonSeparator pulse={displayData.isColonPulsing} />
              </>
            )}

            <FlipUnitGroup
              value={displayData.minutes}
              label={mode === 'clock' ? 'Minutes' : 'Min'}
              badge={!displayData.showHours ? displayData.meridiem : null}
              animationsEnabled={settings.animationsEnabled}
            />

            {displayData.showSeconds && (
              <>
                <FlipColonSeparator pulse={displayData.isColonPulsing} />
                <FlipUnitGroup
                  value={displayData.seconds}
                  label={mode === 'clock' ? 'Seconds' : 'Sec'}
                  animationsEnabled={settings.animationsEnabled}
                />
              </>
            )}
          </div>
        </div>

        {/* --- OPTIONAL DATE SUBTITLE (CLOCK MODE) --- */}
        {displayData.subtitle && (
          <p
            className="text-sm sm:text-base font-medium tracking-wide text-center"
            style={{ color: 'var(--text-muted)' }}
          >
            {displayData.subtitle}
          </p>
        )}

        {/* --- SESSION COMPLETION BANNER --- */}
        {mode === 'pomodoro' && sessionBanner && (
          <div
            className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium border"
            style={{
              backgroundColor: 'var(--surface-glass)',
              borderColor: 'var(--primary-accent)',
              color: 'var(--text-main)',
            }}
          >
            <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--primary-accent)' }} />
            <span>{sessionBanner}</span>
          </div>
        )}

        {mode === 'timer' && customFinishedBanner && (
          <div
            className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium border"
            style={{
              backgroundColor: 'var(--surface-glass)',
              borderColor: 'var(--primary-accent)',
              color: 'var(--text-main)',
            }}
          >
            <CheckCircle2 className="w-3.5 h-3.5" style={{ color: 'var(--primary-accent)' }} />
            <span>Timer complete</span>
          </div>
        )}

        {/* --- SLEEK ANIMATED PROGRESS BAR --- */}
        {displayData.showProgress && (
          <div className="w-full max-w-md flex flex-col gap-1.5 px-2">
            <div className="flex items-center justify-between text-[11px] font-medium">
              <span style={{ color: 'var(--text-muted)' }}>
                {mode === 'clock'
                  ? 'Day Elapsed'
                  : mode === 'pomodoro'
                  ? pomoPhase === 'focus'
                    ? 'Focus Progress'
                    : pomoPhase === 'shortBreak'
                    ? 'Short Break'
                    : 'Long Break'
                  : 'Timer Progress'}
              </span>
              {settings.showProgressPercent && (
                <span className="tabular-nums font-semibold" style={{ color: 'var(--text-main)' }}>
                  {Math.round(displayData.progress)}%
                </span>
              )}
            </div>
            <div
              className="w-full h-1.5 rounded-full overflow-hidden"
              style={{ backgroundColor: 'var(--surface-border)' }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${displayData.progress}%`,
                  backgroundColor: displayData.progressColor,
                  transition: settings.animationsEnabled ? 'width 0.35s linear' : 'none',
                }}
              />
            </div>
          </div>
        )}

        {/* --- TIMER TRANSPORT CONTROLS (POMODORO & CUSTOM TIMER) --- */}
        {(mode === 'pomodoro' || mode === 'timer') && (
          <div className="flex items-center gap-3 mt-1">
            <button
              onClick={mode === 'pomodoro' ? togglePomoStartPause : toggleCustomStartPause}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer shadow-lg hover:brightness-110 active:scale-[0.98]"
              style={{
                backgroundColor: 'var(--primary-accent)',
                color: settings.isLight ? '#ffffff' : '#090b10',
              }}
            >
              {(mode === 'pomodoro' ? pomoRunning : customRunning) ? (
                <>
                  <Pause className="w-4 h-4 fill-current" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>Start</span>
                </>
              )}
            </button>

            <button
              onClick={mode === 'pomodoro' ? resetPomodoro : resetCustomTimer}
              aria-label="Reset timer"
              title="Reset"
              className="p-2.5 rounded-full border cursor-pointer hover:opacity-80"
              style={{
                backgroundColor: 'var(--button-bg)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-main)',
              }}
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {mode === 'pomodoro' && (
              <button
                onClick={skipPomoPhase}
                aria-label="Skip to next session"
                title="Skip Session"
                className="p-2.5 rounded-full border cursor-pointer hover:opacity-80"
                style={{
                  backgroundColor: 'var(--button-bg)',
                  borderColor: 'var(--surface-border)',
                  color: 'var(--text-main)',
                }}
              >
                <SkipForward className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {/* --- MINIMALIST DOCKED TASK CHECKLIST --- */}
        {tasksOpen && !focusZenMode && (
          <section
            aria-label="Task Checklist"
            className="w-full max-w-xl mt-2 rounded-2xl border p-4 sm:p-5 backdrop-blur-md"
            style={{
              backgroundColor: 'var(--task-bg)',
              borderColor: 'var(--surface-border)',
              boxShadow: '0 16px 40px -16px rgba(0, 0, 0, 0.35)',
            }}
          >
            {/* Header & Task Progress */}
            <div className="flex items-center justify-between gap-4 mb-3">
              <div className="flex items-center gap-2.5">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--text-muted)' }}>
                  Focus Tasks
                </h2>
                <span
                  className="text-xs font-semibold tabular-nums px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: 'var(--surface-glass)',
                    color: 'var(--text-main)',
                  }}
                >
                  {completedTasksCount} / {tasks.length}
                </span>
              </div>

              <div className="flex items-center gap-2.5 w-32 sm:w-40">
                <div
                  className="flex-1 h-1.5 rounded-full overflow-hidden"
                  style={{ backgroundColor: 'var(--surface-border)' }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${taskCompletionPct}%`,
                      backgroundColor: 'var(--checkbox-color)',
                      transition: settings.animationsEnabled ? 'width 0.35s ease' : 'none',
                    }}
                  />
                </div>
                <span className="text-[11px] tabular-nums font-medium" style={{ color: 'var(--text-muted)' }}>
                  {taskCompletionPct}%
                </span>
              </div>
            </div>

            {/* Add Task Input */}
            <form onSubmit={handleAddTask} className="flex items-center gap-2 mb-3">
              <input
                type="text"
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                placeholder="Add a task for this session..."
                className="flex-1 text-sm px-3.5 py-2 rounded-xl border bg-transparent focus:outline-none"
                style={{
                  borderColor: 'var(--surface-border)',
                  color: 'var(--task-text)',
                }}
              />
              <button
                type="submit"
                disabled={!newTaskText.trim()}
                aria-label="Add task"
                className="p-2 rounded-xl cursor-pointer disabled:opacity-35 hover:brightness-110"
                style={{
                  backgroundColor: 'var(--primary-accent)',
                  color: settings.isLight ? '#ffffff' : '#090b10',
                }}
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>

            {/* Task Items List */}
            {tasks.length === 0 ? (
              <p className="text-xs text-center py-4" style={{ color: 'var(--text-muted)' }}>
                No tasks queued. Add a clear objective above.
              </p>
            ) : (
              <ul className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                {tasks.map((task, idx) => {
                  const isEditing = editingTaskId === task.id;
                  return (
                    <li
                      key={task.id}
                      draggable={!isEditing}
                      onDragStart={() => handleDragStart(idx)}
                      onDragOver={(e) => handleDragOver(e, idx)}
                      onDragEnd={handleDragEnd}
                      className="group flex items-center gap-2.5 px-2.5 py-2 rounded-xl border border-transparent hover:border-[var(--surface-border)]"
                      style={{
                        backgroundColor:
                          draggedTaskIdx === idx ? 'var(--surface-glass)' : 'transparent',
                      }}
                    >
                      {/* Drag Handle */}
                      <span
                        className="cursor-grab opacity-25 group-hover:opacity-60 hidden sm:inline-flex"
                        title="Drag to reorder"
                      >
                        <GripVertical className="w-3.5 h-3.5" />
                      </span>

                      {/* Animated Custom Checkbox */}
                      <button
                        type="button"
                        onClick={() => toggleTaskComplete(task.id)}
                        aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
                        className="w-[18px] h-[18px] rounded-[6px] flex items-center justify-center border shrink-0 cursor-pointer"
                        style={{
                          backgroundColor: task.completed ? 'var(--checkbox-color)' : 'transparent',
                          borderColor: task.completed
                            ? 'var(--checkbox-color)'
                            : 'var(--surface-border)',
                        }}
                      >
                        {task.completed && (
                          <Check
                            className="w-3 h-3 stroke-[3]"
                            style={{ color: settings.isLight ? '#ffffff' : '#090b10' }}
                          />
                        )}
                      </button>

                      {/* Task Text or Inline Edit Field */}
                      {isEditing ? (
                        <input
                          type="text"
                          autoFocus
                          value={editingTaskText}
                          onChange={(e) => setEditingTaskText(e.target.value)}
                          onBlur={() => saveEditedTask(task.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') saveEditedTask(task.id);
                            if (e.key === 'Escape') setEditingTaskId(null);
                          }}
                          className="flex-1 text-sm bg-transparent border-b focus:outline-none py-0.5"
                          style={{
                            borderColor: 'var(--primary-accent)',
                            color: 'var(--task-text)',
                          }}
                        />
                      ) : (
                        <span
                          onDoubleClick={() => startEditingTask(task)}
                          className={`flex-1 text-sm select-none cursor-pointer ${
                            task.completed ? 'line-through' : ''
                          }`}
                          style={{
                            color: task.completed ? 'var(--completed-task)' : 'var(--task-text)',
                          }}
                        >
                          {task.text}
                        </span>
                      )}

                      {/* Reorder, Edit & Delete Actions */}
                      <div className="flex items-center gap-0.5 opacity-60 sm:opacity-0 group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={() => moveTask(idx, -1)}
                          disabled={idx === 0}
                          aria-label="Move task up"
                          className="p-1 rounded hover:bg-white/5 disabled:opacity-25 cursor-pointer"
                        >
                          <ChevronUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveTask(idx, 1)}
                          disabled={idx === tasks.length - 1}
                          aria-label="Move task down"
                          className="p-1 rounded hover:bg-white/5 disabled:opacity-25 cursor-pointer"
                        >
                          <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => startEditingTask(task)}
                          aria-label="Edit task"
                          className="p-1 rounded hover:bg-white/5 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteTask(task.id)}
                          aria-label="Delete task"
                          className="p-1 rounded hover:bg-red-500/15 text-red-400 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        )}
      </main>

      {/* Subtle Minimal Footer */}
      <footer
        className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between text-[11px]"
        style={{ color: 'var(--text-muted)' }}
      >
        <span>{activeFont.label} Typography</span>
        <span className="hidden sm:inline">
          {mode === 'clock'
            ? settings.use24Hour
              ? '24-Hour Precision'
              : '12-Hour Standard'
            : mode === 'pomodoro'
            ? 'Pomodoro Interval Engine'
            : 'Countdown Timer'}
        </span>
      </footer>

      {/* ====================================================================
          SLIDE-OVER CUSTOMIZATION & SETTINGS STUDIO DRAWER
         ==================================================================== */}
      {settingsOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            onClick={() => setSettingsOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <aside
            aria-label="Customization Studio"
            className="relative z-10 w-full max-w-md h-full overflow-y-auto border-l p-6 flex flex-col gap-6"
            style={{
              backgroundColor: 'var(--page-bg)',
              borderColor: 'var(--surface-border)',
              color: 'var(--text-main)',
            }}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: 'var(--surface-border)' }}>
              <div>
                <h2 className="text-base font-semibold tracking-tight">Appearance & Studio</h2>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Every setting saves automatically to your browser
                </p>
              </div>
              <button
                onClick={() => setSettingsOpen(false)}
                aria-label="Close settings"
                className="p-2 rounded-full border cursor-pointer hover:opacity-80"
                style={{
                  backgroundColor: 'var(--surface-glass)',
                  borderColor: 'var(--surface-border)',
                }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 1. TYPOGRAPHY & FONT SWITCHER */}
            <SettingsSection title="Typography" icon={Type}>
              <div className="grid grid-cols-2 gap-2">
                {FONT_OPTIONS.map((font) => {
                  const selected = settings.fontId === font.id;
                  return (
                    <button
                      key={font.id}
                      onClick={() => setSettings((s) => ({ ...s, fontId: font.id }))}
                      className="flex flex-col items-start p-3 rounded-xl border text-left cursor-pointer"
                      style={{
                        fontFamily: font.family,
                        backgroundColor: selected ? 'var(--button-bg)' : 'var(--surface-glass)',
                        borderColor: selected ? 'var(--primary-accent)' : 'var(--surface-border)',
                      }}
                    >
                      <span className="text-sm font-semibold">{font.label}</span>
                      <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {font.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </SettingsSection>

            {/* 2. CURATED PRESET THEMES */}
            <SettingsSection title="Preset Themes">
              <div className="grid grid-cols-2 gap-2">
                {Object.values(PRESET_THEMES).map((theme) => {
                  const isActive = settings.themeId === theme.id;
                  return (
                    <button
                      key={theme.id}
                      onClick={() => applyPresetTheme(theme.id)}
                      className="flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-medium cursor-pointer"
                      style={{
                        backgroundColor: isActive ? 'var(--button-bg)' : 'var(--surface-glass)',
                        borderColor: isActive ? 'var(--primary-accent)' : 'var(--surface-border)',
                      }}
                    >
                      <span>{theme.name}</span>
                      <span className="flex items-center gap-1">
                        <span
                          className="w-3 h-3 rounded-full border border-white/20"
                          style={{ backgroundColor: theme.colors.pageBg }}
                        />
                        <span
                          className="w-3 h-3 rounded-full border border-white/20"
                          style={{ backgroundColor: theme.colors.clockPanel }}
                        />
                        <span
                          className="w-3 h-3 rounded-full border border-white/20"
                          style={{ backgroundColor: theme.colors.primaryAccent }}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
            </SettingsSection>

            {/* 3. GENERAL CLOCK & DISPLAY PREFERENCES */}
            <SettingsSection title="Clock & Display">
              <ToggleRow
                label="24-Hour Time Format"
                checked={settings.use24Hour}
                onChange={(v) => setSettings((s) => ({ ...s, use24Hour: v }))}
              />
              <ToggleRow
                label="Show Seconds"
                checked={settings.showSeconds}
                onChange={(v) => setSettings((s) => ({ ...s, showSeconds: v }))}
              />
              <ToggleRow
                label="Show Date Below Clock"
                checked={settings.showDate}
                onChange={(v) => setSettings((s) => ({ ...s, showDate: v }))}
              />
              <ToggleRow
                label="Show Day Progress Bar in Clock Mode"
                checked={settings.showClockProgress}
                onChange={(v) => setSettings((s) => ({ ...s, showClockProgress: v }))}
              />
              <ToggleRow
                label="Show Percentage Readout"
                checked={settings.showProgressPercent}
                onChange={(v) => setSettings((s) => ({ ...s, showProgressPercent: v }))}
              />

              <SliderRow
                label="Clock Scale"
                valueDisplay={`${Math.round(settings.clockSize * 100)}%`}
                min={0.65}
                max={1.3}
                step={0.05}
                value={settings.clockSize}
                onChange={(v) => setSettings((s) => ({ ...s, clockSize: v }))}
              />

              <SliderRow
                label="Panel Corner Radius"
                valueDisplay={`${settings.clockRadius}px`}
                min={4}
                max={28}
                step={1}
                value={settings.clockRadius}
                onChange={(v) => setSettings((s) => ({ ...s, clockRadius: v }))}
              />

              <SliderRow
                label="Panel Shadow Depth"
                valueDisplay={`${Math.round(settings.colors.clockShadow * 100)}%`}
                min={0}
                max={0.95}
                step={0.05}
                value={settings.colors.clockShadow}
                onChange={(v) => updateColor('clockShadow', v)}
              />
            </SettingsSection>

            {/* 4. GRANULAR CLOCK COLORS */}
            <SettingsSection title="Clock Colors">
              <ColorRow
                label="Clock Housing Background"
                value={settings.colors.clockBg}
                onChange={(v) => updateColor('clockBg', v)}
              />
              <ColorRow
                label="Flip Panel Surface"
                value={settings.colors.clockPanel}
                onChange={(v) => updateColor('clockPanel', v)}
              />
              <ColorRow
                label="Digit Typography Color"
                value={settings.colors.clockDigit}
                onChange={(v) => updateColor('clockDigit', v)}
              />
              <ColorRow
                label="Center Hinge / Separator"
                value={settings.colors.clockHinge}
                onChange={(v) => updateColor('clockHinge', v)}
              />
              <ColorRow
                label="Housing Border Color"
                value={settings.colors.clockBorder}
                onChange={(v) => updateColor('clockBorder', v)}
              />
            </SettingsSection>

            {/* 5. BACKGROUND & ACCENT COLORS */}
            <SettingsSection title="Background & Accents">
              <ColorRow
                label="Page Background"
                value={settings.colors.pageBg}
                onChange={(v) => updateColor('pageBg', v)}
              />
              <ColorRow
                label="Ambient Glow Accent"
                value={settings.colors.pageAccent}
                onChange={(v) => updateColor('pageAccent', v)}
              />
              <ToggleRow
                label="Subtle Ambient Radial Gradient"
                checked={settings.colors.ambientGradient}
                onChange={(v) => updateColor('ambientGradient', v)}
              />
              <ColorRow
                label="Primary Accent"
                value={settings.colors.primaryAccent}
                onChange={(v) => updateColor('primaryAccent', v)}
              />
              <ColorRow
                label="Secondary Accent"
                value={settings.colors.secondaryAccent}
                onChange={(v) => updateColor('secondaryAccent', v)}
              />
              <ColorRow
                label="Button Surface Color"
                value={settings.colors.buttonBg}
                onChange={(v) => updateColor('buttonBg', v)}
              />
              <ColorRow
                label="Progress Bar Fill"
                value={settings.colors.progressBar}
                onChange={(v) => updateColor('progressBar', v)}
              />
              <ColorRow
                label="Highlight Badge Fill"
                value={settings.colors.highlight}
                onChange={(v) => updateColor('highlight', v)}
              />
            </SettingsSection>

            {/* 6. POMODORO DURATIONS & COLORS */}
            <SettingsSection title="Pomodoro Settings">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { key: 'focus', label: 'Focus (m)' },
                  { key: 'shortBreak', label: 'Short (m)' },
                  { key: 'longBreak', label: 'Long (m)' },
                ].map((item) => (
                  <label
                    key={item.key}
                    className="flex flex-col gap-1 p-2.5 rounded-xl border text-xs"
                    style={{
                      backgroundColor: 'var(--surface-glass)',
                      borderColor: 'var(--surface-border)',
                    }}
                  >
                    <span style={{ color: 'var(--text-muted)' }}>{item.label}</span>
                    <input
                      type="number"
                      min={1}
                      max={180}
                      value={settings.pomoDurations[item.key]}
                      onChange={(e) => {
                        const val = Math.max(1, Math.min(180, Number(e.target.value) || 1));
                        setSettings((s) => ({
                          ...s,
                          pomoDurations: { ...s.pomoDurations, [item.key]: val },
                        }));
                      }}
                      className="w-full font-semibold tabular-nums bg-transparent focus:outline-none text-sm"
                    />
                  </label>
                ))}
              </div>

              <ToggleRow
                label="Auto-Transition Sessions"
                checked={settings.autoStartPomodoro}
                onChange={(v) => setSettings((s) => ({ ...s, autoStartPomodoro: v }))}
              />

              <ColorRow
                label="Focus Session Color"
                value={settings.colors.pomoFocus}
                onChange={(v) => updateColor('pomoFocus', v)}
              />
              <ColorRow
                label="Short Break Color"
                value={settings.colors.pomoShort}
                onChange={(v) => updateColor('pomoShort', v)}
              />
              <ColorRow
                label="Long Break Color"
                value={settings.colors.pomoLong}
                onChange={(v) => updateColor('pomoLong', v)}
              />
              <ColorRow
                label="Pomodoro Progress Color"
                value={settings.colors.pomoProgress}
                onChange={(v) => updateColor('pomoProgress', v)}
              />
            </SettingsSection>

            {/* 7. TASK CHECKLIST COLORS */}
            <SettingsSection title="Task Checklist Colors">
              <ColorRow
                label="Checklist Surface"
                value={settings.colors.taskBg}
                onChange={(v) => updateColor('taskBg', v)}
              />
              <ColorRow
                label="Checkbox Fill Color"
                value={settings.colors.checkboxColor}
                onChange={(v) => updateColor('checkboxColor', v)}
              />
              <ColorRow
                label="Task Text Color"
                value={settings.colors.taskText}
                onChange={(v) => updateColor('taskText', v)}
              />
              <ColorRow
                label="Completed Task Color"
                value={settings.colors.completedTask}
                onChange={(v) => updateColor('completedTask', v)}
              />
            </SettingsSection>

            {/* 8. AUDIO, MOTION & RESET */}
            <SettingsSection title="Audio & Motion">
              <div className="flex items-center justify-between">
                <span className="text-xs">Sound Notifications</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => playHarmonicChime('complete')}
                    className="px-2.5 py-1 rounded-lg border text-[11px] font-medium cursor-pointer hover:opacity-80"
                    style={{
                      backgroundColor: 'var(--surface-glass)',
                      borderColor: 'var(--surface-border)',
                    }}
                  >
                    Test Chime
                  </button>
                  <SwitchPill
                    checked={settings.soundEnabled}
                    onChange={(v) => setSettings((s) => ({ ...s, soundEnabled: v }))}
                  />
                </div>
              </div>

              <ToggleRow
                label="Enable Flip & UI Animations"
                checked={settings.animationsEnabled}
                onChange={(v) => setSettings((s) => ({ ...s, animationsEnabled: v }))}
              />

              <button
                type="button"
                onClick={resetAllSettings}
                className="mt-2 w-full py-2.5 rounded-xl border text-xs font-semibold cursor-pointer hover:bg-red-500/10 text-red-400"
                style={{ borderColor: 'var(--surface-border)' }}
              >
                Reset All Settings to Defaults
              </button>
            </SettingsSection>
          </aside>
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------------
// 5. REUSABLE SETTINGS UI PRIMITIVES
// ----------------------------------------------------------------------------

function SettingsSection({ title, icon: Icon, children }) {
  return (
    <div className="flex flex-col gap-3 pb-5 border-b" style={{ borderColor: 'var(--surface-border)' }}>
      <div className="flex items-center gap-2">
        {Icon && <Icon className="w-3.5 h-3.5" style={{ color: 'var(--primary-accent)' }} />}
        <h3
          className="text-[11px] font-semibold uppercase tracking-[0.16em]"
          style={{ color: 'var(--text-muted)' }}
        >
          {title}
        </h3>
      </div>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  );
}

function SwitchPill({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="w-10 h-5 rounded-full p-0.5 flex items-center cursor-pointer"
      style={{
        backgroundColor: checked ? 'var(--primary-accent)' : 'var(--surface-border)',
      }}
    >
      <span
        className="w-4 h-4 rounded-full bg-white shadow-sm block"
        style={{
          transform: checked ? 'translateX(20px)' : 'translateX(0px)',
          transition: 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
    </button>
  );
}

function ToggleRow({ label, checked, onChange }) {
  return (
    <div className="flex items-center justify-between py-0.5">
      <span className="text-xs">{label}</span>
      <SwitchPill checked={checked} onChange={onChange} />
    </div>
  );
}

function SliderRow({ label, valueDisplay, min, max, step, value, onChange }) {
  return (
    <div className="flex flex-col gap-1.5 py-1">
      <div className="flex items-center justify-between text-xs">
        <span>{label}</span>
        <span className="tabular-nums font-medium" style={{ color: 'var(--text-muted)' }}>
          {valueDisplay}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="ff-slider w-full"
      />
    </div>
  );
}

function ColorRow({ label, value, onChange }) {
  return (
    <label className="flex items-center justify-between py-0.5 cursor-pointer">
      <span className="text-xs">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-[11px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
          {value}
        </span>
        <span
          className="relative w-6 h-6 rounded-lg border overflow-hidden shadow-xs"
          style={{ backgroundColor: value, borderColor: 'var(--surface-border)' }}
        >
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
          />
        </span>
      </div>
    </label>
  );
}
