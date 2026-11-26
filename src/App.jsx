import React, { useCallback, useEffect, useRef, useState } from 'react';
import { LEVELS } from './data/roadmap.js';
import Header from './components/Header.jsx';
import OverviewTab from './components/OverviewTab.jsx';
import RoadmapTab from './components/RoadmapTab.jsx';
import ScheduleTab from './components/ScheduleTab.jsx';
import ProjectDrawer from './components/ProjectDrawer.jsx';
import { launchConfetti } from './utils/confetti.js';

const STORAGE_KEY = 'engineerforge_state_v1';

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function defaultState() {
  const projects = {};
  LEVELS.forEach(lvl => {
    lvl.projects.forEach(p => {
      projects[p.id] = {
        status: 'not_started',
        startDate: '',
        endDate: '',
        githubUrl: '',
        deployUrl: '',
        notes: '',
        completedTasks: []
      };
    });
  });
  return {
    projects,
    activity: {},
    dailyGoalHours: 3,
    timerSecondsByDate: {},
    dailyChecklist: { date: todayISO(), checked: [] }
  };
}

const SLOT_MINUTES = {
  2: { 'slot-1': 25, 'slot-2': 20, 'slot-3': 50, 'slot-4': 15, 'slot-5': 10 },
  3: { 'slot-1': 40, 'slot-2': 30, 'slot-3': 70, 'slot-4': 25, 'slot-5': 15 }
};

export function computeTodayMinutes(state) {
  const goal = state.dailyGoalHours === 2 ? 2 : 3;
  const map = SLOT_MINUTES[goal];
  const checkedMins = (state.dailyChecklist?.checked || []).reduce((s, id) => s + (map[id] || 0), 0);
  const timerMins = Math.floor((state.timerSecondsByDate?.[todayISO()] || 0) / 60);
  return Math.max(checkedMins, timerMins);
}

export function computeTotalHours(state) {
  const taskHours = LEVELS.flatMap(l => l.projects).reduce((sum, p) => {
    const ps = state.projects[p.id];
    if (!ps || !p.tasks.length) return sum;
    return sum + p.estimatedHours * (ps.completedTasks.length / p.tasks.length);
  }, 0);

  const timerHours =
    Object.values(state.timerSecondsByDate || {}).reduce((s, sec) => s + sec, 0) / 3600;

  const goal = state.dailyGoalHours === 2 ? 2 : 3;
  const map = SLOT_MINUTES[goal];
  const todayBlockHours =
    (state.dailyChecklist?.checked || []).reduce((s, id) => s + (map[id] || 0), 0) / 60;

  return Number((taskHours + Math.max(timerHours, todayBlockHours)).toFixed(1));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const base = defaultState();
    return {
      ...base,
      ...parsed,
      projects: { ...base.projects, ...(parsed.projects || {}) },
      activity: parsed.activity || {},
      dailyChecklist:
        parsed.dailyChecklist && parsed.dailyChecklist.date === todayISO()
          ? parsed.dailyChecklist
          : { date: todayISO(), checked: [] }
    };
  } catch {
    return defaultState();
  }
}

