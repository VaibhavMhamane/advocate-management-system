import { X, Trash } from '@phosphor-icons/react';
import { createPortal } from 'react-dom';

/* ══════════════════════════════════════════════════════════════
   CONFIRM DIALOG
   Usage: <ConfirmDialog open={bool} onCancel={fn} onConfirm={fn}
            title="Delete?" message="This cannot be undone." />
   ══════════════════════════════════════════════════════════════ */
export const ConfirmDialog = ({ open, onCancel, onConfirm, title = 'Are you sure?', message = 'This action cannot be undone.', confirmLabel = 'Delete', loading = false }) => {
  if (!open) return null;
  return createPortal(
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(15,12,40,0.55)', backdropFilter: 'blur(5px)',
    }}>
      <div className="anim-scale-in" style={{
        background: 'white', borderRadius: 20,
        boxShadow: '0 20px 60px rgba(30,27,75,0.2)',
        border: '1.5px solid rgba(30,27,75,0.1)',
        width: 360, padding: '28px 28px 24px',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: '50%',
          background: '#FEE2E2', display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 16, border: '2px solid #FECACA',
        }}>
          <Trash size={24} color="#DC2626" weight="duotone" />
        </div>
        <h3 style={{ fontSize: 16, fontWeight: 800, color: '#1E1B4B', marginBottom: 8, textAlign: 'center' }}>{title}</h3>
        <p style={{ fontSize: 13.5, color: '#7C6FA0', textAlign: 'center', lineHeight: 1.6, marginBottom: 24 }}>{message}</p>
        <div style={{ display: 'flex', gap: 10, width: '100%' }}>
          <button onClick={onCancel} disabled={loading} style={{
            flex: 1, padding: '11px', borderRadius: 12,
            border: '1.5px solid rgba(30,27,75,0.12)', background: 'white',
            cursor: 'pointer', fontSize: 13.5, fontWeight: 700,
            color: '#1E1B4B', fontFamily: 'Inter,sans-serif', transition: 'all 0.15s',
          }}
            onMouseEnter={e => e.currentTarget.style.background = '#F4F6FA'}
            onMouseLeave={e => e.currentTarget.style.background = 'white'}
          >Cancel</button>
          <button onClick={onConfirm} disabled={loading} style={{
            flex: 1, padding: '11px', borderRadius: 12, border: 'none',
            background: '#DC2626', cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: 13.5, fontWeight: 700, color: 'white',
            fontFamily: 'Inter,sans-serif',
            boxShadow: '0 4px 14px rgba(220,38,38,0.3)', transition: 'all 0.15s',
            opacity: loading ? 0.65 : 1,
          }}
            onMouseEnter={e => { if (!loading) e.currentTarget.style.background = '#B91C1C'; }}
            onMouseLeave={e => { if (!loading) e.currentTarget.style.background = '#DC2626'; }}
          >{loading ? 'Deleting...' : confirmLabel}</button>
        </div>
      </div>
    </div>,
    document.body
  );
};

/* ══════════════════════════════════════════════════════════════
   STAT CARD
   ══════════════════════════════════════════════════════════════ */
export const StatCard = ({ title, value, subtitle, icon: Icon }) => (
  <div className="stat-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
    <div>
      <p style={{ fontSize: 11, fontWeight: 700, color: '#9B8EC4', textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 6 }}>{title}</p>
      <p style={{ fontSize: 28, fontWeight: 900, color: '#1E1B4B', lineHeight: 1, letterSpacing: '-1px' }}>{value}</p>
      {subtitle && <p style={{ fontSize: 11.5, color: '#B0A8D0', marginTop: 4 }}>{subtitle}</p>}
    </div>
    {Icon && (
      <div style={{
        width: 44, height: 44, borderRadius: 12, flexShrink: 0,
        background: '#1A1740',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 4px 14px rgba(26,23,64,0.22)',
      }}>
        <Icon size={20} color="white" weight="duotone" />
      </div>
    )}
  </div>
);

/* ══════════════════════════════════════════════════════════════
   PAGE HEADER
   ══════════════════════════════════════════════════════════════ */
