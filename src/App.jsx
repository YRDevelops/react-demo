import { useState } from 'react';

const CHECKS = [
  { id: 'build', group: 'pipeline', label: 'Vite production bundle', detail: 'Compiled with devDependencies inside BuildKit stage, emitted to dist/.' },
  { id: 'serve', group: 'runtime', label: 'Unprivileged Nginx runtime', detail: 'Served by nginxinc/nginx-unprivileged on container port 8080.' },
  { id: 'net', group: 'security', label: 'Loopback-only binding', detail: 'Host exposes only 127.0.0.1:<port> behind BitsRezzo Nginx.' },
  { id: 'caps', group: 'security', label: 'Least-privilege container', detail: 'cap_drop: ALL with no-new-privileges enabled.' },
  { id: 'route', group: 'runtime', label: 'SPA history fallback', detail: 'try_files $uri $uri/ /index.html configured cleanly.' },
];

export default function App() {
  const [filter, setFilter] = useState('all');
  const [count, setCount] = useState(0);
  const release = import.meta.env.VITE_DEMO_RELEASE || 'v1.0.0';
  const visible = filter === 'all' ? CHECKS : CHECKS.filter(item => item.group === filter);

  return (
    <main className="shell">
      <header className="hero">
        <div className="badge-row">
          <span className="pill accent">React 18 · Vite 6</span>
          <span className="pill status"><i /> Built &amp; Deployed via BitsDeploy</span>
        </div>
        <h1>React + Vite Demo</h1>
        <p className="subtitle">
          Single-page React application compiled with Vite inside rootless Docker Compose and published through an unprivileged Nginx runtime image.
        </p>
        <div className="meta-strip">
          <div className="meta-card"><span>Preview Host</span><b>react-demo.localhost</b></div>
          <div className="meta-card"><span>Release</span><b>{release}</b></div>
          <div className="meta-card"><span>Build Output</span><b>dist/ → Nginx</b></div>
          <div className="meta-card"><span>Container Port</span><b>8080</b></div>
        </div>
      </header>

      <section className="grid">
        <article className="card">
          <h2>Interactive State Check</h2>
          <p>Confirm React hydration and state updates inside the built production bundle.</p>
          <div className="counter-row">
            <button type="button" className="btn" onClick={() => setCount(c => c + 1)}>
              Increment ({count})
            </button>
            <button type="button" className="btn secondary" onClick={() => setCount(0)}>
              Reset
            </button>
          </div>
        </article>

        <article className="card">
          <h2>Deployment Checklist</h2>
          <div className="filter-row">
            {['all', 'pipeline', 'runtime', 'security'].map(key => (
              <button
                key={key}
                type="button"
                className={filter === key ? 'chip active' : 'chip'}
                onClick={() => setFilter(key)}
              >
                {key}
              </button>
            ))}
          </div>
          <ul className="checklist">
            {visible.map(item => (
              <li key={item.id}>
                <b>{item.label}</b>
                <small>{item.detail}</small>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <footer className="footer">
        <span>BitsRezzo Hosting Server v3 · BitsDeploy 5.2.0-rc.1</span>
        <span>Zero external APIs or CDN dependencies</span>
      </footer>
    </main>
  );
}
