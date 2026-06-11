import { useEffect, useRef, useState } from 'react';
import {
  UserCircle, Users, Phone, Briefcase, Clock, CheckCircle,
  UserGear, ClipboardText, Plus, Check, Trash,
  CaretLeft, CaretRight, CaretDown, SignOut
} from '@phosphor-icons/react';
import { Spinner, Btn, ConfirmDialog } from '../components/ui/index.jsx';
import api from '../services/api';
import toast from 'react-hot-toast';
import { format, getDaysInMonth, startOfMonth, getDay, addMonths, subMonths } from 'date-fns';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const NOW = new Date();
const YEARS = Array.from({ length: 20 }, (_, i) => NOW.getFullYear() - 5 + i);

/* ── Custom Dropdown ──────────────────────────────────────────── */
const CustomSelect = ({ value, options, onChange }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);
  const selected = options.find(o => o.value === value);
  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button onClick={() => setOpen(o => !o)} style={{
        display: 'flex', alignItems: 'center', gap: 5,
        padding: '4px 10px', borderRadius: 8,
        border: '1.5px solid rgba(30,27,75,0.15)', background: open ? '#1A1740' : 'white',
        color: open ? 'white' : '#1E1B4B', cursor: 'pointer',
        fontSize: 12, fontWeight: 700, fontFamily: 'Inter,sans-serif', transition: 'all 0.18s',
      }}>
        {selected?.label}
        <CaretDown size={10} weight="bold" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.18s' }} />
      </button>
      {open && (
        <div className="anim-drop-in" style={{
          position: 'absolute', top: 'calc(100% + 4px)', left: 0, zIndex: 50,
          background: 'white', borderRadius: 12, border: '1.5px solid rgba(30,27,75,0.12)',
          boxShadow: '0 8px 24px rgba(30,27,75,0.12)',
          minWidth: 130, maxHeight: 200, overflowY: 'auto',
          scrollbarWidth: 'thin',
        }}>
          {options.map(o => (
            <div key={o.value} onClick={() => { onChange(o.value); setOpen(false); }} style={{
              padding: '8px 14px', fontSize: 12.5, cursor: 'pointer', fontWeight: o.value === value ? 700 : 400,
              color: o.value === value ? 'white' : '#1E1B4B',
              background: o.value === value ? '#1A1740' : 'transparent',
              transition: 'all 0.1s',
            }}
              onMouseEnter={e => { if (o.value !== value) e.currentTarget.style.background = 'rgba(30,27,75,0.05)'; }}
              onMouseLeave={e => { if (o.value !== value) e.currentTarget.style.background = 'transparent'; }}
            >{o.label}</div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ── Stat Card ─────────────────────────────────────────────────── */
const StatCard = ({ title, value, icon: Icon }) => (
  <div style={{
    background: 'white', borderRadius: 14, padding: '14px 16px',
    border: '1.5px solid rgba(30,27,75,0.1)',
    boxShadow: '0 1px 4px rgba(30,27,75,0.05)',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    gap: 12, transition: 'all 0.22s', cursor: 'default',
  }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(30,27,75,0.12)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 1px 4px rgba(30,27,75,0.05)'; }}
  >
    <div style={{ minWidth: 0 }}>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: '#9B8EC4', textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 5, whiteSpace: 'nowrap' }}>{title}</p>
      <p style={{ fontSize: 26, fontWeight: 900, color: '#1E1B4B', lineHeight: 1, letterSpacing: '-1px' }}>{value}</p>
    </div>
    <div style={{
      width: 42, height: 42, borderRadius: 11, background: '#1A1740', flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: '0 4px 12px rgba(26,23,64,0.22)',
    }}>
      <Icon size={20} color="white" weight="duotone" />
    </div>
  </div>
);

/* ── Dashboard ────────────────────────────────────────────────── */
const Dashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [todoTab, setTodoTab] = useState('incomplete');
  const [loadingStats, setLoadingStats] = useState(true);
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const todayDate = new Date();
  const isToday = (d) => d && d === todayDate.getDate() && calendarDate.getMonth() === todayDate.getMonth() && calendarDate.getFullYear() === todayDate.getFullYear();
  const calMonth  = calendarDate.getMonth();
  const calYear   = calendarDate.getFullYear();
  const calDays   = [...Array(getDay(startOfMonth(calendarDate))).fill(null), ...Array.from({ length: getDaysInMonth(calendarDate) }, (_, i) => i + 1)];
  const filteredTodos = todos.filter(t => todoTab === 'incomplete' ? !t.is_completed : t.is_completed);

  const loadStats = async () => {
    try { const { data } = await api.get('/dashboard/stats'); setStats(data); }
    catch { setStats({ clients: 0, lawyers: 0, contacts: 0, runningCases: 0, waitingCases: 0, closedCases: 0, staff: 0, pendingTasks: 0 }); }
    finally { setLoadingStats(false); }
  };
  const loadTodos = async () => {
    try { const { data } = await api.get('/todos'); setTodos(data); }
    catch { setTodos([]); }
  };

  useEffect(() => { loadStats(); loadTodos(); }, []);
  const addTodo = async (e) => {
    e.preventDefault(); if (!newTodo.trim()) return;
    try {
      const { data } = await api.post('/todos', { title: newTodo.trim() });
      setTodos(prev => [data.data, ...prev]); setNewTodo('');
      toast.success('Task added!');
    } catch { toast.error('Failed to add task'); }
  };
  const toggleTodo = async (id) => {
    try {
      await api.put(`/todos/${id}/toggle`);
      setTodos(prev => prev.map(t => t.id === id ? { ...t, is_completed: !t.is_completed } : t));
    } catch { toast.error('Failed to update'); }
  };
  const deleteTodo = async () => {
    try { await api.delete(`/todos/${deleteId}`); setTodos(prev => prev.filter(t => t.id !== deleteId)); toast.success('Task deleted'); }
    catch { toast.error('Failed to delete'); }
    finally { setDeleteId(null); }
  };
  const handleLogout = () => { logout(); toast.success('Signed out successfully'); navigate('/login'); };

  const row1 = stats ? [
    { title: 'Clients',       value: stats.clients,      icon: UserCircle },
    { title: 'Lawyers',       value: stats.lawyers,      icon: Users },
    { title: 'Contacts',      value: stats.contacts,     icon: Phone },
    { title: 'Running Cases', value: stats.runningCases, icon: Briefcase },
  ] : [];
  const row2 = stats ? [
    { title: 'Waiting Cases', value: stats.waitingCases, icon: Clock },
    { title: 'Closed Cases',  value: stats.closedCases,  icon: CheckCircle },
    { title: 'Staff',         value: stats.staff,        icon: UserGear },
    { title: 'Pending Tasks', value: stats.pendingTasks, icon: ClipboardText },
  ] : [];

  return (
    <div>
      {/* Confirm Dialogs */}
      <ConfirmDialog open={deleteId !== null} title="Delete Task?" message="This task will be permanently removed." onCancel={() => setDeleteId(null)} onConfirm={deleteTodo} />
      <ConfirmDialog open={confirmLogout} title="Sign Out?" message="Are you sure you want to sign out of Advocate Management System?" onCancel={() => setConfirmLogout(false)} onConfirm={handleLogout} confirmLabel="Sign Out" />

      {/* ── Banner ── */}
      <div style={{
        background: 'linear-gradient(135deg, #312E81 0%, #3730A3 60%, #4F46E5 100%)',
        borderRadius: 16, padding: '16px 22px', marginBottom: 20,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'relative', overflow: 'hidden',
        border: '1.5px solid rgba(255,255,255,0.06)',
        flexWrap: 'wrap', gap: 12,
      }}>
        <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.03)' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: '1.3rem', fontWeight: 900, color: 'white', letterSpacing: '-0.5px', lineHeight: 1 }}>Dashboard</h1>
          <p style={{ fontSize: 12, color: 'rgba(196,181,253,0.9)', marginTop: 5 }}>{format(new Date(), 'EEEE, MMMM d, yyyy')}</p>
        </div>
        <button onClick={() => setConfirmLogout(true)} style={{
          display: 'flex', alignItems: 'center', gap: 7,
          background: 'rgba(255,255,255,0.1)', border: '1.5px solid rgba(255,255,255,0.2)',
          borderRadius: 10, padding: '7px 14px', color: 'white',
          cursor: 'pointer', fontSize: 12.5, fontWeight: 700,
          fontFamily: 'Inter,sans-serif', transition: 'all 0.18s',
          backdropFilter: 'blur(8px)',
        }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
        >
          <SignOut size={14} weight="duotone" />
          Sign Out
        </button>
      </div>

      {/* ── Quick Summary ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <p style={{ fontSize: 10.5, fontWeight: 800, color: '#1E1B4B', textTransform: 'uppercase', letterSpacing: 1, whiteSpace: 'nowrap' }}>Quick Summary</p>
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, rgba(30,27,75,0.15), transparent)' }} />
      </div>

      {/* ── Stat Cards ── */}
      {loadingStats ? <Spinner /> : (
        <div className="stagger anim-fade-up">
          <div className="grid-responsive-4" style={{ marginBottom: 11 }}>
            {row1.map(c => <StatCard key={c.title} {...c} />)}
          </div>
          <div className="grid-responsive-4" style={{ marginBottom: 20 }}>
            {row2.map(c => <StatCard key={c.title} {...c} />)}
          </div>
        </div>
      )}

      {/* ── Calendar + Todo ── */}
      <div className="grid-responsive-2" style={{ gap: 16 }}>

        {/* Calendar */}
        <div style={{ background: 'white', borderRadius: 14, border: '1.5px solid rgba(30,27,75,0.1)', boxShadow: '0 1px 4px rgba(30,27,75,0.05)', overflow: 'hidden' }}>
          {/* Header */}
          <div style={{ padding: '12px 14px', borderBottom: '1px solid rgba(30,27,75,0.07)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <h3 style={{ fontSize: 13.5, fontWeight: 800, color: '#1E1B4B' }}>Calendar</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                {/* Prev */}
                <button onClick={() => setCalendarDate(d => subMonths(d, 1))} style={{ width: 26, height: 26, borderRadius: 7, border: '1.5px solid rgba(30,27,75,0.12)', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1E1B4B', transition: 'all 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(30,27,75,0.06)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'white'}
                ><CaretLeft size={11} weight="bold" /></button>

                {/* Month custom dropdown */}
                <CustomSelect
                  value={calMonth}
                  options={MONTHS.map((m, i) => ({ value: i, label: m }))}
                  onChange={v => setCalendarDate(d => { const nd = new Date(d); nd.setMonth(v); return nd; })}
                />

                {/* Year custom dropdown */}
                <CustomSelect
                  value={calYear}
                  options={YEARS.map(y => ({ value: y, label: String(y) }))}
                  onChange={v => setCalendarDate(d => { const nd = new Date(d); nd.setFullYear(v); return nd; })}
                />

                {/* Next */}
                <button onClick={() => setCalendarDate(d => addMonths(d, 1))} style={{ width: 26, height: 26, borderRadius: 7, border: '1.5px solid rgba(30,27,75,0.12)', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1E1B4B', transition: 'all 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(30,27,75,0.06)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'white'}
                ><CaretRight size={11} weight="bold" /></button>

                {/* Today */}
                <button onClick={() => setCalendarDate(new Date())} style={{ padding: '3px 10px', borderRadius: 7, border: '1.5px solid rgba(30,27,75,0.12)', fontSize: 11, fontWeight: 700, color: '#1E1B4B', background: 'white', cursor: 'pointer', fontFamily: 'Inter,sans-serif', transition: 'all 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(30,27,75,0.06)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'white'}
                >Today</button>
              </div>
            </div>
          </div>
          {/* Grid */}
          <div style={{ padding: '10px 12px 14px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: 4 }}>
              {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
                <div key={d} style={{ textAlign: 'center', fontSize: 10.5, fontWeight: 700, color: '#9B8EC4', paddingBottom: 4 }}>{d}</div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2 }}>
              {calDays.map((day, idx) => (
                <div key={idx} style={{
                  aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12.5, borderRadius: 8, cursor: day ? 'pointer' : 'default',
                  fontWeight: isToday(day) ? 800 : 400,
                  background: isToday(day) ? '#1A1740' : 'transparent',
                  color: isToday(day) ? 'white' : day ? '#1E1B4B' : 'transparent',
                  boxShadow: isToday(day) ? '0 3px 10px rgba(26,23,64,0.24)' : 'none',
                  transition: 'all 0.12s',
                }}
                  onMouseEnter={e => { if (day && !isToday(day)) e.currentTarget.style.background = 'rgba(30,27,75,0.06)'; }}
                  onMouseLeave={e => { if (day && !isToday(day)) e.currentTarget.style.background = 'transparent'; }}
                >{day}</div>
              ))}
            </div>
          </div>
        </div>

        {/* To Do */}
        <div style={{ background: 'white', borderRadius: 14, border: '1.5px solid rgba(30,27,75,0.1)', boxShadow: '0 1px 4px rgba(30,27,75,0.05)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '12px 14px', borderBottom: '1px solid rgba(30,27,75,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: 13.5, fontWeight: 800, color: '#1E1B4B', whiteSpace: 'nowrap' }}>To Do List</h3>
            <form onSubmit={addTodo} style={{ display: 'flex', gap: 6, flex: 1, justifySelf: 'flex-end', justifyContent: 'flex-end', minWidth: 0, marginLeft: 12 }}>
              <input value={newTodo} onChange={e => setNewTodo(e.target.value)} placeholder="New task..." style={{
                padding: '6px 11px', fontSize: 12, flex: 1, minWidth: 0, maxWidth: 130,
                border: '1.5px solid rgba(30,27,75,0.15)', borderRadius: 9,
                background: '#FAFAFE', fontFamily: 'Inter, sans-serif', outline: 'none', color: '#1E1B4B', transition: 'all 0.15s',
              }}
                onFocus={e => { e.target.style.borderColor = '#1E1B4B'; e.target.style.boxShadow = '0 0 0 3px rgba(30,27,75,0.07)'; }}
                onBlur={e => { e.target.style.borderColor = 'rgba(30,27,75,0.15)'; e.target.style.boxShadow = 'none'; }}
              />
              <Btn type="submit" size="sm"><Plus size={12} weight="bold" /> Add</Btn>
            </form>
          </div>

          <div style={{ display: 'flex', gap: 6, padding: '10px 14px 8px' }}>
            {['incomplete', 'completed'].map(tab => (
              <button key={tab} onClick={() => setTodoTab(tab)} style={{
                padding: '4px 13px', borderRadius: 8, fontSize: 11.5, fontWeight: 700,
                border: `1.5px solid ${todoTab === tab ? '#1A1740' : 'rgba(30,27,75,0.12)'}`,
                cursor: 'pointer', textTransform: 'capitalize', fontFamily: 'Inter, sans-serif', transition: 'all 0.15s',
                background: todoTab === tab ? '#1A1740' : 'white',
                color: todoTab === tab ? 'white' : '#7C6FA0',
              }}>
                {tab} ({tab === 'incomplete' ? todos.filter(t => !t.is_completed).length : todos.filter(t => t.is_completed).length})
              </button>
            ))}
          </div>

          <div style={{ flex: 1, overflowY: 'auto', maxHeight: 240, padding: '0 14px 12px', display: 'flex', flexDirection: 'column', gap: 6, scrollbarWidth: 'thin' }}>
            {filteredTodos.length === 0
              ? <p style={{ textAlign: 'center', color: '#C4B8E0', fontSize: 12.5, padding: '20px 0' }}>No {todoTab} tasks</p>
              : filteredTodos.map(todo => (
                <div key={todo.id} className="anim-fade-up" style={{
                  display: 'flex', alignItems: 'center', gap: 9, padding: '8px 10px',
                  borderRadius: 9, border: `1.5px solid ${todo.is_completed ? 'rgba(5,150,105,0.2)' : 'rgba(30,27,75,0.1)'}`,
                  background: todo.is_completed ? '#F0FDF4' : '#FDFCFF',
                }}>
                  <button onClick={() => toggleTodo(todo.id)} style={{
                    width: 20, height: 20, borderRadius: '50%', flexShrink: 0,
                    border: `2px solid ${todo.is_completed ? '#059669' : 'rgba(30,27,75,0.25)'}`,
                    background: todo.is_completed ? '#059669' : 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', transition: 'all 0.2s',
                  }}>
                    {todo.is_completed && <Check size={10} color="white" weight="bold" />}
                  </button>
                  <span style={{ flex: 1, fontSize: 12.5, fontWeight: 500, color: todo.is_completed ? '#9B8EC4' : '#1E1B4B', textDecoration: todo.is_completed ? 'line-through' : 'none' }}>
                    {todo.title}
                  </span>
                  <button onClick={() => setDeleteId(todo.id)} style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'rgba(30,27,75,0.25)', padding: 3, borderRadius: 6, display: 'flex', transition: 'all 0.15s',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#DC2626'; e.currentTarget.style.background = '#FEF2F2'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = 'rgba(30,27,75,0.25)'; e.currentTarget.style.background = 'none'; }}
                  >
                    <Trash size={13} weight="duotone" />
                  </button>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