export const PageHeader = ({ title, subtitle, children }) => (
  <div style={{
    display: 'flex', flexWrap: 'wrap', alignItems: 'center',
    justifyContent: 'space-between', gap: 12, marginBottom: 20,
  }}>
    <div>
      <h1 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1E1B4B', letterSpacing: '-0.3px' }}>{title}</h1>
      {subtitle && <p style={{ fontSize: 13, color: '#9B8EC4', marginTop: 3 }}>{subtitle}</p>}
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{children}</div>
  </div>
);

/* ══════════════════════════════════════════════════════════════
   BUTTON
   ══════════════════════════════════════════════════════════════ */
export const Btn = ({ children, variant = 'primary', size = 'md', onClick, type = 'button', disabled = false, style = {} }) => {
  const S = {
    primary:   { background: '#1A1740', color: 'white',    border: 'none',                            boxShadow: '0 3px 12px rgba(26,23,64,0.24)' },
    secondary: { background: 'white',   color: '#1E1B4B',  border: '1.5px solid rgba(30,27,75,0.15)', boxShadow: 'none' },
    danger:    { background: '#DC2626', color: 'white',    border: 'none',                            boxShadow: '0 3px 12px rgba(220,38,38,0.25)' },
    ghost:     { background: 'transparent', color: '#1E1B4B', border: '1.5px solid rgba(30,27,75,0.15)', boxShadow: 'none' },
    success:   { background: '#059669', color: 'white',    border: 'none',                            boxShadow: '0 3px 12px rgba(5,150,105,0.25)' },
  };
  const Z = { sm: { padding: '6px 14px', fontSize: 12 }, md: { padding: '9px 18px', fontSize: 13.5 }, lg: { padding: '12px 24px', fontSize: 15 } };
  return (
    <button type={type} onClick={onClick} disabled={disabled} style={{
      display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 700,
      borderRadius: 11, cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.55 : 1, fontFamily: 'Inter, sans-serif',
      transition: 'all 0.18s', outline: 'none',
      ...S[variant], ...Z[size], ...style,
    }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.transform = 'translateY(-1px)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
    >{children}</button>
  );
};

/* ══════════════════════════════════════════════════════════════
   BADGE
   ══════════════════════════════════════════════════════════════ */
export const Badge = ({ label, color = 'navy' }) => {
  const S = {
    navy:   { background: 'rgba(30,27,75,0.08)',  color: '#1E1B4B' },
    green:  { background: '#ECFDF5', color: '#059669' },
    red:    { background: '#FEF2F2', color: '#DC2626' },
    yellow: { background: '#FFFBEB', color: '#D97706' },
    blue:   { background: 'rgba(30,27,75,0.08)', color: '#1A1740' },
    gray:   { background: '#F3F4F6', color: '#6B7280' },
    pink:   { background: '#FDF2F8', color: '#DB2777' },
    purple: { background: 'rgba(30,27,75,0.08)', color: '#1A1740' },
  };
  return (
    <span style={{
      display: 'inline-block', padding: '3px 10px', borderRadius: 7,
      fontSize: 11.5, fontWeight: 700, textTransform: 'capitalize',
      border: '1px solid transparent',
      ...(S[color] || S.gray),
    }}>{label}</span>
  );
};

/* ══════════════════════════════════════════════════════════════
   CARD
   ══════════════════════════════════════════════════════════════ */
export const Card = ({ children, style = {} }) => (
  <div className="card" style={style}>{children}</div>
);

/* ══════════════════════════════════════════════════════════════
   SPINNER
   ══════════════════════════════════════════════════════════════ */
export const Spinner = () => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 0' }}>
    <div className="spinner" />
  </div>
);

/* ══════════════════════════════════════════════════════════════
   EMPTY STATE
   ══════════════════════════════════════════════════════════════ */
export const EmptyState = ({ message = 'No records found', icon: Icon }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 0', textAlign: 'center' }}>
    {Icon && <Icon size={48} color="rgba(30,27,75,0.15)" weight="duotone" style={{ marginBottom: 14 }} />}
    <p style={{ color: '#B0A8D0', fontSize: 14, fontWeight: 500 }}>{message}</p>
  </div>
);

