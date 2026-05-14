import "./App.css";

const stats = [
  { label: "Active members", value: "128" },
  { label: "Classes today", value: "12" },
  { label: "Open plans", value: "4" },
];

function App() {
  return (
    <main className="app-shell">
      <section className="dashboard" aria-labelledby="page-title">
        <div className="hero">
          <p className="eyebrow">gymSystem</p>
          <h1 id="page-title">Gym management, ready to grow.</h1>
          <p>
            A simple starting point for managing members, classes, and training
            plans from one focused React app.
          </p>
          <div className="actions" aria-label="Primary actions">
            <button className="primary-action">Add member</button>
            <button className="secondary-action">View classes</button>
          </div>
        </div>

        <div className="stats" aria-label="Gym summary">
          {stats.map((stat) => (
            <article className="stat-card" key={stat.label}>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
