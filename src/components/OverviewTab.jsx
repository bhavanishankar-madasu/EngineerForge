import React, { useState } from 'react';
import { LEVELS } from '../data/roadmap.js';

export default function OverviewTab({ state, totalHours, onOpenProject, onJumpToLevel, onBrowseRoadmap }) {
  const [tooltip, setTooltip] = useState(null);

  const allProjects = LEVELS.flatMap(l => l.projects);
  let completedCount = 0;
  let inProgressCount = 0;
  let totalTasks = 0;
  let doneTasks = 0;

  allProjects.forEach(p => {
    const ps = state.projects[p.id];
    if (ps.status === 'completed') completedCount++;
    else if (ps.status === 'in_progress') inProgressCount++;
    totalTasks += p.tasks.length;
    doneTasks += ps.completedTasks.length;
  });

  const overallPct = Math.round((completedCount / allProjects.length) * 100);
  const circumference = 2 * Math.PI * 62;
  const dashOffset = circumference - (overallPct / 100) * circumference;

  const nextProj =
    allProjects.find(p => state.projects[p.id].status === 'in_progress') ||
    allProjects.find(p => state.projects[p.id].status === 'not_started') ||
    allProjects[allProjects.length - 1];

  // 14-Day Momentum Data
  const today = new Date();
  const days14 = [];
  let total14 = 0;
  for (let i = 13; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const val = state.activity[key] || 0;
    total14 += val;
    days14.push({
      key,
      label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      val
    });
  }

  const w = 520;
  const h = 185;
  const padL = 32;
  const padR = 14;
  const padT = 16;
  const padB = 28;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const maxVal = Math.max(5, ...days14.map(d => d.val));

  const coords = days14.map((d, idx) => ({
    ...d,
    x: padL + (idx / (days14.length - 1)) * plotW,
    y: padT + plotH - (d.val / maxVal) * plotH
  }));

  const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

  // Level Bar Chart Data
  const barW = 520;
  const barH = 185;
  const bPadL = 34;
  const bPadR = 10;
  const bPadT = 16;
  const bPadB = 28;
  const bPlotW = barW - bPadL - bPadR;
  const bPlotH = barH - bPadT - bPadB;
  const slotW = bPlotW / LEVELS.length;
  const rectW = slotW * 0.58;

  // 52-Week Heatmap Data
  const totalDays = 364;
  const start = new Date(today);
  start.setDate(today.getDate() - totalDays + 1);
  const heatmapCells = [];
  const monthLabels = [];
  let activeDays = 0;
  let lastMonth = -1;

  for (let i = 0; i < totalDays; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const key = d.toISOString().slice(0, 10);
    const count = state.activity[key] || 0;
    if (count > 0) activeDays++;

    if (i % 7 === 0) {
      const m = d.getMonth();
      monthLabels.push(m !== lastMonth ? d.toLocaleDateString('en-US', { month: 'short' }) : '');
      lastMonth = m;
    }

    let lvl = 0;
    if (count >= 6) lvl = 4;
    else if (count >= 4) lvl = 3;
    else if (count >= 2) lvl = 2;
    else if (count >= 1) lvl = 1;

    heatmapCells.push({ key, count, lvl });
  }

  return (
    <section className="tab-panel active">
      {/* Hero Focus Banner */}
      <div className="hero-card animate-in">
        <div className="hero-left">
          <span className="hero-eyebrow">ACTIVE MISSION • LEVEL {nextProj.level}</span>
          <h2>Ready to build your next production-minded system?</h2>
          <p>Pick up where you left off. Every task checked off updates your progress ring and lights up today's activity heatmap.</p>
          <div className="hero-cta-row">
            <button onClick={() => onOpenProject(nextProj.id)} className="btn btn-primary">
              Continue: {nextProj.id} {nextProj.title} →
            </button>
            <button onClick={onBrowseRoadmap} className="btn btn-outline">
              Browse All 50 Projects
            </button>
          </div>
        </div>
        <div className="hero-right">
          <div className="progress-ring-wrap">
            <svg className="progress-ring" width="148" height="148" viewBox="0 0 148 148">
              <defs>
                <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4F46E5" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
              </defs>
              <circle className="ring-bg" cx="74" cy="74" r="62" />
              <circle
                className="ring-fill"
                cx="74"
                cy="74"
                r="62"
                style={{ strokeDashoffset: dashOffset }}
              />
            </svg>
            <div className="ring-center">
              <span className="ring-pct">{overallPct}%</span>
              <span className="ring-label">Overall</span>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Stats Row */}
      <div className="stats-grid">
        <div className="stat-card animate-in" style={{ '--delay': '0.05s' }}>
          <div className="stat-icon stat-indigo">✓</div>
          <div>
            <div className="stat-value">{completedCount} / {allProjects.length}</div>
            <div className="stat-label">Projects Completed</div>
          </div>
        </div>
        <div className="stat-card animate-in" style={{ '--delay': '0.1s' }}>
          <div className="stat-icon stat-amber">⚡</div>
          <div>
            <div className="stat-value">{inProgressCount}</div>
            <div className="stat-label">In Progress</div>
          </div>
        </div>
        <div className="stat-card animate-in" style={{ '--delay': '0.15s' }}>
          <div className="stat-icon stat-emerald">☑</div>
          <div>
            <div className="stat-value">{doneTasks} / {totalTasks}</div>
            <div className="stat-label">Tasks Checked</div>
          </div>
        </div>
        <div className="stat-card animate-in" style={{ '--delay': '0.2s' }}>
          <div className="stat-icon stat-sky">⏱</div>
          <div>
            <div className="stat-value">{totalHours} hrs</div>
            <div className="stat-label">Auto-Tracked Study Time</div>
          </div>
        </div>
      </div>

      {/* Visual Progress Graphs Row */}
      <div className="graphs-grid">
        <div className="card graph-card animate-in" style={{ '--delay': '0.22s' }}>
          <div className="card-header">
            <div>
              <h3>14-Day Learning Momentum</h3>
              <p className="muted">Daily activity score (checked tasks + 3h sessions) over the past 2 weeks.</p>
            </div>
            <span className="badge-pill">{total14} pts / 14d</span>
          </div>
          <div className="chart-container">
            <svg viewBox={`0 0 ${w} ${h}`} className="chart-svg">
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {[0, 0.5, 1].map(frac => {
                const y = padT + plotH * (1 - frac);
                return (
                  <g key={frac}>
                    <line x1={padL} y1={y} x2={w - padR} y2={y} className="chart-grid-line" />
                    <text x={padL - 8} y={y + 4} textAnchor="end" className="chart-axis-text">
                      {Math.round(maxVal * frac)}
                    </text>
                  </g>
                );
              })}
              <path d={areaPath} fill="url(#areaGrad)" />
              <path d={linePath} className="chart-line-path" />
              {coords
                .filter((_, i) => i % 3 === 0 || i === coords.length - 1)
                .map(c => (
                  <text key={c.key} x={c.x} y={h - 6} textAnchor="middle" className="chart-axis-text">
                    {c.label}
                  </text>
                ))}
              {coords.map(c => (
                <circle
                  key={c.key}
                  cx={c.x}
                  cy={c.y}
                  r="4.2"
                  className="chart-dot"
                  onMouseEnter={e =>
                    setTooltip({ x: e.clientX, y: e.clientY, text: `${c.key}: ${c.val} activity pts` })
                  }
                  onMouseLeave={() => setTooltip(null)}
                />
              ))}
            </svg>
          </div>
        </div>

        <div className="card graph-card animate-in" style={{ '--delay': '0.25s' }}>
          <div className="card-header">
            <div>
              <h3>Level-by-Level Completion Graph</h3>
              <p className="muted">Task completion % across Levels 1–10. Click a bar to open that level.</p>
            </div>
          </div>
          <div className="chart-container">
            <svg viewBox={`0 0 ${barW} ${barH}`} className="chart-svg">
              {[0, 50, 100].map(pct => {
                const y = bPadT + bPlotH * (1 - pct / 100);
                return (
                  <g key={pct}>
                    <line x1={bPadL} y1={y} x2={barW - bPadR} y2={y} className="chart-grid-line" />
                    <text x={bPadL - 6} y={y + 4} textAnchor="end" className="chart-axis-text">
                      {pct}%
                    </text>
                  </g>
                );
              })}
              {LEVELS.map((lvl, idx) => {
                const totalT = lvl.projects.reduce((s, p) => s + p.tasks.length, 0);
                const doneT = lvl.projects.reduce((s, p) => s + state.projects[p.id].completedTasks.length, 0);
                const doneP = lvl.projects.filter(p => state.projects[p.id].status === 'completed').length;
                const pct = totalT ? Math.round((doneT / totalT) * 100) : 0;
                const visualH = Math.max(4, (pct / 100) * bPlotH);
                const x = bPadL + idx * slotW + (slotW - rectW) / 2;
                const y = bPadT + bPlotH - visualH;
                return (
                  <g key={lvl.id}>
                    <rect
                      x={x}
                      y={y}
                      width={rectW}
                      height={visualH}
                      rx="5"
                      fill={lvl.accent}
                      opacity={pct === 0 ? 0.25 : 0.92}
                      className="chart-bar-rect"
                      onMouseEnter={e =>
                        setTooltip({
                          x: e.clientX,
                          y: e.clientY,
                          text: `L${lvl.id} ${lvl.shortTitle}: ${pct}% tasks (${doneP}/5 projects)`
                        })
                      }
                      onMouseLeave={() => setTooltip(null)}
                      onClick={() => onJumpToLevel(lvl.id)}
                    />
                    <text x={x + rectW / 2} y={barH - 6} textAnchor="middle" className="chart-axis-text">
                      {lvl.badge}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* GitHub-Style Activity Heatmap */}
      <div className="card heatmap-card animate-in" style={{ '--delay': '0.28s' }}>
        <div className="card-header">
          <div>
            <h3>
              Daily Learning Activity Heatmap{' '}
              <span className="badge-pill">{activeDays} active days</span>
            </h3>
            <p className="muted">Every checked task or logged 3h study session lights up a day — build an unbroken chain.</p>
          </div>
          <div className="heatmap-legend">
            <span>Less</span>
            <span className="hm-cell lvl-0"></span>
            <span className="hm-cell lvl-1"></span>
            <span className="hm-cell lvl-2"></span>
            <span className="hm-cell lvl-3"></span>
            <span className="hm-cell lvl-4"></span>
            <span>More</span>
          </div>
        </div>
        <div className="heatmap-scroll">
          <div className="heatmap-wrap">
            <div className="heatmap-months">
              {monthLabels.map((m, i) => (
                <span key={i}>{m}</span>
              ))}
            </div>
            <div className="heatmap-body">
              <div className="heatmap-days">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>
              <div className="heatmap-grid" aria-label="Daily learning activity heatmap">
                {heatmapCells.map(cell => (
                  <span
                    key={cell.key}
                    className={`hm-cell lvl-${cell.lvl}`}
                    onMouseEnter={e =>
                      setTooltip({
                        x: e.clientX,
                        y: e.clientY,
                        text: `${cell.key}: ${cell.count} ${cell.count === 1 ? 'activity' : 'activities'}`
                      })
                    }
                    onMouseLeave={() => setTooltip(null)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Level-Wise Mastery Progress */}
      <div className="card animate-in" style={{ '--delay': '0.3s' }}>
        <div className="card-header">
          <div>
            <h3>Level-Wise Mastery Progress</h3>
            <p className="muted">Click any level to jump straight into its 5 projects.</p>
          </div>
        </div>
        <div className="level-progress-list">
          {LEVELS.map(lvl => {
            const done = lvl.projects.filter(p => state.projects[p.id].status === 'completed').length;
            const pct = Math.round((done / lvl.projects.length) * 100);
            return (
              <div key={lvl.id} className="level-prog-item" onClick={() => onJumpToLevel(lvl.id)}>
                <div className="level-prog-top">
                  <span>
                    <strong style={{ color: lvl.accent }}>{lvl.badge}</strong> {lvl.shortTitle}
                  </span>
                  <span>{done}/{lvl.projects.length} ({pct}%)</span>
                </div>
                <div className="mini-progress-bar">
                  <div className="mini-progress-fill" style={{ width: `${pct}%`, background: lvl.accent }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {tooltip && (
        <div className="heatmap-tooltip" style={{ left: tooltip.x + 12, top: tooltip.y - 28 }}>
          {tooltip.text}
        </div>
      )}
    </section>
  );
}
