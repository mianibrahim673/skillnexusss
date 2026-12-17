export default function Topbar({ name }) {
  return (
    <header className="topbar">
      <div>
        <h1>Welcome back, {name}</h1>
        <p className="muted">Here is your freelance workspace for today.</p>
      </div>
      <div className="topbar-actions">
        <input className="search" type="search" placeholder="Search jobs, courses, people" />
        <button className="btn-ai" type="button">AI</button>
        <button className="icon-btn" type="button" aria-label="Notifications">
          <span className="icon-dot" />
          <span className="notif" />
        </button>
        <span className="avatar">AK</span>
      </div>
    </header>
  );
}
