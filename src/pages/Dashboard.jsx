import { useCallback, useEffect, useState } from 'react';
import Form from '../components/Form.jsx';
import { api, downloadFile } from '../api.js';

const jobFields = [
  { name: 'title', label: 'Job title' },
  { name: 'company', label: 'Company' },
  { name: 'location', label: 'Location' },
  { name: 'salary', label: 'Salary (optional)', optional: true },
  { name: 'description', label: 'Description', multiline: true },
];

function useLoad(path) {
  const [data, setData] = useState([]);
  const [error, setError] = useState('');
  const reload = useCallback(
    () => api(path).then(setData).catch((err) => setError(err.message)),
    [path],
  );
  useEffect(() => { reload(); }, [reload]);
  return { data, error, setError, reload };
}

function MyApplications() {
  const { data, error } = useLoad('/applications/mine');
  return (
    <main className="content-page dashboard-page">
      <p className="section-kicker">Your search, all in one place</p>
      <h1 className="dashboard-title">My applications</h1>
      <p className="page-description">Keep track of every role you’ve applied for and what comes next.</p>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      {data.length === 0 && <p>No applications yet. Apply from the Jobs page.</p>}
      {data.map((a) => (
        <article key={a._id} className="application-card">
          <div><h2>{a.job?.title}</h2><p>{a.job?.company}</p></div>
          <span className={`status-pill status-${a.status}`}>{a.status}</span>
        </article>
      ))}
    </main>
  );
}

function PostedJob({ job, onDelete }) {
  const { data, error, setError, reload } = useLoad(`/jobs/${job._id}/applications`);
  const [jobStatus, setJobStatus] = useState(job.status ?? 'active');
  const [statusError, setStatusError] = useState('');
  const setStatus = (id, status) =>
    api(`/applications/${id}`, { method: 'PATCH', body: { status } })
      .then(reload).catch((err) => setError(err.message));
  const setJobStatusValue = (status) => {
    setStatusError('');
    api(`/jobs/${job._id}/status`, { method: 'PATCH', body: { status } })
      .then((updatedJob) => setJobStatus(updatedJob.status))
      .catch((err) => setStatusError(err.message));
  };
  const postedDate = job.createdAt
    ? new Date(job.createdAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
    : 'Date unavailable';

  return (
    <article className="card">
      <div className="posted-job-header">
        <div>
          <h2 className="font-semibold">{job.title}</h2>
          <p className="posted-job-date">Posted {postedDate}</p>
        </div>
        <label className="job-status-control">
          <span>Status</span>
          <select className="field" aria-label="Job status" value={jobStatus}
            onChange={(event) => setJobStatusValue(event.target.value)}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </label>
      </div>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      {statusError && <p role="alert" className="text-red-700">{statusError}</p>}
      <p>{data.length} applicant(s)</p>
      {data.map((a) => (
        <div key={a._id} className="border-t border-slate-200 pt-2">
          <p>{a.applicant?.name} ({a.applicant?.email})</p>
          <p className="text-slate-600">{a.coverNote}</p>
          {a.resume?.originalName
            ? <button type="button" className="resume-download" onClick={() => downloadFile(
                `/applications/${a._id}/resume`, a.resume.originalName,
              ).catch((err) => setError(err.message))}>
                Download PDF · {a.resume.originalName}
              </button>
            : <p className="login-prompt">No resume was attached to this application.</p>}
          <select className="field" aria-label="Application status" value={a.status}
            onChange={(e) => setStatus(a._id, e.target.value)}>
            <option value="applied">Applied</option>
            <option value="shortlisted">Shortlisted</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      ))}
      <button className="text-red-700 underline" onClick={onDelete}>Delete job</button>
    </article>
  );
}

function EmployerDashboard({ userId }) {
  const { data, error, setError, reload } = useLoad('/jobs/mine');
  const post = async (body) => {
    await api('/jobs', { method: 'POST', body });
    await reload();
  };
  const remove = (id) => {
    if (window.confirm('Delete this job and its applications?')) {
      api(`/jobs/${id}`, { method: 'DELETE' }).then(reload).catch((err) => setError(err.message));
    }
  };

  return (
    <main className="content-page dashboard-page">
      <p className="section-kicker">For your growing team</p>
      <h1 className="dashboard-title">Manage your openings.</h1>
      <p className="page-description">Share a role and keep your candidates moving forward.</p>
      <section className="employer-post-panel">
        <h2>Post a new role</h2>
        <Form fields={jobFields} submitLabel="Post job" onSubmit={post} />
      </section>
      <h2 className="dashboard-section-title">Your jobs</h2>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      {data.filter((j) => j.postedBy === userId).length === 0 && <p className="empty-dashboard">You haven’t posted any jobs yet.</p>}
      {data.filter((j) => j.postedBy === userId).map((j) => (
        <PostedJob key={j._id} job={j} onDelete={() => remove(j._id)} />
      ))}
    </main>
  );
}

export default function Dashboard({ user }) {
  return user.role === 'employer' ? <EmployerDashboard userId={user.id} /> : <MyApplications />;
}
