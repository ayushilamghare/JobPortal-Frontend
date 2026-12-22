import { useState } from 'react';

export default function Form({ fields, submitLabel, onSubmit, children }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setError('');
    try {
      await onSubmit(Object.fromEntries(new FormData(form)));
      form.reset();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      {fields.map(({ name, label, multiline, optional, ...props }) => {
        const Input = multiline ? 'textarea' : 'input';
        return (
          <label key={name} className="block">
            {label}
            <Input name={name} required={!optional} className="field" {...props} />
          </label>
        );
      })}
      {children}
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <button className="btn" disabled={busy}>{busy ? 'Please wait…' : submitLabel}</button>
    </form>
  );
}
