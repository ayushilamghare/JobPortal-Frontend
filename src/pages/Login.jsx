import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Form from '../components/Form.jsx';
import { api } from '../api.js';

export default function Login({ onLogin, isNew = false }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const fields = [
    ...(isNew ? [{ name: 'name', label: 'Name' }] : []),
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'password', label: 'Password', type: 'password', minLength: 6 },
  ];
  const submit = async (body) => {
    onLogin(await api(`/auth/${isNew ? 'register' : 'login'}`, { method: 'POST', body }));
    navigate('/dashboard', { replace: true });
  };

  return (
    <main className="auth-page">
      <div className="auth-aside">
        <Link to="/" className="auth-back">← Back to home</Link>
        <div className="auth-aside-copy">
          <span className="section-kicker">A fresh start, made simple</span>
          <h1>{isNew ? 'Make room for what’s next.' : 'Welcome back to your next step.'}</h1>
          <p>{isNew
            ? 'Create a space for your search, your applications, and the opportunities ahead.'
            : 'Pick up where you left off and keep your next move in view.'}</p>
          <div className="auth-aside-note"><span>✳</span> Thoughtful work starts with a clear path.</div>
        </div>
        <span className="auth-aside-foot">JobPortal <span>·</span> Make your next move a good one</span>
      </div>
      <section className="auth-content">
        <div className="auth-card">
          <span className="auth-icon">{isNew ? '✳' : '↗'}</span>
          <p className="section-kicker">{isNew ? 'Create your account' : 'Good to see you again'}</p>
          <h2>{isNew ? 'Let’s get started.' : 'Welcome back.'}</h2>
          <p className="auth-description">
            {isNew ? 'A few details and you’re ready to go.' : 'Sign in to continue to your dashboard.'}
          </p>
          <Form key={String(isNew)} fields={fields} onSubmit={submit}
            submitLabel={isNew ? 'Create account' : 'Log in'}>
            {isNew && (
              <label className="block">
                I’m here to
                <select name="role" className="field" defaultValue={searchParams.get('role') === 'employer' ? 'employer' : 'seeker'}>
                  <option value="seeker">Find my next role</option>
                  <option value="employer">Hire great people</option>
                </select>
              </label>
            )}
          </Form>
          <p className="auth-switch">
            {isNew ? 'Already have an account?' : 'New to JobPortal?'}{' '}
            <Link to={isNew ? '/login' : '/signup'}>{isNew ? 'Log in' : 'Create an account'}</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
