import React, { useEffect, useState } from 'react';
import { DAILY_SCHEDULE, CAREER_GUIDE } from '../data/roadmap.js';

export default function ScheduleTab({ checkedSlots, onToggleSlot, onResetDaily, onCelebrate }) {
  const [presetMinutes, setPresetMinutes] = useState(40);
  const [secondsLeft, setSecondsLeft] = useState(40 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          clearInterval(id);
          setRunning(false);
          onCelebrate('Focus block complete! Great job.');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, onCelebrate]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <section className="tab-panel active">
      <div className="two-col-grid">
        <div className="card animate-in">
          <div className="card-header">
            <div>
              <h3>Daily 3-Hour Deep Work Blueprint</h3>
              <p className="muted">Follow this rhythm daily. Check off today's blocks to stay focused.</p>
            </div>
            <button onClick={onResetDaily} className="btn btn-ghost btn-sm">
              Reset Today
            </button>
          </div>

          <div className="focus-timer-box">
            <div>
              <span className="timer-label">Session Focus Timer</span>
              <div className="timer-display">{mins}:{secs}</div>
            </div>
            <div className="timer-controls">
              <select
                className="select-sm"
                value={presetMinutes}
                onChange={e => {
                  const val = Number(e.target.value);
                  setRunning(false);
                  setPresetMinutes(val);
                  setSecondsLeft(val * 60);
                }}
              >
                <option value={40}>Concept (40m)</option>
                <option value={30}>Design (30m)</option>
                <option value={70}>Build (70m)</option>
                <option value={25}>Test (25m)</option>
                <option value={15}>Review (15m)</option>
              </select>
              <button onClick={() => setRunning(r => !r)} className="btn btn-primary btn-sm">
                {running ? 'Pause' : secondsLeft < presetMinutes * 60 && secondsLeft > 0 ? 'Resume' : 'Start'}
              </button>
              <button
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft(presetMinutes * 60);
                }}
                className="btn btn-outline btn-sm"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="schedule-list">
            {DAILY_SCHEDULE.map(slot => {
              const isChecked = checkedSlots.includes(slot.id);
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
                    <span className="schedule-time">{slot.time}</span>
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
