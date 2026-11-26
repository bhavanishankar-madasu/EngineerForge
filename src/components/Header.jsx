import React from 'react';

export default function Header({
  activeTab,
  setActiveTab,
  streak,
  onLogSession,
  onExport,
  onImport
}) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <div className="brand-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <div>
            <h1 className="brand-title">
              EngineerForge <span className="badge-pill">55 Projects</span>
            </h1>
            <p className="brand-subtitle">Beginner to Production AI &amp; Backend Engineer</p>
          </div>
        </div>

        <nav className="nav-tabs" role="tablist" aria-label="Dashboard sections">
          <button
            className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
            role="tab"
            aria-selected={activeTab === 'overview'}
          >
            Overview
          </button>
          <button
            className={`nav-tab ${activeTab === 'roadmap' ? 'active' : ''}`}
            onClick={() => setActiveTab('roadmap')}
            role="tab"
            aria-selected={activeTab === 'roadmap'}
          >
            10-Level Roadmap
          </button>
          <button
            className={`nav-tab ${activeTab === 'schedule' ? 'active' : ''}`}
            onClick={() => setActiveTab('schedule')}
            role="tab"
            aria-selected={activeTab === 'schedule'}
          >
            3h Daily Routine &amp; Career
          </button>
        </nav>

        <div className="topbar-actions">
          <div className="streak-chip" title="Current consecutive study days">
            <span className="flame">🔥</span>
            <span>{streak}</span>d streak
          </div>
          <button onClick={onLogSession} className="btn btn-primary btn-sm" title="Log today's 3-hour study session">
            + Log 3h Today
          </button>
          <div className="data-menu">
            <button onClick={onExport} className="btn btn-ghost btn-sm" title="Export progress JSON">
              Export
            </button>
            <label className="btn btn-ghost btn-sm import-label" title="Import progress JSON">
              Import
              <input type="file" accept=".json" hidden onChange={onImport} />
            </label>
          </div>
        </div>
      </div>
    </header>
  );
}
