import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Home({ user }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function search(event) {
    event.preventDefault();
    navigate(`/jobs${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
  }

  return (
    <main className="landing-page">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> A more thoughtful way to find work</p>
          <h1>Find work that feels like <span>your next step.</span></h1>
          <p className="hero-description">
            Discover roles that fit your ambitions, and keep every application in one clear place.
          </p>
          <form className="hero-search" onSubmit={search}>
            <label className="sr-only" htmlFor="job-search">Job title, company, or location</label>
            <span className="search-icon" aria-hidden="true">⌕</span>
            <input id="job-search" value={query} onChange={(event) => setQuery(event.target.value)}
              placeholder="Job title, company, or location" />
            <button type="submit" className="btn">Explore jobs <span aria-hidden="true">↗</span></button>
          </form>
          <div className="hero-footnote">
            <span className="avatar-stack" aria-hidden="true"><i>J</i><i>A</i><i>M</i></span>
            <span>A simpler search, from first click to offer.</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Example job listing">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="job-preview">
            <div className="preview-topline">
              <span className="preview-label">A role to explore</span>
              <span className="preview-bookmark" aria-hidden="true">♡</span>
            </div>
            <div className="company-avatar">N</div>
            <h2>Product Designer</h2>
            <p className="preview-company">Northstar Studio <span>·</span> Remote</p>
            <div className="preview-divider" />
            <div className="preview-tags"><span>Full-time</span><span>Design</span><span>Remote</span></div>
            <div className="preview-bottom">
              <span>Bring good ideas to life.</span>
              <span className="preview-arrow" aria-hidden="true">↗</span>
            </div>
          </div>
          <div className="floating-note">
            <span className="note-icon">✓</span>
            <span><b>One clear dashboard</b><small>Your applications, together</small></span>
          </div>
          <span className="visual-caption">A little more focus. A lot less searching.</span>
        </div>
      </section>

      <section className="value-strip" id="how-it-works">
        <div className="value-intro">
          <span className="section-kicker">Built around your next move</span>
          <h2>Good work starts with a little clarity.</h2>
        </div>
        <article className="value-item">
          <span className="value-number">01</span>
          <h3>Find your fit</h3>
          <p>Search open roles by the things that matter to you.</p>
        </article>
        <article className="value-item">
          <span className="value-number">02</span>
          <h3>Apply with confidence</h3>
          <p>Send your application and know exactly where it stands.</p>
        </article>
        <article className="value-item">
          <span className="value-number">03</span>
          <h3>Keep moving forward</h3>
          <p>Your applications stay together in your personal dashboard.</p>
        </article>
      </section>

      <section className="closing-cta">
        <div>
          <span className="section-kicker">Whenever you’re ready</span>
          <h2>Your next chapter is out there.</h2>
        </div>
        <div className="closing-actions">
          <Link to={user ? '/jobs' : '/signup'} className="btn">
            {user ? 'Browse open jobs' : 'Create your free account'} <span aria-hidden="true">↗</span>
          </Link>
          <Link to="/signup?role=employer" className="text-link">Hiring a team? Start here</Link>
        </div>
      </section>
    </main>
  );
}
