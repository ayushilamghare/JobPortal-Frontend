import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Jobs from './pages/Jobs.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import './index.css';

function readSession() {
  try {
    return JSON.parse(localStorage.getItem('session')) ?? null;
  } catch {
    return null;
  }
}

function App() {
  const [session, setSession] = useState(readSession);
  const user = session?.user;

  const save = (next) => {
    if (next) localStorage.setItem('session', JSON.stringify(next));
    else localStorage.removeItem('session');
    setSession(next);
  };

  return (
    <BrowserRouter>
      <header className="site-header">
        <div className="nav-inner">
          <Link to="/" className="brand" aria-label="JobPortal home">
            <span className="brand-mark">J</span>
            <span>jobportal<span className="brand-dot">.</span></span>
          </Link>
          <nav className="nav-links" aria-label="Main navigation">
            <Link to="/jobs" className="nav-link">Find jobs</Link>
            <a href="/#how-it-works" className="nav-link">How it works</a>
            {user ? (
              <>
                <Link to="/dashboard" className="nav-link">Dashboard</Link>
                <button className="nav-action nav-action-muted" onClick={() => save(null)}>Sign out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link">Log in</Link>
                <Link to="/signup" className="nav-action">Get started <span aria-hidden="true">↗</span></Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <Routes>
        <Route path="/" element={<Home user={user} />} />
        <Route path="/jobs" element={<Jobs user={user} />} />
        <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login onLogin={save} />} />
        <Route path="/signup" element={user ? <Navigate to="/dashboard" replace /> : <Login isNew onLogin={save} />} />
        <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Navigate to="/login" replace />} />
        <Route path="*" element={<main className="content-page"><p>Page not found.</p></main>} />
      </Routes>
      <footer className="site-footer">
        <div className="footer-inner">
          <Link to="/" className="brand"><span className="brand-mark">J</span><span>jobportal<span className="brand-dot">.</span></span></Link>
          <p>Make your next move a good one.</p>
        </div>
      </footer>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);
