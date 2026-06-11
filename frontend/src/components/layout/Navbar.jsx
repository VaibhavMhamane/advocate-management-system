import { useState, useRef, useEffect } from 'react';
import {
  List, MagnifyingGlass, BellRinging, CaretDown, UserCircle,
  SignOut, GearSix, X, Warning, CalendarBlank, Briefcase, ClockCountdown
} from '@phosphor-icons/react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

/* ── Sample notifications ─────────────────────────────────────── */
const SAMPLE_NOTIFS = [
  { id: 1, icon: CalendarBlank,   color: '#1E1B4B', title: 'Hearing Scheduled',    body: 'Case #1042 hearing on 15 Jun', time: '2m ago',  read: false },
  { id: 2, icon: Briefcase,       color: '#059669', title: 'New Case Assigned',     body: 'Singh vs State has been added', time: '1h ago',  read: false },
  { id: 3, icon: ClockCountdown,  color: '#D97706', title: 'Appointment Reminder',  body: 'Client meeting at 3:00 PM',    time: '3h ago',  read: true  },
];

/* ── Confirm Logout Dialog ────────────────────────────────────── */
const LogoutDialog = ({ onCancel, onConfirm }) => (
  <div style={{
    position: 'fixed', inset: 0, zIndex: 100,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: 'rgba(30, 27, 75, 0.6)', backdropFilter: 'blur(6px)',
    animation: 'dropIn 0.18s ease',
  }}>
    <div style={{
      background: 'white', borderRadius: 22,
      boxShadow: '0 24px 80px rgba(30, 27, 75, 0.22)',
      border: '1px solid rgba(30, 27, 75, 0.2)',
      width: 360, padding: '28px 28px 24px',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0,
      animation: 'dropIn 0.18s ease',
    }}>
      {/* Icon */}
      <div style={{
        width: 60, height: 60, borderRadius: '50%',
        background: '#FEE2E2',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 16, border: '3px solid #FECACA',
      }}>
        <Warning size={28} color="#EF4444" weight="duotone" />
      </div>

      <h2 style={{ fontSize: 17, fontWeight: 800, color: '#1E1B4B', marginBottom: 8, textAlign: 'center' }}>
        Sign Out?
      </h2>
      <p style={{ fontSize: 13.5, color: '#4B5563', textAlign: 'center', lineHeight: 1.6, marginBottom: 24 }}>
        Are you sure you want to sign out of<br />
        <strong style={{ color: '#1E1B4B' }}>Advocate Management System</strong>?
      </p>

      <div style={{ display: 'flex', gap: 10, width: '100%' }}>
        <button onClick={onCancel} style={{
          flex: 1, padding: '11px', borderRadius: 13,
          border: '1.5px solid #E5E7EB', background: 'white',
          cursor: 'pointer', fontSize: 13.5, fontWeight: 700,
          color: '#1E1B4B', fontFamily: 'Inter,sans-serif', transition: 'all 0.18s',
        }}
          onMouseEnter={e => e.currentTarget.style.background = '#F9FAFB'}
          onMouseLeave={e => e.currentTarget.style.background = 'white'}
        >
          Cancel
        </button>
        <button onClick={onConfirm} style={{
          flex: 1, padding: '11px', borderRadius: 13, border: 'none',
          background: '#1A1740',
          cursor: 'pointer', fontSize: 13.5, fontWeight: 700,
          color: 'white', fontFamily: 'Inter,sans-serif',
          boxShadow: '0 4px 16px rgba(26, 23, 64, 0.35)', transition: 'all 0.18s',
        }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
        >
          Sign Out
        </button>
      </div>
    </div>
  </div>
);

/* ── Main Navbar ──────────────────────────────────────────────── */
const Navbar = ({ isOpen, toggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen]       = useState(false);
  const [showLogout, setShowLogout]     = useState(false);
  const [notifs, setNotifs]             = useState(SAMPLE_NOTIFS);
  const dropRef  = useRef(null);
  const notifRef = useRef(null);

  const unreadCount = notifs.filter(n => !n.read).length;

  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current  && !dropRef.current.contains(e.target))  setDropdownOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const markAllRead = () => setNotifs(n => n.map(x => ({ ...x, read: true })));
  const removeNotif = (id) => setNotifs(n => n.filter(x => x.id !== id));

  const handleLogoutConfirm = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'AD';

  return (
    <>
      {/* Logout Confirmation Dialog */}
      {showLogout && (
        <LogoutDialog
          onCancel={() => setShowLogout(false)}
          onConfirm={handleLogoutConfirm}
        />
      )}

      <header
        className={`navbar-header ${isOpen ? 'sidebar-open' : 'sidebar-closed'}`}
        style={{
          position: 'fixed', top: 0, right: 0, left: 0,
          zIndex: 20, height: 58,
          background: 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid #E5E7EB',
          display: 'flex', alignItems: 'center',
          padding: '0 18px', gap: 12,
        }}
      >
        {/* Sidebar Toggle Hamburger Button */}
        <button onClick={toggleSidebar} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          padding: 7, borderRadius: 9, color: '#1E1B4B', display: 'flex',
        }}>
          <List size={21} weight="bold" />
        </button>

        {/* Search */}
        <div className="mobile-hide" style={{ position: 'relative', width: 220 }}>
          <MagnifyingGlass size={13} weight="bold" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF', pointerEvents: 'none' }} />
          <input
            type="text" placeholder="Search..."
            style={{
              width: '100%', paddingLeft: 30, paddingRight: 10,
              paddingTop: 7, paddingBottom: 7,
              background: '#F9FAFB', border: '1.5px solid #E5E7EB',
              borderRadius: 10, fontSize: 12.5, color: '#1E1B4B',
              fontFamily: 'Inter, sans-serif', outline: 'none', transition: 'all 0.18s',
            }}
            onFocus={e => { e.target.style.borderColor = '#1E1B4B'; e.target.style.background = '#fff'; e.target.style.boxShadow = '0 0 0 3px rgba(30, 27, 75, 0.09)'; }}
            onBlur={e => { e.target.style.borderColor = '#E5E7EB'; e.target.style.background = '#F9FAFB'; e.target.style.boxShadow = 'none'; }}
          />
        </div>

        <div style={{ flex: 1 }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>

          {/* ── Notification Bell ── */}
          <div ref={notifRef} style={{ position: 'relative' }}>
            <button
              onClick={() => { setNotifOpen(o => !o); setDropdownOpen(false); }}
              style={{
                position: 'relative', padding: 8, borderRadius: 10,
                background: notifOpen ? 'rgba(26,23,64,0.1)' : '#F4F3FB',
                border: `1.5px solid ${notifOpen ? 'rgba(26,23,64,0.25)' : 'rgba(30,27,75,0.1)'}`,
                cursor: 'pointer', display: 'flex', alignItems: 'center',
                color: '#1A1740', transition: 'all 0.18s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(26,23,64,0.1)'; e.currentTarget.style.borderColor = 'rgba(26,23,64,0.25)'; }}
              onMouseLeave={e => { if (!notifOpen) { e.currentTarget.style.background = '#F4F3FB'; e.currentTarget.style.borderColor = 'rgba(30,27,75,0.1)'; } }}
            >
              <BellRinging size={18} weight="duotone" color="#1A1740" />
            </button>
            {/* Badge — sits on wrapper div, top-right of bell button */}
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute', top: -5, right: -5,
                minWidth: 17, height: 17, borderRadius: 99, padding: '0 4px',
                background: '#EF4444', border: '2px solid white',
                fontSize: 9, fontWeight: 800, color: 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                lineHeight: 1, pointerEvents: 'none', zIndex: 2,
              }}>
                {unreadCount}
              </span>
            )}

            {/* Notification Panel */}
            {notifOpen && (
              <div style={{
                position: 'absolute', right: 0, top: 'calc(100% + 8px)', zIndex: 9999,
                background: 'white', borderRadius: 16,
                boxShadow: '0 8px 36px rgba(30,27,75,0.14)',
                border: '1.5px solid rgba(30,27,75,0.1)',
                width: 320, overflow: 'hidden',
                animation: 'dropIn 0.15s ease',
              }}>
                {/* Header */}
                <div style={{ padding: '14px 16px', borderBottom: '1px solid rgba(30,27,75,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <p style={{ fontSize: 13.5, fontWeight: 800, color: '#1E1B4B' }}>Notifications</p>
                    {unreadCount > 0 && <p style={{ fontSize: 11, color: '#9B8EC4', marginTop: 1 }}>{unreadCount} unread</p>}
                  </div>
                  {unreadCount > 0 && (
                    <button onClick={markAllRead} style={{
                      fontSize: 11.5, fontWeight: 700, color: '#1A1740',
                      background: 'rgba(26,23,64,0.08)', border: 'none', cursor: 'pointer',
                      padding: '4px 10px', borderRadius: 8, fontFamily: 'Inter,sans-serif',
                    }}>
                      Mark all read
                    </button>
                  )}
                </div>

                {/* Notification list */}
                <div style={{ maxHeight: 280, overflowY: 'auto', scrollbarWidth: 'thin', scrollbarColor: 'rgba(30,27,75,0.1) transparent' }}>
                  {notifs.length === 0 ? (
                    <p style={{ textAlign: 'center', color: '#C4B8E0', fontSize: 13, padding: '28px 0' }}>No notifications</p>
                  ) : notifs.map(n => {
                    const Icon = n.icon;
                    return (
                      <div key={n.id} style={{
                        display: 'flex', alignItems: 'flex-start', gap: 11, padding: '12px 16px',
                        borderBottom: '1px solid rgba(30,27,75,0.04)', position: 'relative',
                        background: n.read ? 'white' : 'rgba(26,23,64,0.03)',
                        transition: 'background 0.15s',
                      }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(30,27,75,0.03)'}
                        onMouseLeave={e => e.currentTarget.style.background = n.read ? 'white' : 'rgba(26,23,64,0.03)'}
                      >
                        {!n.read && <div style={{ position: 'absolute', left: 6, top: '50%', transform: 'translateY(-50%)', width: 5, height: 5, borderRadius: '50%', background: n.color }} />}
                        <div style={{ width: 34, height: 34, borderRadius: 10, background: `${n.color}18`, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Icon size={16} color={n.color} weight="duotone" />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p style={{ fontSize: 12.5, fontWeight: n.read ? 500 : 700, color: '#1E1B4B', marginBottom: 2 }}>{n.title}</p>
                          <p style={{ fontSize: 11.5, color: '#9B8EC4', lineHeight: 1.4 }}>{n.body}</p>
                          <p style={{ fontSize: 10.5, color: '#C4B8E0', marginTop: 3 }}>{n.time}</p>
                        </div>
                        <button onClick={() => removeNotif(n.id)} style={{
                          background: 'none', border: 'none', cursor: 'pointer',
                          color: 'rgba(30,27,75,0.2)', padding: 2, borderRadius: 6, display: 'flex', flexShrink: 0,
                        }}
                          onMouseEnter={e => { e.currentTarget.style.color = '#9B8EC4'; e.currentTarget.style.background = 'rgba(30,27,75,0.06)'; }}
                          onMouseLeave={e => { e.currentTarget.style.color = 'rgba(30,27,75,0.2)'; e.currentTarget.style.background = 'none'; }}
                        >
                          <X size={12} weight="bold" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* ── Profile Dropdown ── */}
          <div ref={dropRef} style={{ position: 'relative' }}>
            <button
              onClick={() => { setDropdownOpen(o => !o); setNotifOpen(false); }}
              style={{
                display: 'flex', alignItems: 'center', gap: 7,
                padding: '5px 9px 5px 5px',
                background: dropdownOpen ? 'rgba(26,23,64,0.08)' : '#F4F3FB',
                border: `1.5px solid ${dropdownOpen ? 'rgba(26,23,64,0.2)' : 'rgba(30,27,75,0.1)'}`,
                borderRadius: 10, cursor: 'pointer', transition: 'all 0.18s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(26,23,64,0.08)'; e.currentTarget.style.borderColor = 'rgba(26,23,64,0.2)'; }}
              onMouseLeave={e => { if (!dropdownOpen) { e.currentTarget.style.background = '#F4F3FB'; e.currentTarget.style.borderColor = 'rgba(30,27,75,0.1)'; } }}
            >
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                background: '#1A1740',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', fontWeight: 800, fontSize: 11, flexShrink: 0,
              }}>
                {initials}
              </div>
              <span style={{ fontSize: 12.5, fontWeight: 600, color: '#1E1B4B' }}>{user?.name?.split(' ')[0]}</span>
              <CaretDown size={11} weight="bold" color="#9B8EC4" style={{ transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
            </button>

            {dropdownOpen && (
              <div style={{
                position: 'absolute', right: 0, top: 'calc(100% + 8px)', zIndex: 50,
                background: 'white', borderRadius: 16,
                boxShadow: '0 8px 36px rgba(30,27,75,0.16)',
                border: '1px solid rgba(61,54,112,0.18)',
                width: 210, overflow: 'hidden',
                animation: 'dropIn 0.15s ease',
              }}>
                {/* User info */}
                <div style={{ padding: '12px 14px', borderBottom: '1px solid #F0EDFF' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: '50%',
                      background: '#1A1740',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'white', fontWeight: 800, fontSize: 12, flexShrink: 0,
                    }}>{initials}</div>
                    <div style={{ minWidth: 0 }}>
                      <p style={{ fontWeight: 700, fontSize: 13, color: '#1E1B4B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</p>
                      <p style={{ fontSize: 10.5, color: '#B0A8D0', marginTop: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.email}</p>
                      <span style={{ display: 'inline-block', marginTop: 3, padding: '1px 8px', borderRadius: 99, background: 'rgba(30,27,75,0.08)', color: '#1A1740', fontSize: 9.5, fontWeight: 700, textTransform: 'capitalize' }}>{user?.role}</span>
                    </div>
                  </div>
                </div>

                {/* Menu items */}
                <div style={{ padding: '6px 0' }}>
                  {[
                    { icon: UserCircle, label: 'My Profile', path: '/profile' },
                    { icon: GearSix,    label: 'Settings',   path: '/settings' },
                  ].map(({ icon: Icon, label, path }) => (
                    <button key={label} onClick={() => { setDropdownOpen(false); navigate(path); }} style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: 9,
                      padding: '9px 14px', background: 'none', border: 'none',
                      cursor: 'pointer', fontSize: 12.5, color: '#3D3670', fontWeight: 500,
                      fontFamily: 'Inter, sans-serif', textAlign: 'left', transition: 'background 0.12s',
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = '#F8F6FF'}
                      onMouseLeave={e => e.currentTarget.style.background = 'none'}
                    >
                      <Icon size={15} weight="duotone" color="#3D3670" />
                      {label}
                    </button>
                  ))}
                </div>

                <div style={{ borderTop: '1px solid #F0EDFF' }}>
                  <button
                    onClick={() => { setDropdownOpen(false); setShowLogout(true); }}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: 9,
                      padding: '9px 14px', background: 'none', border: 'none',
                      cursor: 'pointer', fontSize: 12.5, color: '#EF4444', fontWeight: 600,
                      fontFamily: 'Inter, sans-serif', textAlign: 'left', transition: 'background 0.12s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = '#FFF5F5'}
                    onMouseLeave={e => e.currentTarget.style.background = 'none'}
                  >
                    <SignOut size={15} weight="duotone" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
