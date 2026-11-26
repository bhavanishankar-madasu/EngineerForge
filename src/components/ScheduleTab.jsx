import React, { useEffect, useState } from 'react';
import { DAILY_SCHEDULE, CAREER_GUIDE } from '../data/roadmap.js';

const BLOCK_CONFIG = {
  2: [
    { id: 'slot-1', minutes: 25, label: '0:00 – 0:25 (25m)' },
    { id: 'slot-2', minutes: 20, label: '0:25 – 0:45 (20m)' },
    { id: 'slot-3', minutes: 50, label: '0:45 – 1:35 (50m)' },
    { id: 'slot-4', minutes: 15, label: '1:35 – 1:50 (15m)' },
    { id: 'slot-5', minutes: 10, label: '1:50 – 2:00 (10m)' }
  ],
  3: [
    { id: 'slot-1', minutes: 40, label: '0:00 – 0:40 (40m)' },
    { id: 'slot-2', minutes: 30, label: '0:40 – 1:10 (30m)' },
    { id: 'slot-3', minutes: 70, label: '1:10 – 2:20 (70m)' },
    { id: 'slot-4', minutes: 25, label: '2:20 – 2:45 (25m)' },
    { id: 'slot-5', minutes: 15, label: '2:45 – 3:00 (15m)' }
  ]
};

export default function ScheduleTab({
  checkedSlots,
  dailyGoalHours,
  todayMinutes,
  onSetDailyGoal,
  onTimerTickSecond,
  onToggleSlot,
  onResetDaily,
  onCelebrate
}) {
  const blocks = BLOCK_CONFIG[dailyGoalHours] || BLOCK_CONFIG[3];
  const [selectedSlotId, setSelectedSlotId] = useState('slot-1');
  const currentBlock = blocks.find(b => b.id === selectedSlotId) || blocks[0];
  const [secondsLeft, setSecondsLeft] = useState(currentBlock.minutes * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    setRunning(false);
    const blk = (BLOCK_CONFIG[dailyGoalHours] || BLOCK_CONFIG[3]).find(b => b.id === selectedSlotId) || blocks[0];
    setSecondsLeft(blk.minutes * 60);
  }, [dailyGoalHours, selectedSlotId]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      onTimerTickSecond();
      setSecondsLeft(prev => {
        if (prev <= 1) {
          clearInterval(id);
          setRunning(false);
          onCelebrate('Focus block complete! Study time updated automatically.');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, onCelebrate, onTimerTickSecond]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const goalTotalMins = dailyGoalHours * 60;
  const todayPct = Math.min(100, Math.round((todayMinutes / goalTotalMins) * 100));

  return (
    <section className="tab-panel active">
      <div className="two-col-grid">
        <div className="card animate-in">
          <div className="card-header">
            <div>
              <h3>Daily {dailyGoalHours}-Hour Deep Work Blueprint</h3>
              <p className="muted">
                Time is auto-calculated from your live timer &amp; checked blocks ({todayMinutes}m / {goalTotalMins}m today • {todayPct}%).
              </p>
            </div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <div className="filter-pills">
                <button
                  className={`filter-pill ${dailyGoalHours === 2 ? 'active' : ''}`}
                  onClick={() => onSetDailyGoal(2)}
                >
                  2h Mode
                </button>
                <button
                  className={`filter-pill ${dailyGoalHours === 3 ? 'active' : ''}`}
                  onClick={() => onSetDailyGoal(3)}
                >
                  3h Mode
                </button>
              </div>
              <button onClick={onResetDaily} className="btn btn-ghost btn-sm">
                Reset Today
              </button>
            </div>
          </div>

          <div className="mini-progress-bar" style={{ marginBottom: 16 }}>
            <div className="mini-progress-fill" style={{ width: `${todayPct}%` }} />
          </div>

          <div className="focus-timer-box">
            <div>
              <span className="timer-label">Live Auto-Tracking Focus Timer</span>
              <div className="timer-display">{mins}:{secs}</div>
            </div>
            <div className="timer-controls">
              <select
                className="select-sm"
                value={selectedSlotId}
                onChange={e => setSelectedSlotId(e.target.value)}
              >
                {blocks.map((b, i) => (
                  <option key={b.id} value={b.id}>
                    {DAILY_SCHEDULE[i].phase.replace(/^\d+\.\s*/, '')} ({b.minutes}m)
                  </option>
                ))}
              </select>
              <button onClick={() => setRunning(r => !r)} className="btn btn-primary btn-sm">
                {running ? 'Pause' : secondsLeft < currentBlock.minutes * 60 && secondsLeft > 0 ? 'Resume' : 'Start'}
              </button>
              <button
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft(currentBlock.minutes * 60);
                }}
                className="btn btn-outline btn-sm"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="schedule-list">
            {DAILY_SCHEDULE.map((slot, idx) => {
              const isChecked = checkedSlots.includes(slot.id);
              const blockMeta = blocks[idx];
              return (
                <div key={slot.id} className="schedule-item" style={{ borderLeftColor: slot.color }}>
                  <div className="schedule-head">
                    <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontWeight: 700 }}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={e => onToggleSlot(slot.id, e.target.checked)}
                      />
                      <span>{slot.phase}</span>
                    </label>
                    <span className="schedule-time">{blockMeta.label}</span>
                  </div>
                  <p className="muted" style={{ marginBottom: 6 }}>{slot.description}</p>
                  <ul className="req-list">
                    {slot.checklist.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        <div className="stack-col">
          <div className="card animate-in" style={{ '--delay': '0.1s' }}>
            <h3>GitHub &amp; Clean Code Workflow</h3>
            <p className="muted">Practice these habits on every single project from 1.1 to 10.5.</p>
            <ul className="guide-list">
              {CAREER_GUIDE.githubWorkflow.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          </div>

          <div className="card animate-in" style={{ '--delay': '0.15s' }}>
            <h3>README Blueprint</h3>
            <ul className="guide-list">
              {CAREER_GUIDE.readmeTemplate.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          </div>

          <div className="card animate-in" style={{ '--delay': '0.2s' }}>
            <h3>LinkedIn &amp; Portfolio Growth</h3>
            <ul className="guide-list">
              {CAREER_GUIDE.linkedinTips.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