/* ══════════════════════════════════════════════════════════════
   FORM INPUT
   ══════════════════════════════════════════════════════════════ */
export const FormInput = ({ label, id, error, style = {}, className = '', ...props }) => (
  <div style={style} className={className}>
    {label && <label htmlFor={id} style={{ display: 'block', fontSize: 12.5, fontWeight: 700, color: '#1E1B4B', marginBottom: 6, letterSpacing: 0.1 }}>{label}</label>}
    <input id={id} style={{
      width: '100%', padding: '10px 13px',
      border: `1.5px solid ${error ? '#FCA5A5' : 'rgba(30,27,75,0.15)'}`,
      borderRadius: 11, fontSize: 13.5, color: '#1E1B4B',
      background: error ? '#FFF5F5' : '#FAFAFE',
      fontFamily: 'Inter, sans-serif', outline: 'none',
      transition: 'all 0.18s', boxSizing: 'border-box',
    }}
      onFocus={e => { e.target.style.borderColor = '#1E1B4B'; e.target.style.boxShadow = '0 0 0 3px rgba(30,27,75,0.07)'; e.target.style.background = '#fff'; }}
      onBlur={e => { e.target.style.borderColor = error ? '#FCA5A5' : 'rgba(30,27,75,0.15)'; e.target.style.boxShadow = 'none'; e.target.style.background = error ? '#FFF5F5' : '#FAFAFE'; }}
      {...props}
    />
    {error && <p style={{ marginTop: 4, fontSize: 12, color: '#EF4444' }}>{error}</p>}
  </div>
);

/* ══════════════════════════════════════════════════════════════
   FORM SELECT
   ══════════════════════════════════════════════════════════════ */
export const FormSelect = ({ label, id, error, children, style = {}, className = '', ...props }) => (
  <div style={style} className={className}>
    {label && <label htmlFor={id} style={{ display: 'block', fontSize: 12.5, fontWeight: 700, color: '#1E1B4B', marginBottom: 6 }}>{label}</label>}
    <select id={id} style={{
      width: '100%', padding: '10px 13px',
      border: `1.5px solid ${error ? '#FCA5A5' : 'rgba(30,27,75,0.15)'}`,
      borderRadius: 11, fontSize: 13.5, color: '#1E1B4B',
      background: '#FAFAFE', fontFamily: 'Inter, sans-serif',
      outline: 'none', cursor: 'pointer', transition: 'all 0.18s',
      boxSizing: 'border-box', appearance: 'auto',
    }}
      onFocus={e => { e.target.style.borderColor = '#1E1B4B'; e.target.style.boxShadow = '0 0 0 3px rgba(30,27,75,0.07)'; }}
      onBlur={e => { e.target.style.borderColor = error ? '#FCA5A5' : 'rgba(30,27,75,0.15)'; e.target.style.boxShadow = 'none'; }}
      {...props}
    >{children}</select>
    {error && <p style={{ marginTop: 4, fontSize: 12, color: '#EF4444' }}>{error}</p>}
  </div>
);

/* ══════════════════════════════════════════════════════════════
   FORM TEXTAREA
   ══════════════════════════════════════════════════════════════ */
export const FormTextarea = ({ label, id, error, style = {}, className = '', ...props }) => (
  <div style={style} className={className}>
    {label && <label htmlFor={id} style={{ display: 'block', fontSize: 12.5, fontWeight: 700, color: '#1E1B4B', marginBottom: 6 }}>{label}</label>}
    <textarea id={id} rows={3} style={{
      width: '100%', padding: '10px 13px',
      border: `1.5px solid ${error ? '#FCA5A5' : 'rgba(30,27,75,0.15)'}`,
      borderRadius: 11, fontSize: 13.5, color: '#1E1B4B',
      background: '#FAFAFE', fontFamily: 'Inter, sans-serif',
      outline: 'none', resize: 'vertical', transition: 'all 0.18s', boxSizing: 'border-box',
    }}
      onFocus={e => { e.target.style.borderColor = '#1E1B4B'; e.target.style.boxShadow = '0 0 0 3px rgba(30,27,75,0.07)'; e.target.style.background = '#fff'; }}
      onBlur={e => { e.target.style.borderColor = error ? '#FCA5A5' : 'rgba(30,27,75,0.15)'; e.target.style.boxShadow = 'none'; e.target.style.background = '#FAFAFE'; }}
      {...props}
    />
    {error && <p style={{ marginTop: 4, fontSize: 12, color: '#EF4444' }}>{error}</p>}
  </div>
);

