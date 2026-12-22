import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ApplicationForm from '../components/ApplicationForm.jsx';
import { api } from '../api.js';

export default function Jobs({ user }) {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [jobs, setJobs] = useState(null);
  const [applicantDetails, setApplicantDetails] = useState(null);
  const [appliedIds, setAppliedIds] = useState(() => new Set());
  const [error, setError] = useState('');
  const [openId, setOpenId] = useState(null);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let stale = false;
    setJobs(null);
    setError('');

    const jobsRequest = api(`/jobs?q=${encodeURIComponent(query)}`);
    const applicationsRequest = user?.role === 'seeker'
      ? api('/applications/mine')
      : Promise.resolve([]);
    const applicantRequest = user?.role === 'seeker'
      ? api('/auth/me')
      : Promise.resolve(null);

    Promise.all([jobsRequest, applicationsRequest, applicantRequest])
      .then(([availableJobs, applications, details]) => {
        if (stale) return;
        setAppliedIds(new Set(applications.map((application) => application.job?._id).filter(Boolean)));
        setApplicantDetails(details);
        setJobs(availableJobs);
      })
      .catch((err) => {
        if (!stale) setError(err.message);
      });

    return () => { stale = true; };
  }, [query, user?.id, user?.role]);

  const apply = (id) => async (body) => {
    await api(`/jobs/${id}/apply`, { method: 'POST', body });
    setAppliedIds((current) => new Set(current).add(id));
    setOpenId(null);
    setNotice('Application sent. You can follow its progress in your dashboard.');
  };
  const visibleJobs = jobs?.filter((job) => !appliedIds.has(job._id));

  return (
    <main className="content-page">
      <section className="jobs-heading">
        <p className="section-kicker">A good place to begin</p>
        <h1>Find your next opportunity.</h1>
        <p className="page-description">Explore roles from teams looking for their next great teammate.</p>
        <label className="jobs-search">
          <span aria-hidden="true">⌕</span>
          <span className="sr-only">Search jobs</span>
          <input placeholder="Search title, company, or location" value={query}
            onChange={(event) => setQuery(event.target.value)} />
          {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search">×</button>}
        </label>
      </section>

      <div className="listing-toolbar">
        <div>
          <h2>Open roles</h2>
          {user?.role === 'seeker' && <p>Jobs you’ve applied to are kept in your dashboard.</p>}
        </div>
        <span className="result-count">{visibleJobs?.length ?? '—'} {visibleJobs?.length === 1 ? 'role' : 'roles'}</span>
      </div>

      {error && <p role="alert" className="alert-message">{error}</p>}
      {notice && <p role="status" className="success-message">{notice} <Link to="/dashboard">View dashboard →</Link></p>}
      {!jobs && !error && <p className="empty-state">Finding roles for you…</p>}
      {jobs && visibleJobs.length === 0 && (
        <div className="empty-state">
          <span className="empty-icon">✳</span>
          <h3>{jobs.length > 0 ? 'You’re all caught up.' : 'No roles found just yet.'}</h3>
          <p>{jobs.length > 0
            ? 'The jobs you’ve applied to are in your dashboard. Come back soon for something new.'
            : 'Try a different search, or check back later for new opportunities.'}</p>
          {jobs.length > 0 && <Link to="/dashboard" className="text-link">Go to my dashboard →</Link>}
        </div>
      )}
      <div className="job-list">
        {visibleJobs?.map((job) => (
          <article key={job._id} className="job-card">
            <div className="job-card-top">
              <div className="company-avatar">{job.company?.slice(0, 1)?.toUpperCase() ?? 'J'}</div>
              <div className="job-card-heading">
                <h3>{job.title}</h3>
                <p>{job.company} <span>·</span> {job.location}</p>
              </div>
              {job.salary && <span className="salary-label">{job.salary}</span>}
            </div>
            <p className="job-description">{job.description}</p>
            {user?.role === 'seeker' && (openId === job._id
              ? <ApplicationForm job={job} user={applicantDetails ?? user} onCancel={() => setOpenId(null)} onSubmit={apply(job._id)} />
              : <button className="btn job-apply" onClick={() => { setOpenId(job._id); setNotice(''); }}>Apply for this role <span aria-hidden="true">↗</span></button>)}
            {!user && <p className="login-prompt"><Link to="/login">Log in</Link> or <Link to="/signup">create an account</Link> to apply.</p>}
            {user?.role === 'employer' && <p className="login-prompt">Sign in as a job seeker to apply for roles.</p>}
          </article>
        ))}
      </div>
    </main>
  );
}
