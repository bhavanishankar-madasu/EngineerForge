import React, { useState } from 'react';
import { LEVELS } from '../data/roadmap.js';

function statusLabel(status) {
  if (status === 'completed') return 'Completed';
  if (status === 'in_progress') return 'In Progress';
  return 'Not Started';
}

export default function RoadmapTab({ state, collapsedLevels, onToggleLevel, onOpenProject }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const q = searchQuery.trim().toLowerCase();

  return (
    <section className="tab-panel active">
      <div className="roadmap-toolbar card">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search 50 projects, technologies (FastAPI, Redis, RAG, MCP)..."
          />
        </div>
        <div className="filter-pills">
          {[
            { id: 'all', label: `All (${LEVELS.reduce((s, l) => s + l.projects.length, 0)})` },
            { id: 'not_started', label: 'Not Started' },
            { id: 'in_progress', label: 'In Progress' },
            { id: 'completed', label: 'Completed' }
          ].map(pill => (
            <button
              key={pill.id}
              className={`filter-pill ${activeFilter === pill.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(pill.id)}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      <div className="levels-container">
        {LEVELS.map((lvl, idx) => {
          const filteredProjects = lvl.projects.filter(p => {
            const ps = state.projects[p.id];
            const matchesStatus = activeFilter === 'all' || ps.status === activeFilter;
            const matchesSearch =
              !q ||
              p.title.toLowerCase().includes(q) ||
              p.techStack.some(t => t.toLowerCase().includes(q)) ||
              p.concepts.some(c => c.toLowerCase().includes(q)) ||
              lvl.title.toLowerCase().includes(q);
            return matchesStatus && matchesSearch;
          });

          if (filteredProjects.length === 0) return null;

          const doneCount = lvl.projects.filter(p => state.projects[p.id].status === 'completed').length;
          const isCollapsed = !!collapsedLevels[lvl.id];

          return (
            <div
              key={lvl.id}
              id={`level-block-${lvl.id}`}
              className={`level-block animate-in ${isCollapsed ? 'collapsed' : ''}`}
              style={{ '--delay': `${idx * 0.04}s` }}
            >
              <div className="level-header" onClick={() => onToggleLevel(lvl.id)}>
                <div className="level-title-row">
                  <div className="level-badge" style={{ background: lvl.accent }}>
                    {lvl.badge}
                  </div>
                  <div>
                    <h3>Level {lvl.id}: {lvl.title}</h3>
                    <p className="muted">{doneCount} of {lvl.projects.length} projects completed • Click to expand/collapse</p>
                  </div>
                </div>
                <div className="tag-list">
                  {lvl.technologies.slice(0, 4).map(t => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>

              <div className="level-meta">
                <div>
                  <h5>Learning Objectives</h5>
                  <ul>
                    {lvl.objectives.map((o, i) => (
                      <li key={i}>{o}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5>System Design &amp; Production Focus</h5>
                  <p><strong>Design:</strong> {lvl.systemDesignFocus}</p>
                  <p style={{ marginTop: 6 }}><strong>Production:</strong> {lvl.productionFocus}</p>
                </div>
              </div>

              <div className="projects-grid">
                {filteredProjects.map(p => {
                  const ps = state.projects[p.id];
                  const taskPct = p.tasks.length
                    ? Math.round((ps.completedTasks.length / p.tasks.length) * 100)
                    : 0;
                  const typeLabel = p.fullNonCodeGuide
                    ? 'Full Non-Code Guide'
                    : p.type === 'guided'
                    ? 'Guided Walkthrough'
                    : 'Independent Build';

                  const showUnderstanding = p.level === 1 || p.number === 1;
                  const starterUnderstanding = showUnderstanding && p.guidance
                    ? p.guidance.problemUnderstanding || p.guidance.thinkingBeforeCoding
                    : p.understandingGuide
                    ? p.understandingGuide.whyItMatters
                    : '';

                  return (
                    <div
                      key={p.id}
                      className={`project-card status-${ps.status}`}
                      onClick={() => onOpenProject(p.id)}
                    >
                      <div>
                        <div className="proj-top">
                          <span className="proj-id">PROJECT {p.id}</span>
                          <span className={`status-pill status-${ps.status}`}>{statusLabel(ps.status)}</span>
                        </div>
                        <div className="proj-title" style={{ margin: '8px 0 6px' }}>{p.title}</div>
                        <p className="proj-summary">
                          <strong>Explanation:</strong> {p.problemStatement}
                        </p>
                        {starterUnderstanding && (
                          <div className="proj-hint">
                            <strong>{showUnderstanding ? 'Starter Understanding:' : 'Why It Matters:'}</strong> {starterUnderstanding}
                          </div>
                        )}
                        <div className="proj-type-row">
                          <span className={`tag ${p.type === 'guided' || p.fullNonCodeGuide ? 'tag-guided' : 'tag-independent'}`}>
                            {typeLabel}
                          </span>
                          <span className="tag">{p.difficulty}</span>
                          {p.techStack.slice(0, 2).map(t => (
                            <span key={t} className="tag">{t}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="mini-progress-bar" style={{ marginBottom: 6 }}>
                          <div className="mini-progress-fill" style={{ width: `${taskPct}%` }} />
                        </div>
                        <div className="proj-footer">
                          <span>{ps.completedTasks.length}/{p.tasks.length} tasks</span>
                          <span>~{p.estimatedHours}h</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