/* ══════════════════════════════════════════════════════════════
   MODAL
   ══════════════════════════════════════════════════════════════ */
export const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  if (!isOpen) return null;
  const maxW = { sm: 420, md: 560, lg: 740, xl: 960 };
  return createPortal(
    /* Scrollable overlay — modal title always stays visible even on short screens */
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        overflowY: 'auto',
        background: 'rgba(15,12,40,0.5)', backdropFilter: 'blur(5px)',
      }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{
        display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
        minHeight: '100dvh', padding: '72px 16px 24px',
      }}>
        <div className="anim-scale-in" style={{
          background: 'white', borderRadius: 20,
          boxShadow: '0 20px 60px rgba(30,27,75,0.18)',
          width: '100%', maxWidth: maxW[size] || 560,
          display: 'flex', flexDirection: 'column',
          maxHeight: 'calc(100dvh - 96px)',
          border: '1.5px solid rgba(30,27,75,0.1)',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '18px 22px', borderBottom: '1px solid rgba(30,27,75,0.07)',
            position: 'sticky', top: 0, background: 'white', borderRadius: '20px 20px 0 0', zIndex: 1,
          }}>
            <h2 style={{ fontSize: 16, fontWeight: 800, color: '#1E1B4B' }}>{title}</h2>
            <button onClick={onClose} style={{
              background: 'rgba(30,27,75,0.06)', border: 'none', cursor: 'pointer',
              width: 30, height: 30, borderRadius: 9, display: 'flex',
              alignItems: 'center', justifyContent: 'center', color: '#1E1B4B',
              transition: 'all 0.15s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(30,27,75,0.12)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(30,27,75,0.06)'}
            >
              <X size={15} weight="bold" />
            </button>
          </div>
          <div style={{ overflowY: 'auto', flex: 1, minHeight: 0, padding: '20px 22px' }}>{children}</div>
        </div>
      </div>
    </div>,
    document.body
  );
};

/* ══════════════════════════════════════════════════════════════
   DATA TABLE
   ══════════════════════════════════════════════════════════════ */
export const DataTable = ({ columns, data, loading, emptyMessage }) => {
  if (loading) return <Spinner />;
  if (!data?.length) return <EmptyState message={emptyMessage || 'No records found'} />;
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
        <thead>
          <tr style={{ background: 'rgba(30,27,75,0.03)', borderBottom: '1.5px solid rgba(30,27,75,0.08)' }}>
            {columns.map(col => (
              <th key={col.key} style={{
                padding: '11px 16px', textAlign: 'left',
                fontWeight: 700, fontSize: 11, textTransform: 'uppercase',
                letterSpacing: 0.7, color: '#7C6FA0', whiteSpace: 'nowrap',
              }}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={row.id || i}
              style={{ borderBottom: '1px solid rgba(30,27,75,0.05)', transition: 'background 0.13s' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(30,27,75,0.02)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {columns.map(col => (
                <td key={col.key} style={{ padding: '11px 16px', color: '#3D3670', whiteSpace: 'nowrap' }}>
                  {col.render ? col.render(row, i) : row[col.key] ?? '—'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════
   FORM HELPERS
   ══════════════════════════════════════════════════════════════ */
export const FormGrid = ({ children, cols = 2, className = '', style = {} }) => (
  <div className={`grid-responsive-${cols} ${className}`} style={style}>{children}</div>
);
export const ColSpan2 = ({ children, className = '', style = {} }) => (
  <div className={`col-span-2 ${className}`} style={style}>{children}</div>
);
