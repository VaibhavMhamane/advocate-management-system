import { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  SquaresFour, Users, UserCircle, Briefcase, Scales, ListBullets,
  CalendarBlank, Buildings, CalendarCheck, ClipboardText, CheckSquare,
  UserGear, Clock, CaretDown, Gavel, SignOut
} from '@phosphor-icons/react';
import { useAuth } from '../../context/AuthContext';
import { ConfirmDialog } from '../ui/index.jsx';
import toast from 'react-hot-toast';

const navItems = [
  { label: 'Dashboard', path: '/', icon: SquaresFour, exact: true },
  { label: 'Contact', icon: Users, children: [{ label: 'All Contacts', path: '/contacts' }, { label: 'Add Contact', path: '/contacts/add' }] },
  { label: 'Client', icon: UserCircle, children: [{ label: 'All Clients', path: '/clients' }, { label: 'Add Client', path: '/clients/add' }] },
  { label: 'Case', icon: Briefcase, children: [{ label: 'All Cases', path: '/cases' }, { label: 'Add Case', path: '/cases/add' }] },
  { label: 'Opposite Lawyer', path: '/opposite-lawyers', icon: Scales },
  { label: 'Lobbying List', path: '/lobbying', icon: ListBullets },
  { label: 'Put Up Date List', path: '/hearings', icon: CalendarBlank },
  { label: 'Court', icon: Buildings, children: [{ label: 'All Courts', path: '/courts' }, { label: 'Add Court', path: '/courts/add' }] },
  { label: 'Appointment', path: '/appointments', icon: CalendarCheck },
  { label: 'Task', icon: ClipboardText, children: [{ label: 'All Tasks', path: '/tasks' }, { label: 'Add Task', path: '/tasks/add' }] },
  { label: 'To Do List', path: '/todos', icon: CheckSquare },
  { label: 'Human Resource', icon: UserGear, children: [{ label: 'All Staff', path: '/hr' }, { label: 'Add Staff', path: '/hr/add' }] },
  { label: 'Leave', icon: Clock, children: [{ label: 'All Leaves', path: '/leaves' }, { label: 'Apply Leave', path: '/leaves/apply' }] },
];

