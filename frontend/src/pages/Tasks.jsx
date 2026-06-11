import { useEffect, useState } from 'react';
import { Plus, PencilSimple, Trash, MagnifyingGlass } from '@phosphor-icons/react';
import { PageHeader, Btn, Badge, DataTable, Modal, FormInput, FormSelect, FormTextarea, ConfirmDialog } from '../components/ui/index.jsx';
import { useCRUD } from '../hooks/useCRUD.js';
import api from '../services/api';

const priorityColors = { low: 'green', medium: 'yellow', high: 'red', urgent: 'purple' };
const statusColors = { pending: 'yellow', 'in-progress': 'blue', completed: 'green', cancelled: 'gray' };

const Tasks = () => {
  const { items, loading, saving, deleting, saveItem, deleteItem } = useCRUD('/tasks');
  const [staff, setStaff] = useState([]);
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', assigned_to: '', case_id: '', priority: 'medium', status: 'pending', due_date: '' });
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    api.get('/hr').then(r => setStaff(r.data)).catch(() => {});
  }, []);

  const openAdd = () => { setEditing(null); setForm({ title: '', description: '', assigned_to: '', case_id: '', priority: 'medium', status: 'pending', due_date: '' }); setOpen(true); };
  const openEdit = (r) => { setEditing(r); setForm({ title: r.title, description: r.description || '', assigned_to: r.assigned_to || '', case_id: r.case_id || '', priority: r.priority, status: r.status, due_date: r.due_date || '' }); setOpen(true); };
  const handleSave = async (e) => { e.preventDefault(); const ok = await saveItem(form, editing?.id); if (ok) setOpen(false); };

  const filtered = items.filter(t => t.title.toLowerCase().includes(search.toLowerCase()));

  const cols = [
    { key: 'title', label: 'Title', render: r => <span style={{ fontWeight: 600, color: '#1E1B4B' }}>{r.title}</span> },
    { key: 'assignee', label: 'Assigned To', render: r => r.assignee?.name || '—' },
    { key: 'priority', label: 'Priority', render: r => <Badge label={r.priority} color={priorityColors[r.priority]} /> },
    { key: 'status', label: 'Status', render: r => <Badge label={r.status} color={statusColors[r.status]} /> },
    { key: 'due_date', label: 'Due Date', render: r => r.due_date ? <span style={{ color: r.due_date < new Date().toISOString().slice(0,10) ? '#DC2626' : '#1E1B4B', fontWeight: 600, fontSize: 12.5 }}>{r.due_date}</span> : '—' },
    { key: 'actions', label: 'Actions', render: r => (
      <div style={{ display: 'flex', gap: 6 }}>
        <button onClick={() => openEdit(r)} style={{ padding: '5px 8px', borderRadius: 8, background: 'rgba(30,27,75,0.07)', border: '1px solid rgba(30,27,75,0.1)', cursor: 'pointer', color: '#1E1B4B', display: 'flex', transition: 'all 0.15s' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(30,27,75,0.13)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(30,27,75,0.07)'}
        ><PencilSimple size={14} weight="duotone" /></button>
        <button onClick={() => setDeleteId(r.id)} style={{ padding: '5px 8px', borderRadius: 8, background: '#FEF2F2', border: '1px solid #FECACA', cursor: 'pointer', color: '#DC2626', display: 'flex', transition: 'all 0.15s' }}
          onMouseEnter={e => e.currentTarget.style.background = '#FEE2E2'}
          onMouseLeave={e => e.currentTarget.style.background = '#FEF2F2'}
        ><Trash size={14} weight="duotone" /></button>
      </div>
    )},
  ];

  return (
    <div>
      <ConfirmDialog open={deleteId !== null} title="Delete Task?" message="This task will be permanently removed." onCancel={() => setDeleteId(null)} onConfirm={async () => { await deleteItem(deleteId); setDeleteId(null); }} loading={deleting} />
      <PageHeader title="Tasks" subtitle={`${items.length} total tasks`}>
        <Btn onClick={openAdd}><Plus size={16} weight="bold" /> Add Task</Btn>
      </PageHeader>
      <div style={{ background: 'white', borderRadius: 12, border: '1.5px solid rgba(30,27,75,0.1)', padding: '10px 14px', marginBottom: 14 }}>
        <div style={{ position: 'relative', maxWidth: 360 }}>
          <MagnifyingGlass size={14} weight="bold" style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#9B8EC4' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tasks..." style={{ width: '100%', paddingLeft: 33, paddingRight: 13, paddingTop: 8, paddingBottom: 8, border: '1.5px solid rgba(30,27,75,0.12)', borderRadius: 10, fontSize: 13, fontFamily: 'Inter,sans-serif', outline: 'none', color: '#1E1B4B', background: '#FAFAFE', boxSizing: 'border-box' }} />
        </div>
      </div>
      <div style={{ background: 'white', borderRadius: 12, border: '1.5px solid rgba(30,27,75,0.1)', overflow: 'hidden' }}>
        <DataTable columns={cols} data={filtered} loading={loading} emptyMessage="No tasks found." />
      </div>
      <Modal isOpen={open} onClose={() => setOpen(false)} title={editing ? 'Edit Task' : 'Add Task'} size="md">
        <form onSubmit={handleSave}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <FormInput label="Task Title *" id="tk-t" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required placeholder="Task title" />
            <FormSelect label="Assign To" id="tk-a" value={form.assigned_to} onChange={e => setForm(f => ({ ...f, assigned_to: e.target.value }))}>
              <option value="">Select Staff</option>
              {staff.map(s => <option key={s.id} value={s.id}>{s.name} ({s.role})</option>)}
            </FormSelect>
            <div className="grid-responsive-2">
              <FormSelect label="Priority" id="tk-pr" value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}>
                <option value="low">Low</option><option value="medium">Medium</option>
                <option value="high">High</option><option value="urgent">Urgent</option>
              </FormSelect>
              <FormSelect label="Status" id="tk-st" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                <option value="pending">Pending</option><option value="in-progress">In Progress</option>
                <option value="completed">Completed</option><option value="cancelled">Cancelled</option>
              </FormSelect>
            </div>
            <FormInput label="Due Date" id="tk-dd" type="date" value={form.due_date} onChange={e => setForm(f => ({ ...f, due_date: e.target.value }))} />
            <FormTextarea label="Description" id="tk-d" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
            <Btn variant="secondary" onClick={() => setOpen(false)}>Cancel</Btn>
            <Btn type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update Task' : 'Add Task'}</Btn>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Tasks;
