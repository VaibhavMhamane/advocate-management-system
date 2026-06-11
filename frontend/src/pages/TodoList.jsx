import { useState } from 'react';
import { Plus, Check, Trash, CheckSquare } from '@phosphor-icons/react';
import { PageHeader, Btn, ConfirmDialog } from '../components/ui/index.jsx';
import { useCRUD } from '../hooks/useCRUD.js';
import api from '../services/api';
import toast from 'react-hot-toast';

const TodoList = () => {
  const { items, loading, deleting, deleteItem, loadItems } = useCRUD('/todos');
  const [newTodo, setNewTodo] = useState('');
  const [adding, setAdding] = useState(false);
  const [filter, setFilter] = useState('all');
  const [deleteId, setDeleteId] = useState(null);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    setAdding(true);
    try {
      await api.post('/todos', { title: newTodo.trim() });
      setNewTodo('');
      await loadItems();
      toast.success('Task added!');
    } catch { toast.error('Failed'); }
    finally { setAdding(false); }
  };

  const toggleTodo = async (id) => {
    try { await api.put(`/todos/${id}/toggle`); await loadItems(); }
    catch { toast.error('Failed'); }
  };

  const filtered = items.filter(t => {
    if (filter === 'pending') return !t.is_completed;
    if (filter === 'done') return t.is_completed;
    return true;
  });

  const counts = { all: items.length, pending: items.filter(t => !t.is_completed).length, done: items.filter(t => t.is_completed).length };

  return (
    <div>
      <ConfirmDialog open={deleteId !== null} title="Delete Task?" message="This to-do item will be permanently removed." onCancel={() => setDeleteId(null)} onConfirm={async () => { await deleteItem(deleteId); setDeleteId(null); }} loading={deleting} />
      <PageHeader title="To Do List" subtitle="Manage your daily tasks">
        <form onSubmit={addTodo} style={{ display: 'flex', gap: 10, width: '100%', maxWidth: '380px' }}>
          <input
            value={newTodo}
            onChange={e => setNewTodo(e.target.value)}
            placeholder="Type a new task..."
            style={{ padding: '9px 16px', border: '1.5px solid #E8E4FF', borderRadius: 12, fontSize: 13.5, fontFamily: 'Inter,sans-serif', outline: 'none', color: '#1E1B4B', background: 'white', flex: 1, minWidth: 0, boxSizing: 'border-box' }}
            onFocus={e => { e.target.style.borderColor = '#1A1740'; e.target.style.boxShadow = '0 0 0 3px rgba(30,27,75,0.1)'; }}
            onBlur={e => { e.target.style.borderColor = '#E8E4FF'; e.target.style.boxShadow = 'none'; }}
          />
          <Btn type="submit" disabled={adding || !newTodo.trim()}>
            <Plus size={15} weight="bold" /> {adding ? 'Adding...' : 'Add Task'}
          </Btn>
        </form>
      </PageHeader>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {[['all', 'All Tasks'], ['pending', 'Pending'], ['done', 'Completed']].map(([val, label]) => (
          <button key={val} onClick={() => setFilter(val)} style={{
            padding: '8px 20px', borderRadius: 99, fontSize: 13, fontWeight: 700,
            cursor: 'pointer', fontFamily: 'Inter,sans-serif', transition: 'all 0.2s',
            background: filter === val ? '#1A1740' : 'white',
            color: filter === val ? 'white' : '#7C6FA0',
            boxShadow: filter === val ? '0 3px 10px rgba(26,23,64,0.22)' : '0 1px 3px rgba(30,27,75,0.05)',
            border: `1.5px solid ${filter === val ? '#1A1740' : 'rgba(30,27,75,0.1)'}`,
          }}>
            {label} <span style={{ opacity: 0.8, fontSize: 12 }}>({counts[val]})</span>
          </button>
        ))}
      </div>

      {/* Todo List */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40, color: '#B0A8D0' }}>Loading...</div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <CheckSquare size={52} color="#D1CBFF" weight="duotone" style={{ marginBottom: 16 }} />
          <p style={{ color: '#B0A8D0', fontSize: 14, fontWeight: 500 }}>No tasks here. Add one above!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map(todo => (
            <div key={todo.id} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              background: 'white', borderRadius: 12, padding: '12px 16px',
              border: `1.5px solid ${todo.is_completed ? 'rgba(5,150,105,0.2)' : 'rgba(30,27,75,0.1)'}`,
              boxShadow: '0 1px 4px rgba(30,27,75,0.04)',
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 12px rgba(30,27,75,0.09)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = '0 1px 4px rgba(30,27,75,0.04)'}
            >
              {/* Checkbox */}
              <button onClick={() => toggleTodo(todo.id)} style={{
                width: 26, height: 26, borderRadius: '50%', flexShrink: 0,
                border: `2px solid ${todo.is_completed ? '#059669' : 'rgba(30,27,75,0.2)'}`,
                background: todo.is_completed ? '#059669' : 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: 'all 0.25s',
                boxShadow: todo.is_completed ? '0 2px 8px rgba(5,150,105,0.3)' : 'none',
              }}>
                {todo.is_completed && <Check size={13} color="white" weight="bold" />}
              </button>

              {/* Title */}
              <span style={{
                flex: 1, fontSize: 14, fontWeight: 500,
                color: todo.is_completed ? '#B0A8D0' : '#1E1B4B',
                textDecoration: todo.is_completed ? 'line-through' : 'none',
              }}>
                {todo.title}
              </span>

              {/* Status badge */}
              <span style={{
                padding: '3px 12px', borderRadius: 99, fontSize: 11.5, fontWeight: 700,
                background: todo.is_completed ? '#ECFDF5' : 'rgba(30,27,75,0.06)',
                color: todo.is_completed ? '#059669' : '#1E1B4B',
              }}>
                {todo.is_completed ? 'Done' : 'Pending'}
              </span>

              {/* Delete */}
              <button onClick={() => setDeleteId(todo.id)} style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'rgba(30,27,75,0.25)', padding: '4px 6px', borderRadius: 9, display: 'flex',
                transition: 'all 0.15s',
              }}
                onMouseEnter={e => { e.currentTarget.style.color = '#DC2626'; e.currentTarget.style.background = '#FEF2F2'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(30,27,75,0.25)'; e.currentTarget.style.background = 'none'; }}
              >
                <Trash size={15} weight="duotone" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TodoList;