const Sidebar = ({ isOpen, setIsOpen }) => {
  const [openMenus, setOpenMenus] = useState({});
  const [confirmLogout, setConfirmLogout] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const toggleMenu = (label) => setOpenMenus(prev => ({ ...prev, [label]: !prev[label] }));
  const isParentActive = (children) => children?.some(c => location.pathname === c.path || location.pathname.startsWith(c.path + '/'));

  const handleLogout = () => {
    logout();
    toast.success('Signed out successfully');
    navigate('/login');
  };

  return (
    <>
      <ConfirmDialog
        open={confirmLogout}
        title="Sign Out?"
        message="Are you sure you want to sign out of Advocate Management System?"
        onCancel={() => setConfirmLogout(false)}
        onConfirm={handleLogout}
        confirmLabel="Sign Out"
      />
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="lg-hide-flex"
          style={{
            position: 'fixed', inset: 0, zIndex: 29,
            background: 'rgba(15, 12, 40, 0.4)',
          }}
        />
      )}

      <aside style={{
        position: 'fixed',
        top: 0, left: 0,
        width: 248,
        height: '100vh',
        background: 'linear-gradient(180deg, #1A1740 0%, #141130 100%)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 30,
        transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform 0.28s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: '4px 0 32px rgba(0,0,0,0.35)',
        overflow: 'hidden',
      }}
        className={`sidebar-desktop ${isOpen ? 'sidebar-open' : 'sidebar-closed'}`}
      >

        {/* ── Logo Header ── */}
        <div style={{
          padding: '20px 18px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          flexShrink: 0,
        }}>
          <div style={{
            width: 42, height: 42, borderRadius: 12,
            background: '#1A1740',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
            boxShadow: '0 4px 14px rgba(0,0,0,0.22)',
          }}>
            <Gavel size={24} color="white" weight="duotone" />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 900, letterSpacing: 1.5, color: '#FFFFFF', lineHeight: 1 }}>ADVOCATE</div>
            <div style={{ fontSize: 10.5, color: '#8B80C8', marginTop: 4, fontWeight: 500 }}>Management System</div>
          </div>
        </div>

        {/* ── Navigation ── */}
        <nav style={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          padding: '12px 10px',
          /* Custom scrollbar */
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(255,255,255,0.25) transparent',
        }}>
          {navItems.map((item) => {
            const Icon = item.icon;

            if (item.children) {
              const parentActive = isParentActive(item.children);
              const expanded = openMenus[item.label] !== undefined
                ? openMenus[item.label]
                : parentActive;

              return (
                <div key={item.label} style={{ marginBottom: 2 }}>
                  {/* Parent button */}
                  <button
                    onClick={() => toggleMenu(item.label)}
                    style={{
                      width: '100%',
                      display: 'flex', alignItems: 'center', gap: 11,
                      padding: '10px 12px',
                      borderRadius: 12,
                      border: 'none', cursor: 'pointer',
                      background: parentActive ? 'rgba(255,255,255,0.1)' : 'transparent',
                      color: parentActive ? '#FFFFFF' : 'rgba(255,255,255,0.6)',
                      fontSize: 13.5, fontWeight: parentActive ? 600 : 500,
                      fontFamily: 'Inter, sans-serif',
                      textAlign: 'left',
                      transition: 'all 0.18s ease',
                    }}
                    onMouseEnter={e => {
                      if (!parentActive) {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                        e.currentTarget.style.color = 'rgba(255,255,255,0.9)';
                      }
                    }}
                    onMouseLeave={e => {
                      if (!parentActive) {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
                      }
                    }}
                  >
                    <Icon
                      size={18}
                      weight={parentActive ? 'fill' : 'duotone'}
                      color={parentActive ? '#FFFFFF' : 'rgba(255,255,255,0.5)'}
                      style={{ flexShrink: 0 }}
                    />
                    <span style={{ flex: 1 }}>{item.label}</span>
                    <CaretDown
                      size={12}
                      weight="bold"
                      style={{
                        flexShrink: 0,
                        transform: expanded ? 'rotate(0deg)' : 'rotate(-90deg)',
                        transition: 'transform 0.2s ease',
                        color: 'rgba(255,255,255,0.3)',
                      }}
                    />
                  </button>

                  {/* Children */}
                  {expanded && (
                    <div style={{ marginLeft: 16, marginTop: 2, marginBottom: 4 }}>
                      {item.children.map(child => {
                        const childActive = location.pathname === child.path;
                        return (
                          <NavLink
                            key={child.path}
                            to={child.path}
                            end
                            style={{
                              display: 'flex', alignItems: 'center', gap: 10,
                              padding: '8px 12px',
                              borderRadius: 10,
                              fontSize: 12.5, fontWeight: childActive ? 700 : 400,
                              color: childActive ? '#FFFFFF' : 'rgba(255,255,255,0.45)',
                              background: childActive
                                ? 'rgba(255,255,255,0.14)'
                                : 'transparent',
                              textDecoration: 'none',
                              marginBottom: 2,
                              boxShadow: 'none',
                              transition: 'all 0.15s ease',
                            }}
                            onMouseEnter={e => {
                              if (!childActive) {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                                e.currentTarget.style.color = 'rgba(255,255,255,0.8)';
                              }
                            }}
                            onMouseLeave={e => {
                              if (!childActive) {
                                e.currentTarget.style.background = 'transparent';
                                e.currentTarget.style.color = 'rgba(255,255,255,0.45)';
                              }
                            }}
                          >
                            <span style={{
                              width: 5, height: 5, borderRadius: '50%', flexShrink: 0,
                              background: childActive ? 'white' : 'rgba(255,255,255,0.3)',
                            }} />
                            {child.label}
                          </NavLink>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            // Single nav item
            const isActive = item.exact ? location.pathname === '/' : location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.exact}
                style={{
                  display: 'flex', alignItems: 'center', gap: 11,
                  padding: '10px 12px',
                  borderRadius: 12,
                  fontSize: 13.5, fontWeight: isActive ? 700 : 500,
                  color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.6)',
                  background: isActive
                    ? 'rgba(255,255,255,0.12)'
                    : 'transparent',
                  textDecoration: 'none',
                  marginBottom: 2,
                  boxShadow: 'none',
                  transition: 'all 0.18s ease',
                }}
                onMouseEnter={e => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.9)';
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
                  }
                }}
              >
                <Icon
                  size={18}
                  weight={isActive ? 'fill' : 'duotone'}
                  color={isActive ? '#FFFFFF' : 'rgba(255,255,255,0.5)'}
                  style={{ flexShrink: 0 }}
                />
                <span style={{ flex: 1 }}>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* ── Footer — Logout ── */}
        <div style={{ padding: '12px 14px', borderTop: '1px solid rgba(255,255,255,0.06)', flexShrink: 0 }}>
          <button
            onClick={() => setConfirmLogout(true)}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 13px', borderRadius: 11,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              cursor: 'pointer', fontFamily: 'Inter,sans-serif',
              fontSize: 13.5, fontWeight: 600, color: 'rgba(255,255,255,0.55)',
              transition: 'all 0.18s', textAlign: 'left',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(220,38,38,0.14)'; e.currentTarget.style.color = '#FCA5A5'; e.currentTarget.style.borderColor = 'rgba(220,38,38,0.25)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
          >
            <SignOut size={17} weight="duotone" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