function computeStreak(activity) {
  let streak = 0;
  const d = new Date();
  const todayKey = d.toISOString().slice(0, 10);
  if (!activity[todayKey]) d.setDate(d.getDate() - 1);
  while (true) {
    const key = d.toISOString().slice(0, 10);
    if (activity[key] && activity[key] > 0) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export default function App() {
  const [state, setState] = useState(loadState);
  const [activeTab, setActiveTab] = useState('overview');
  const [drawerProjectId, setDrawerProjectId] = useState(null);
  const [collapsedLevels, setCollapsedLevels] = useState({});
  const [toast, setToast] = useState('');
  const confettiRef = useRef(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const showToast = useCallback(msg => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2600);
  }, []);

  const celebrate = useCallback(
    msg => {
      launchConfetti(confettiRef.current);
      if (msg) showToast(msg);
    },
    [showToast]
  );

  const handleSetDailyGoal = hours => {
    setState(prev => ({ ...prev, dailyGoalHours: hours }));
  };

  const handleTimerTickSecond = useCallback(() => {
    const key = todayISO();
    setState(prev => {
      const prevSec = prev.timerSecondsByDate?.[key] || 0;
      const nextSec = prevSec + 1;
      const shouldBumpActivity = nextSec % 900 === 0; // +1 activity every 15m focused
      return {
        ...prev,
        timerSecondsByDate: { ...(prev.timerSecondsByDate || {}), [key]: nextSec },
        activity: shouldBumpActivity
          ? { ...prev.activity, [key]: (prev.activity[key] || 0) + 1 }
          : prev.activity
      };
    });
  }, []);

  const handleUpdateProject = (projectId, patch) => {
    const key = todayISO();
    let triggerCelebrate = false;
    setState(prev => {
      const current = prev.projects[projectId];
      const next = { ...current, ...patch };
      let nextActivity = prev.activity;

      if (patch.status === 'in_progress' && !next.startDate) {
        next.startDate = key;
      }
      if (patch.status === 'completed' && current.status !== 'completed') {
        if (!next.startDate) next.startDate = key;
        if (!next.endDate) next.endDate = key;
        nextActivity = { ...prev.activity, [key]: (prev.activity[key] || 0) + 2 };
        triggerCelebrate = true;
      }

      return {
        ...prev,
        projects: { ...prev.projects, [projectId]: next },
        activity: nextActivity
      };
    });
    if (triggerCelebrate) {
      celebrate(`Project ${projectId} Completed! Great engineering work!`);
    }
  };

  const handleToggleTask = (projectId, taskIdx, checked) => {
    const key = todayISO();
    let allDone = false;

    setState(prev => {
      const current = prev.projects[projectId];
      const completedTasks = checked
        ? Array.from(new Set([...current.completedTasks, taskIdx]))
        : current.completedTasks.filter(i => i !== taskIdx);

      const nextStatus = checked && current.status === 'not_started' ? 'in_progress' : current.status;
      const nextStart = checked && !current.startDate ? key : current.startDate;

      const projDef = LEVELS.flatMap(l => l.projects).find(p => p.id === projectId);
      if (checked && projDef && completedTasks.length === projDef.tasks.length) {
        allDone = true;
      }

      return {
        ...prev,
        projects: {
          ...prev.projects,
          [projectId]: {
            ...current,
            completedTasks,
            status: nextStatus,
            startDate: nextStart
          }
        },
        activity: checked
          ? { ...prev.activity, [key]: (prev.activity[key] || 0) + 1 }
          : prev.activity
      };
    });

    if (allDone) {
      celebrate(`All tasks done for ${projectId}! Ready to mark Completed.`);
    }
  };

  const handleToggleSlot = (slotId, checked) => {
    const key = todayISO();
    setState(prev => {
      const prevChecked = prev.dailyChecklist.checked;
      const nextChecked = checked
        ? Array.from(new Set([...prevChecked, slotId]))
        : prevChecked.filter(id => id !== slotId);
      return {
        ...prev,
        dailyChecklist: { date: key, checked: nextChecked },
        activity: checked
          ? { ...prev.activity, [key]: (prev.activity[key] || 0) + 1 }
          : prev.activity
      };
    });
  };

  const handleResetDaily = () => {
    setState(prev => ({
      ...prev,
      dailyChecklist: { date: todayISO(), checked: [] }
    }));
    showToast('Daily checklist reset.');
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `engineerforge-progress-${todayISO()}.json`;
    a.click();
    showToast('Progress exported as JSON.');
  };

  const handleImport = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        setState({ ...defaultState(), ...imported });
        showToast('Progress imported successfully!');
      } catch {
        showToast('Invalid JSON file.');
      }
    };
    reader.readAsText(file);
  };

  const handleJumpToLevel = levelId => {
    setActiveTab('roadmap');
    setCollapsedLevels(prev => ({ ...prev, [levelId]: false }));
    setTimeout(() => {
      const el = document.getElementById(`level-block-${levelId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  let activeProject = null;
  let activeLevel = null;
  if (drawerProjectId) {
    for (const lvl of LEVELS) {
      const found = lvl.projects.find(p => p.id === drawerProjectId);
      if (found) {
        activeProject = found;
        activeLevel = lvl;
        break;
      }
    }
  }

  return (
    <>
      <div className="bg-ambient" aria-hidden="true">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      <canvas id="confetti-canvas" ref={confettiRef} aria-hidden="true" />

      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        streak={computeStreak(state.activity)}
        todayMinutes={computeTodayMinutes(state)}
        dailyGoalHours={state.dailyGoalHours === 2 ? 2 : 3}
        onExport={handleExport}
        onImport={handleImport}
      />

      <main className="container">
        {activeTab === 'overview' && (
          <OverviewTab
            state={state}
            totalHours={computeTotalHours(state)}
            onOpenProject={setDrawerProjectId}
            onJumpToLevel={handleJumpToLevel}
            onBrowseRoadmap={() => setActiveTab('roadmap')}
          />
        )}

        {activeTab === 'roadmap' && (
          <RoadmapTab
            state={state}
            collapsedLevels={collapsedLevels}
            onToggleLevel={id => setCollapsedLevels(prev => ({ ...prev, [id]: !prev[id] }))}
            onOpenProject={setDrawerProjectId}
          />
        )}

        {activeTab === 'schedule' && (
          <ScheduleTab
            checkedSlots={state.dailyChecklist.checked}
            dailyGoalHours={state.dailyGoalHours === 2 ? 2 : 3}
            todayMinutes={computeTodayMinutes(state)}
            onSetDailyGoal={handleSetDailyGoal}
            onTimerTickSecond={handleTimerTickSecond}
            onToggleSlot={handleToggleSlot}
            onResetDaily={handleResetDaily}
            onCelebrate={celebrate}
          />
        )}
      </main>

      <ProjectDrawer
        project={activeProject}
        level={activeLevel}
        projectState={activeProject ? state.projects[activeProject.id] : null}
        onClose={() => setDrawerProjectId(null)}
        onUpdateProject={handleUpdateProject}
        onToggleTask={handleToggleTask}
      />

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
