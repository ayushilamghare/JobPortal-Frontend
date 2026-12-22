import { useState } from 'react';

const MAX_RESUME_BYTES = 5 * 1024 * 1024;

function formatSize(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ApplicationForm({ job, user, onCancel, onSubmit }) {
  const [resume, setResume] = useState(null);
  const [coverNote, setCoverNote] = useState('');
  const [step, setStep] = useState('details');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  function selectResume(event) {
    const file = event.target.files?.[0] ?? null;
    setError('');
    if (!file) {
      setResume(null);
      return;
    }
    if (file.size === 0) {
      event.target.value = '';
      setResume(null);
      setError('Your resume file cannot be empty.');
      return;
    }
    if (!file.name.toLowerCase().endsWith('.pdf') || file.type !== 'application/pdf') {
      event.target.value = '';
      setResume(null);
      setError('Choose a PDF file for your resume.');
      return;
    }
    if (file.size > MAX_RESUME_BYTES) {
      event.target.value = '';
      setResume(null);
      setError('Your resume must be 5 MB or smaller.');
      return;
    }
    setResume(file);
  }

  function reviewApplication(event) {
    event.preventDefault();
    setError('');
    if (!resume) {
      setError('Choose a PDF resume before continuing.');
      return;
    }
    if (!coverNote.trim() || coverNote.trim().length > 1000) {
      setError('Add a cover note of 1–1000 characters.');
      return;
    }
    setStep('review');
  }

  async function confirmApplication() {
    setBusy(true);
    setError('');
    try {
      const body = new FormData();
      body.append('coverNote', coverNote.trim());
      body.append('resume', resume);
      await onSubmit(body);
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="application-form-panel" aria-label="Job application">
      {step === 'details' ? (
        <form className="application-form" onSubmit={reviewApplication}>
          <div className="application-form-heading">
            <h4>Apply for {job.title}</h4>
            <p>Add your resume and a short note for the hiring team.</p>
          </div>
          <label className="upload-field">
            Resume <span className="required-label">Required</span>
            <input type="file" name="resume" accept=".pdf,application/pdf" required onChange={selectResume} />
            <small>PDF only · Up to 5 MB</small>
            {resume && <small className="selected-file">{resume.name} · {formatSize(resume.size)}</small>}
          </label>
          <label>
            Cover note <span className="required-label">Required</span>
            <textarea name="coverNote" rows="4" maxLength="1000" required
              placeholder="Tell the hiring team why this role interests you."
              value={coverNote} onChange={(event) => setCoverNote(event.target.value)} />
            <small>{coverNote.length}/1000 characters</small>
          </label>
          {error && <p role="alert" className="alert-message">{error}</p>}
          <div className="application-actions">
            <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>
            <button type="submit" className="btn">Review application <span aria-hidden="true">→</span></button>
          </div>
        </form>
      ) : (
        <div className="application-review">
          <p className="section-kicker">Before you send it</p>
          <h4>Review your application</h4>
          <dl>
            <div><dt>Applying for</dt><dd>{job.title} · {job.company}</dd></div>
            <div><dt>Your details</dt><dd>{user.name} · {user.email}</dd></div>
            <div><dt>Resume</dt><dd>{resume.name} · {formatSize(resume.size)}</dd></div>
            <div className="review-note"><dt>Cover note</dt><dd>{coverNote.trim()}</dd></div>
          </dl>
          {error && <p role="alert" className="alert-message">{error}</p>}
          <div className="application-actions">
            <button type="button" className="btn-secondary" disabled={busy} onClick={onCancel}>Cancel</button>
            <button type="button" className="btn-secondary" disabled={busy} onClick={() => setStep('details')}>
              Edit details
            </button>
            <button type="button" className="btn" disabled={busy} onClick={confirmApplication}>
              {busy ? 'Sending…' : 'Confirm and apply'}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
