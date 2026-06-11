import { useState } from 'react';
import { UserCircle, Envelope, Phone, MapPin, Lock, FloppyDisk, Camera, ShieldCheck } from '@phosphor-icons/react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';

const Section = ({ title, icon: Icon, children }) => (
  <div style={{ background: 'white', borderRadius: 14, border: '1.5px solid rgba(30,27,75,0.1)', boxShadow: '0 2px 8px rgba(30,27,75,0.05)', overflow: 'hidden', marginBottom: 20 }}>
    <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(30,27,75,0.07)', display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 32, height: 32, borderRadius: 9, background: '#1A1740', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon size={16} color="white" weight="duotone" />
      </div>
      <h3 style={{ fontSize: 14, fontWeight: 800, color: '#1E1B4B' }}>{title}</h3>
    </div>
    <div style={{ padding: '20px 22px' }}>{children}</div>
  </div>
);

const Field = ({ label, value, onChange, type = 'text', readOnly = false, icon: Icon }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <label style={{ fontSize: 11.5, fontWeight: 700, color: '#9B8EC4', textTransform: 'uppercase', letterSpacing: 0.6 }}>{label}</label>
    <div style={{ position: 'relative' }}>
      {Icon && <Icon size={14} weight="duotone" color="#C4B8E0" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />}
      <input
        type={type}
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        style={{
          width: '100%', padding: Icon ? '10px 12px 10px 34px' : '10px 12px',
          border: `1.5px solid ${readOnly ? 'rgba(30,27,75,0.07)' : 'rgba(30,27,75,0.15)'}`,
          borderRadius: 11, fontSize: 13.5, fontFamily: 'Inter,sans-serif',
          color: readOnly ? '#B0A8D0' : '#1E1B4B', outline: 'none',
          background: readOnly ? '#FAFAFE' : 'white', boxSizing: 'border-box',
          transition: 'all 0.18s',
        }}
        onFocus={e => { if (!readOnly) { e.target.style.borderColor = '#1A1740'; e.target.style.boxShadow = '0 0 0 3px rgba(30,27,75,0.09)'; } }}
        onBlur={e => { e.target.style.borderColor = readOnly ? 'rgba(30,27,75,0.07)' : 'rgba(30,27,75,0.15)'; e.target.style.boxShadow = 'none'; }}
      />
    </div>
  </div>
);

const SaveBtn = ({ onClick, loading, label = 'Save Changes' }) => (
  <button onClick={onClick} disabled={loading} style={{
    display: 'flex', alignItems: 'center', gap: 7,
    padding: '10px 22px', borderRadius: 11, border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
    background: loading ? '#C4B8E0' : '#1A1740',
    color: 'white', fontSize: 13, fontWeight: 700, fontFamily: 'Inter,sans-serif',
    boxShadow: loading ? 'none' : '0 4px 14px rgba(26,23,64,0.25)',
    transition: 'all 0.2s',
  }}>
    <FloppyDisk size={15} weight="duotone" />
    {loading ? 'Saving...' : label}
  </button>
);

const Profile = () => {
  const { user, setUser } = useAuth();
  const [info, setInfo] = useState({ name: user?.name || '', phone: user?.phone || '', address: user?.address || '' });
  const [pass, setPass] = useState({ current_password: '', new_password: '', confirm_password: '' });
  const [saving, setSaving] = useState(false);
  const [savingPass, setSavingPass] = useState(false);

  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'AD';

  const saveInfo = async () => {
    setSaving(true);
    try {
      const { data } = await api.put('/auth/profile', info);
      if (data.user && setUser) setUser(data.user);
      toast.success('Profile updated!');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to update profile'); }
    finally { setSaving(false); }
  };

  const savePassword = async () => {
    if (pass.new_password !== pass.confirm_password) { toast.error('Passwords do not match!'); return; }
    if (pass.new_password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setSavingPass(true);
    try {
      await api.put('/auth/change-password', { current_password: pass.current_password, new_password: pass.new_password });
      toast.success('Password changed successfully!');
      setPass({ current_password: '', new_password: '', confirm_password: '' });
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to change password'); }
    finally { setSavingPass(false); }
  };

  return (
    <div>
      {/* Page header */}
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1E1B4B' }}>My Profile</h1>
        <p style={{ fontSize: 12, color: '#B0A8D0', marginTop: 3 }}>Manage your personal information and account security</p>
      </div>

      {/* Avatar card */}
      <div style={{ background: 'linear-gradient(135deg, #1E1B4B 0%, #1A1740 60%, #141130 100%)', borderRadius: 16, padding: '24px 28px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 22, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <div style={{ position: 'absolute', bottom: -50, right: 120, width: 140, height: 140, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />

        <div style={{ position: 'relative' }}>
          <div style={{
            width: 76, height: 76, borderRadius: '50%',
            background: '#1A1740',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontWeight: 900, fontSize: 26,
            boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
            border: '3px solid rgba(255,255,255,0.2)',
          }}>
            {initials}
          </div>
          <div style={{
            position: 'absolute', bottom: 0, right: 0,
            width: 24, height: 24, borderRadius: '50%', border: '2px solid white',
            background: '#2D2A6E', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}>
            <Camera size={11} color="white" weight="bold" />
          </div>
        </div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontSize: 20, fontWeight: 900, color: 'white', letterSpacing: '-0.5px' }}>{user?.name}</h2>
          <p style={{ fontSize: 13, color: 'rgba(196,181,253,0.85)', marginTop: 3 }}>{user?.email}</p>
          <span style={{ display: 'inline-block', marginTop: 8, padding: '3px 12px', borderRadius: 99, background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: 11, fontWeight: 700, textTransform: 'capitalize', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)' }}>
            {user?.role}
          </span>
        </div>
      </div>

      {/* Personal Info */}
      <Section title="Personal Information" icon={UserCircle}>
        <div className="grid-responsive-2" style={{ gap: 16 }}>
          <Field label="Full Name" value={info.name} onChange={e => setInfo(p => ({ ...p, name: e.target.value }))} icon={UserCircle} />
          <Field label="Email Address" value={user?.email || ''} readOnly icon={Envelope} />
          <Field label="Phone Number" value={info.phone} onChange={e => setInfo(p => ({ ...p, phone: e.target.value }))} icon={Phone} />
          <Field label="Role" value={user?.role || ''} readOnly icon={ShieldCheck} />
          <div className="col-span-2">
            <Field label="Address" value={info.address} onChange={e => setInfo(p => ({ ...p, address: e.target.value }))} icon={MapPin} />
          </div>
        </div>
        <div style={{ marginTop: 18, display: 'flex', justifyContent: 'flex-end' }}>
          <SaveBtn onClick={saveInfo} loading={saving} />
        </div>
      </Section>

      {/* Change Password */}
      <Section title="Change Password" icon={Lock}>
        <div className="grid-responsive-3" style={{ gap: 16 }}>
          <Field label="Current Password" type="password" value={pass.current_password} onChange={e => setPass(p => ({ ...p, current_password: e.target.value }))} icon={Lock} />
          <Field label="New Password" type="password" value={pass.new_password} onChange={e => setPass(p => ({ ...p, new_password: e.target.value }))} icon={Lock} />
          <Field label="Confirm New Password" type="password" value={pass.confirm_password} onChange={e => setPass(p => ({ ...p, confirm_password: e.target.value }))} icon={Lock} />
        </div>
        <div style={{ marginTop: 18, display: 'flex', justifyContent: 'flex-end' }}>
          <SaveBtn onClick={savePassword} loading={savingPass} label="Change Password" />
        </div>
      </Section>
    </div>
  );
};

export default Profile;
