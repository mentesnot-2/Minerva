const projects = [
  { name: "Atlas evidence review", stage: "Synthesis", progress: 72, accent: "#ff785a" },
  { name: "Northstar pricing study", stage: "Fieldwork", progress: 48, accent: "#75b8ff" },
  { name: "Orchid service blueprint", stage: "Decision", progress: 86, accent: "#c6a8ff" },
];

const signals = [
  ["12", "open research threads"],
  ["38", "sources reviewed this week"],
  ["7", "decisions awaiting owners"],
];

export default function Home() {
  return (
    <main className="app-shell">
      <aside className="sidebar" aria-label="Primary navigation">
        <a className="brand" href="/" aria-label="Minerva home">
          <span className="brand-mark">M</span>
          <span>Minerva</span>
        </a>
        <nav className="nav-list">
          <a className="nav-item active" href="/">Overview</a>
          <a className="nav-item" href="/projects">Projects</a>
          <a className="nav-item" href="/evidence">Evidence</a>
          <a className="nav-item" href="/decisions">Decisions</a>
          <a className="nav-item" href="/planning">Planning</a>
          <a className="nav-item" href="/analytics">Analytics</a>
        </nav>
        <div className="sidebar-footer">
          <span className="avatar">AK</span>
          <span><strong>Amara Kebede</strong><small>Research lead</small></span>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <p>Tuesday, August 18</p>
          <div className="topbar-actions">
            <button className="search-button" type="button">Search workspace <kbd>⌘ K</kbd></button>
            <button className="icon-button" type="button" aria-label="View notifications">3</button>
          </div>
        </header>

        <div className="content">
          <section className="hero">
            <div>
              <p className="eyebrow">Research operations</p>
              <h1>Turn evidence into<br /><em>clear decisions.</em></h1>
              <p className="hero-copy">A calm workspace for complex work—collect signals, challenge assumptions, and keep every decision connected to the evidence behind it.</p>
            </div>
            <button className="primary-button" type="button">Start a project <span>↗</span></button>
          </section>

          <section className="signal-grid" aria-label="Workspace summary">
            {signals.map(([value, label]) => (
              <article className="signal-card" key={label}>
                <strong>{value}</strong><span>{label}</span>
              </article>
            ))}
          </section>

          <section className="section-block">
            <div className="section-heading">
              <div><p className="eyebrow">In motion</p><h2>Active projects</h2></div>
              <a href="/projects">View all projects →</a>
            </div>
            <div className="project-list">
              {projects.map((project, index) => (
                <article className="project-row" key={project.name}>
                  <span className="project-index">0{index + 1}</span>
                  <div className="project-main">
                    <div className="project-title"><h3>{project.name}</h3><span>{project.stage}</span></div>
                    <div className="progress-track"><span style={{ width: `${project.progress}%`, background: project.accent }} /></div>
                  </div>
                  <strong className="progress-value">{project.progress}%</strong>
                  <a href="/projects" aria-label={`Open ${project.name}`}>↗</a>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
