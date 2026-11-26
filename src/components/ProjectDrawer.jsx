import React from 'react';

export default function ProjectDrawer({
  project,
  level,
  projectState,
  onClose,
  onUpdateProject,
  onToggleTask
}) {
  if (!project || !level || !projectState) return null;

  const taskPct = project.tasks.length
    ? Math.round((projectState.completedTasks.length / project.tasks.length) * 100)
    : 0;

  const isValidUrl = url => url && /^https?:\/\//i.test(url);

  const guidanceSteps = project.guidance
    ? [
        { label: '1. Identify & Understand the Problem', val: project.guidance.problemUnderstanding },
        { label: '2. Think Before Coding', val: project.guidance.thinkingBeforeCoding },
        { label: '3. Suggested Folder & Module Layout', val: project.guidance.folderStructure },
        {
          label: '4. Break Problem Into Tasks',
          val: Array.isArray(project.guidance.taskBreakdown)
            ? project.guidance.taskBreakdown.join(' • ')
            : project.guidance.taskBreakdown
        },
        { label: '5. System Architecture (HLD / LLD)', val: project.guidance.architecture },
        { label: '6. Database & API / CLI Design', val: project.guidance.dataAndApiDesign },
        { label: '7. Application Logic & Dry Run', val: project.guidance.logicFlow },
        { label: '8. Logging, Exceptions, Tracing & Metrics', val: project.guidance.observabilityAndResilience },
        { label: '9. Testing & Debugging Edge Cases', val: project.guidance.testingAndDebugging },
        { label: '10. Deployment, GitHub & Career', val: project.guidance.deploymentAndCareer }
      ].filter(s => s.val)
    : [];

  const understandingHints = project.understandingGuide
    ? [
        { label: 'Why This Project Matters', val: project.understandingGuide.whyItMatters },
        { label: 'Core Intuition', val: project.understandingGuide.coreIntuition },
        { label: 'Architecture Hint', val: project.understandingGuide.architectureHint },
        { label: 'Key Pitfall to Watch Out For', val: project.understandingGuide.watchOutFor }
      ].filter(h => h.val)
    : [];

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} />
      <aside className="project-drawer" aria-modal="true" role="dialog" aria-labelledby="drawer-title">
        <div className="drawer-header">
          <div>
            <div className="drawer-badges">
              <span className="badge-level">Level {level.id} • Project {project.id}</span>
              <span className="badge-type">
                {project.fullNonCodeGuide
                  ? 'Full 10-Step Non-Code Guide'
                  : project.type === 'guided'
                  ? 'Guided Walkthrough'
                  : 'Independent Build'}
              </span>
              <span className="badge-diff">
                {project.difficulty} (~{project.estimatedHours}h)
              </span>
            </div>
            <h2 id="drawer-title">{project.title}</h2>
          </div>
          <button onClick={onClose} className="icon-btn" aria-label="Close project drawer">
            ✕
          </button>
        </div>

        <div className="drawer-body">
          <div className="meta-panel">
            <div className="meta-field">
              <label htmlFor="drawer-status">Status</label>
              <select
                id="drawer-status"
                value={projectState.status}
                onChange={e => onUpdateProject(project.id, { status: e.target.value })}
              >
                <option value="not_started">Not Started</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div className="meta-field">
              <label htmlFor="drawer-start-date">Start Date</label>
              <input
                type="date"
                id="drawer-start-date"
                value={projectState.startDate || ''}
                onChange={e => onUpdateProject(project.id, { startDate: e.target.value })}
              />
            </div>
            <div className="meta-field">
              <label htmlFor="drawer-end-date">Completion Date</label>
              <input
                type="date"
                id="drawer-end-date"
                value={projectState.endDate || ''}
                onChange={e => onUpdateProject(project.id, { endDate: e.target.value })}
              />
            </div>
          </div>

          <div className="meta-links">
            <div className="meta-field">
              <label htmlFor="drawer-github">GitHub Repository URL</label>
              <div className="input-with-link">
                <input
                  type="url"
                  id="drawer-github"
                  value={projectState.githubUrl || ''}
                  onChange={e => onUpdateProject(project.id, { githubUrl: e.target.value })}
                  placeholder="https://github.com/username/repo"
                />
                {isValidUrl(projectState.githubUrl) && (
                  <a href={projectState.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-xs">
                    Open ↗
                  </a>
                )}
              </div>
            </div>
            <div className="meta-field">
              <label htmlFor="drawer-deploy">Live Deployment URL</label>
              <div className="input-with-link">
                <input
                  type="url"
                  id="drawer-deploy"
                  value={projectState.deployUrl || ''}
                  onChange={e => onUpdateProject(project.id, { deployUrl: e.target.value })}
                  placeholder="https://your-app.onrender.com"
                />
                {isValidUrl(projectState.deployUrl) && (
                  <a href={projectState.deployUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-xs">
                    Open ↗
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="drawer-section">
            <h4>Tech Stack &amp; Core Concepts</h4>
            <div className="tag-list">
              {project.techStack.map(t => (
                <span key={t} className="tag tag-guided">{t}</span>
              ))}
              {project.concepts.map(c => (
                <span key={c} className="tag">{c}</span>
              ))}
            </div>
          </div>

          <div className="drawer-section problem-box">
            <h4>Problem Statement</h4>
            <p>{project.problemStatement}</p>
            <h5>Build Requirements</h5>
            <ul className="req-list">
              {project.requirements.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>

          {guidanceSteps.length > 0 && (
            <div className="drawer-section guidance-box">
              <div className="guidance-header">
                <h4>🧭 Step-by-Step Engineering Guidance (No Code — Pure Thinking)</h4>
                <span className="guidance-pill">Architecture &amp; Design</span>
              </div>
              <div className="guidance-grid">
                {guidanceSteps.map((s, i) => (
                  <div key={i} className="guidance-step">
                    <strong>{s.label}</strong>
                    <p>{s.val}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {understandingHints.length > 0 && (
            <>
              <div className="drawer-section guidance-box">
                <div className="guidance-header">
                  <h4>💡 Understanding Guidance &amp; Architecture Hints</h4>
                  <span className="guidance-pill">Concept &amp; Intuition</span>
                </div>
                <div className="guidance-grid">
                  {understandingHints.map((h, i) => (
                    <div key={i} className="guidance-step">
                      <strong>{h.label}</strong>
                      <p>{h.val}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="independent-box">
                <strong>🛠 Independent Build Challenge:</strong> Apply the 10-step engineering method yourself—identify the problem, sketch the architecture &amp; schema, break it into tasks, build, test edge cases, and deploy. Ask your mentor only when you get stuck!
              </div>
            </>
          )}

          <div className="drawer-section">
            <div className="checklist-header">
              <h4>Implementation Checklist</h4>
              <span className="muted">
                {projectState.completedTasks.length} / {project.tasks.length} tasks ({taskPct}%)
              </span>
            </div>
            <div className="mini-progress-bar">
              <div className="mini-progress-fill" style={{ width: `${taskPct}%` }} />
            </div>
            <div className="checklist">
              {project.tasks.map((taskText, idx) => {
                const checked = projectState.completedTasks.includes(idx);
                return (
                  <label key={idx} className={`check-item ${checked ? 'checked' : ''}`}>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={e => onToggleTask(project.id, idx, e.target.checked)}
                    />
                    <span>{taskText}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="drawer-section">
            <h4>Notes, Architecture Decisions &amp; Concepts Learned</h4>
            <textarea
              rows="5"
              value={projectState.notes || ''}
              onChange={e => onUpdateProject(project.id, { notes: e.target.value })}
              placeholder="Write down trade-offs you made, bugs you solved, or key takeaways for interviews..."
            />
            <div className="notes-status">Auto-saved locally</div>
          </div>
        </div>
      </aside>
    </>
  );
}
