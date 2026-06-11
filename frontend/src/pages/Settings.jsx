import { useState } from 'react';
import { Bell, Palette, Globe, ShieldCheck, FloppyDisk, SunHorizon, Moon, Check } from '@phosphor-icons/react';
import toast from 'react-hot-toast';

const Section = ({ title, icon: Icon, children, description }) => (
  <div style={{ background: 'white', borderRadius: 18, border: '1px solid rgba(30,27,75,0.13)', boxShadow: '0 2px 12px rgba(30,27,75,0.05)', overflow: 'hidden', marginBottom: 20 }}>
    <div style={{ padding: '16px 22px', borderBottom: '1px solid #F5F0FF' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg,#1E1B4B,#1A1740)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={17} color="white" weight="duotone" />
        </div>
        <div>
          <h3 style={{ fontSize: 14, fontWeight: 800, color: '#1E1B4B' }}>{title}</h3>
          {description && <p style={{ fontSize: 11.5, color: '#B0A8D0', marginTop: 1 }}>{description}</p>}
        </div>
      </div>
    </div>
    <div style={{ padding: '20px 22px' }}>{children}</div>
  </div>
);

const Toggle = ({ label, description, checked, onChange }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #FAFAFE' }}>
    <div>
      <p style={{ fontSize: 13.5, fontWeight: 600, color: '#1E1B4B' }}>{label}</p>
      {description && <p style={{ fontSize: 12, color: '#B0A8D0', marginTop: 2 }}>{description}</p>}
    </div>
    <button onClick={() => onChange(!checked)} style={{
      width: 44, height: 24, borderRadius: 99, border: 'none', cursor: 'pointer',
      background: checked ? 'linear-gradient(135deg,#1E1B4B,#1A1740)' : '#E8E4FF',
      position: 'relative', transition: 'all 0.25s', flexShrink: 0,
      boxShadow: checked ? '0 2px 8px rgba(26,23,64,0.35)' : 'none',
    }}>
      <div style={{
        width: 18, height: 18, borderRadius: '50%', background: 'white',
        position: 'absolute', top: 3, transition: 'left 0.25s',
        left: checked ? 23 : 3,
        boxShadow: '0 1px 4px rgba(0,0,0,0.15)',
      }} />
    </button>
  </div>
);

const ColorPill = ({ color, label, active, onClick }) => (
  <button onClick={onClick} style={{
    display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px',
    borderRadius: 10, border: `2px solid ${active ? color : 'transparent'}`,
    background: active ? `${color}15` : '#F8F6FF',
    cursor: 'pointer', transition: 'all 0.18s', fontFamily: 'Inter,sans-serif',
    boxShadow: active ? `0 0 0 3px ${color}25` : 'none',
  }}>
    <div style={{ width: 14, height: 14, borderRadius: '50%', background: color, flexShrink: 0, boxShadow: `0 2px 6px ${color}60` }} />
    <span style={{ fontSize: 12.5, fontWeight: active ? 700 : 500, color: active ? color : '#9B8EC4' }}>{label}</span>
    {active && <Check size={12} color={color} weight="bold" />}
  </button>
);

const Settings = () => {
  const [notifs, setNotifs] = useState({ emailAlerts: true, smsAlerts: true, caseUpdates: true, appointmentReminders: true, systemNotifs: false });
  const [appearance, setAppearance] = useState({ theme: 'light', accentColor: '#1A1740', compactMode: false, animations: true });
  const [saving, setSaving] = useState(false);

  const accentColors = [
    { color: '#1A1740', label: 'Navy' },
    { color: '#2D2A6E', label: 'Blue' },
    { color: '#10B981', label: 'Emerald' },
    { color: '#EC4899', label: 'Pink' },
    { color: '#F59E0B', label: 'Amber' },
    { color: '#8B5CF6', label: 'Purple' },
  ];

  const saveSettings = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 800));
    setSaving(false);
    toast.success('Settings saved!');
  };

  return (
    <div>
      {/* Page header */}
      <div style={{ marginBottom: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1E1B4B' }}>Settings</h1>
          <p style={{ fontSize: 12, color: '#B0A8D0', marginTop: 3 }}>Customize your Advocate experience</p>
        </div>
        <button onClick={saveSettings} disabled={saving} style={{
          display: 'flex', alignItems: 'center', gap: 7,
          padding: '9px 20px', borderRadius: 11, border: 'none', cursor: saving ? 'not-allowed' : 'pointer',
          background: saving ? '#C4B8E0' : 'linear-gradient(135deg,#1E1B4B,#1A1740)',
          color: 'white', fontSize: 13, fontWeight: 700, fontFamily: 'Inter,sans-serif',
          boxShadow: saving ? 'none' : '0 4px 14px rgba(26,23,64,0.35)',
        }}>
          <FloppyDisk size={15} weight="duotone" />
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      <div className="grid-responsive-2" style={{ gap: 20, alignItems: 'start' }}>
        <div>
          {/* Notifications */}
          <Section title="Notifications" icon={Bell} description="Control how you receive alerts">
            <Toggle label="Email Alerts" description="Receive important updates via email" checked={notifs.emailAlerts} onChange={v => setNotifs(p => ({ ...p, emailAlerts: v }))} />
            <Toggle label="SMS Alerts" description="Get SMS for court dates & appointments" checked={notifs.smsAlerts} onChange={v => setNotifs(p => ({ ...p, smsAlerts: v }))} />
            <Toggle label="Case Updates" description="Notify on case status changes" checked={notifs.caseUpdates} onChange={v => setNotifs(p => ({ ...p, caseUpdates: v }))} />
            <Toggle label="Appointment Reminders" description="Reminders before appointments" checked={notifs.appointmentReminders} onChange={v => setNotifs(p => ({ ...p, appointmentReminders: v }))} />
            <div style={{ borderBottom: 'none' }}>
              <Toggle label="System Notifications" description="Browser push notifications" checked={notifs.systemNotifs} onChange={v => setNotifs(p => ({ ...p, systemNotifs: v }))} />
            </div>
          </Section>

          {/* Security */}
          <Section title="Security" icon={ShieldCheck} description="Protect your account">
            <div style={{ padding: '12px 0' }}>
              {[
                { label: 'Two-Factor Authentication', desc: 'Add an extra layer of security', color: '#10B981', status: 'Not Enabled' },
                { label: 'Active Sessions', desc: 'Manage logged-in devices', color: '#1A1740', status: 'View' },
                { label: 'Login History', desc: 'Review recent account logins', color: '#F59E0B', status: 'View' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 0', borderBottom: '1px solid #FAFAFE' }}>
                  <div>
                    <p style={{ fontSize: 13.5, fontWeight: 600, color: '#1E1B4B' }}>{item.label}</p>
                    <p style={{ fontSize: 11.5, color: '#B0A8D0', marginTop: 1 }}>{item.desc}</p>
                  </div>
                  <span style={{ fontSize: 11.5, fontWeight: 700, color: item.color, padding: '3px 10px', borderRadius: 99, background: `${item.color}15`, flexShrink: 0 }}>{item.status}</span>
                </div>
              ))}
            </div>
          </Section>
        </div>

        <div>
          {/* Appearance */}
          <Section title="Appearance" icon={Palette} description="Theme and display preferences">
            {/* Theme */}
            <div style={{ marginBottom: 18 }}>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#9B8EC4', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 10 }}>Theme</p>
              <div style={{ display: 'flex', gap: 10 }}>
                {[
                  { id: 'light', label: 'Light', icon: SunHorizon },
                  { id: 'dark', label: 'Dark', icon: Moon },
                ].map(({ id, label, icon: Icon }) => (
                  <button key={id} onClick={() => setAppearance(p => ({ ...p, theme: id }))} style={{
                    flex: 1, padding: '12px', borderRadius: 12, cursor: 'pointer',
                    border: `2px solid ${appearance.theme === id ? '#1A1740' : '#EDE9FF'}`,
                    background: appearance.theme === id ? '#EDE9FF' : 'white',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                    transition: 'all 0.18s',
                  }}>
                    <Icon size={20} weight="duotone" color={appearance.theme === id ? '#1A1740' : '#C4B8E0'} />
                    <span style={{ fontSize: 12, fontWeight: 700, color: appearance.theme === id ? '#1A1740' : '#9B8EC4' }}>{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Accent Color */}
            <div style={{ marginBottom: 18 }}>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#9B8EC4', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 10 }}>Accent Color</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {accentColors.map(c => (
                  <ColorPill key={c.color} {...c} active={appearance.accentColor === c.color} onClick={() => setAppearance(p => ({ ...p, accentColor: c.color }))} />
                ))}
              </div>
            </div>

            <Toggle label="Compact Mode" description="Reduce spacing and padding throughout the UI" checked={appearance.compactMode} onChange={v => setAppearance(p => ({ ...p, compactMode: v }))} />
            <Toggle label="Animations" description="Enable smooth transitions and animations" checked={appearance.animations} onChange={v => setAppearance(p => ({ ...p, animations: v }))} />
          </Section>

          {/* System */}
          <Section title="System" icon={Globe} description="Language and regional preferences">
            {[
              { label: 'Language', value: 'English (India)' },
              { label: 'Timezone', value: 'Asia/Kolkata (IST +5:30)' },
              { label: 'Date Format', value: 'DD/MM/YYYY' },
              { label: 'Currency', value: 'Indian Rupee (₹)' },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #FAFAFE' }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#3D3670' }}>{item.label}</span>
                <span style={{ fontSize: 12.5, color: '#9B8EC4', fontWeight: 500 }}>{item.value}</span>
              </div>
            ))}
          </Section>
        </div>
      </div>
    </div>
  );
};

export default Settings;
