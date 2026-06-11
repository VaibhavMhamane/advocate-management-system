import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Gavel, Envelope, Lock, Eye, EyeSlash,
  WarningCircle, Scales, Briefcase, Bell, CalendarCheck
} from '@phosphor-icons/react';
import toast from 'react-hot-toast';

const features = [
  { icon: Briefcase, text: 'Case Management' },
  { icon: Scales, text: 'Court Hearings' },
  { icon: Bell, text: 'SMS & Email Alerts' },
  { icon: CalendarCheck, text: 'Appointments' },
];

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = await login(email, password);
    if (result.success) {
      toast.success('Welcome back!');
      navigate('/');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="login-page">

      {/* ── LEFT PANEL ── */}
      <div className="login-left">
        {/* Decorative rings */}
        <div className="login-left-circle" style={{ width: 420, height: 420, top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
        <div className="login-left-circle" style={{ width: 290, height: 290, top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
        <div className="login-left-circle" style={{ width: 170, height: 170, top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />

        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', color: 'white' }}>
          {/* Logo */}
          <div className="login-logo-box" style={{ margin: '0 auto 1.5rem' }}>
            <Gavel size={44} color="white" weight="duotone" />
          </div>

          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem', letterSpacing: '-0.5px' }}>
            Advocate App
          </h1>
          <p style={{ color: 'rgba(196,181,253,0.9)', fontSize: '1.05rem', marginBottom: '3rem' }}>
            Legal Practice Management System
          </p>

          {/* Feature pills */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', maxWidth: '320px', margin: '0 auto' }}>
            {features.map(({ icon: Icon, text }) => (
              <div key={text} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                background: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 12, padding: '10px 14px',
                fontSize: 13, fontWeight: 500, color: 'rgba(221,214,254,0.95)'
              }}>
                <Icon size={18} color="#A5B4FC" weight="duotone" />
                {text}
              </div>
            ))}
          </div>

          {/* Bottom quote */}
          <p style={{
            marginTop: '3rem', fontSize: '13px',
            color: 'rgba(255,255,255,0.72)',
            fontStyle: 'italic'
          }}>
            "Justice delayed is justice denied"
          </p>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className="login-right">
        <div className="login-card">

          {/* Mobile logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}
            className="lg-hide-flex">
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: 'linear-gradient(135deg, #1E1B4B, #141130)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Gavel size={22} color="white" weight="duotone" />
            </div>
            <span style={{ fontWeight: 800, fontSize: 18, color: '#1E1B4B' }}>Advocate App</span>
          </div>

          {/* Heading */}
          <div style={{ marginBottom: '1.75rem' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#1E1B4B', letterSpacing: '-0.5px', marginBottom: 6 }}>
              Welcome back
            </h2>
            <p style={{ color: '#7C6FA0', fontSize: '14px' }}>
              Please login to your account to continue
            </p>
          </div>

          {/* Error banner */}
          {error && (
            <div className="login-error">
              <WarningCircle size={18} weight="fill" />
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#1E1B4B', marginBottom: 7 }}>
                Email Address
              </label>
              <div className="login-input-group" style={{ marginBottom: 0 }}>
                <span className="login-input-icon">
                  <Envelope size={18} weight="duotone" />
                </span>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="login-input"
                />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#1E1B4B', marginBottom: 7 }}>
                Password
              </label>
              <div className="login-input-group" style={{ marginBottom: 0 }}>
                <span className="login-input-icon">
                  <Lock size={18} weight="duotone" />
                </span>
                <input
                  id="password"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="login-input"
                  style={{ paddingRight: 44 }}
                />
                <button
                  type="button"
                  className="login-input-right-icon"
                  onClick={() => setShowPass(!showPass)}
                >
                  {showPass
                    ? <EyeSlash size={18} weight="duotone" />
                    : <Eye size={18} weight="duotone" />
                  }
                </button>
              </div>
            </div>

            {/* Remember + Forgot */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13, color: '#5E5A7A', fontWeight: 500 }}>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={e => setRemember(e.target.checked)}
                  style={{ width: 16, height: 16, accentColor: '#1A1740', borderRadius: 4 }}
                />
                Remember me
              </label>
              <Link to="/forgot-password" style={{
                fontSize: 13, fontWeight: 600,
                color: '#1A1740', textDecoration: 'none'
              }}
                onMouseEnter={e => e.target.style.color = '#2D2A6E'}
                onMouseLeave={e => e.target.style.color = '#1A1740'}
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit */}
            <button
              id="login-btn"
              type="submit"
              disabled={loading}
              className="login-btn"
            >
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                  <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2, borderColor: 'rgba(255,255,255,0.3)', borderTopColor: 'white' }} />
                  Signing in...
                </span>
              ) : 'Sign In'}
            </button>
          </form>

          {/* Hint */}
          <div style={{
            marginTop: '1.5rem',
            padding: '12px 16px',
            background: '#F8F7FF',
            borderRadius: 12,
            border: '1px dashed #D1CBFF',
            fontSize: 12,
            color: '#7C6FA0',
            textAlign: 'center'
          }}>
            <span style={{ fontWeight: 600, color: '#1A1740' }}>Demo: </span>
            admin@advocate.com &nbsp;/&nbsp; password
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
