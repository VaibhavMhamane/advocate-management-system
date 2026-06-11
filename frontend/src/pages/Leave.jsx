import { useState } from 'react';
import { Plus, PencilSimple, Trash, Check, X } from '@phosphor-icons/react';
import { PageHeader, Btn, Badge, DataTable, Modal, FormInput, FormSelect, FormTextarea, ConfirmDialog } from '../components/ui/index.jsx';
import { useCRUD } from '../hooks/useCRUD.js';
import api from '../services/api';
import toast from 'react-hot-toast';

const statusColors = { pending: 'yellow', approved: 'green', rejected: 'red' };

const Leave = () => {
  const { items, loading, saving, deleting, saveItem, deleteItem, loadItems } = useCRUD('/leaves');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ leave_type: 'casual', start_date: '', end_date: '', reason: '' });
  const [deleteId, setDeleteId] = useState(null);

  const openAdd = () => { setEditing(null); setForm({ leave_type: 'casual', start_date: '', end_date: '', reason: '' }); setOpen(true); };
  const openEdit = (r) => { setEditing(r); setForm({ leave_type: r.leave_type, start_date: r.start_date, end_date: r.end_date, reason: r.reason || '' }); setOpen(true); };
  const handleSave = async (e) => { e.preventDefault(); const ok = await saveItem(form, editing?.id); if (ok) setOpen(false); };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/leaves/${id}/status`, { status });
      toast.success(`Leave ${status}!`);
      loadItems();
    } catch { toast.error('Failed'); }
  };

  const cols = [
    { key: 'user', label: 'Staff', render: r => <span style={{ fontWeight: 600, color: '#1E1B4B' }}>{r.User?.name || '—'}</span> },
    { key: 'leave_type', label: 'Type', render: r => <Badge label={r.leave_type} color="purple" /> },
    { key: 'start_date', label: 'From', render: r => <span style={{ fontWeight: 600, color: '#1E1B4B', fontSize: 12.5 }}>{r.start_date}</span> },
    { key: 'end_date', label: 'To', render: r => <span style={{ fontWeight: 600, color: '#1E1B4B', fontSize: 12.5 }}>{r.end_date}</span> },
    { key: 'reason', label: 'Reason', render: r => <span style={{ color: '#7C6FA0', maxWidth: 200, display: 'block', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.reason || '—'}</span> },
    { key: 'status', label: 'Status', render: r => <Badge label={r.status} color={statusColors[r.status]} /> },
    { key: 'actions', label: 'Actions', render: r => (
      <div style={{ display: 'flex', gap: 6 }}>
        {r.status === 'pending' && (<>
          <button onClick={() => updateStatus(r.id, 'approved')} title="Approve" style={{ padding: '5px 8px', borderRadius: 8, background: '#ECFDF5', border: '1px solid #A7F3D0', cursor: 'pointer', color: '#059669', display: 'flex' }}><Check size={14} weight="bold" /></button>
          <button onClick={() => updateStatus(r.id, 'rejected')} title="Reject" style={{ padding: '5px 8px', borderRadius: 8, background: '#FEF2F2', border: '1px solid #FECACA', cursor: 'pointer', color: '#DC2626', display: 'flex' }}><X size={14} weight="bold" /></button>
        </>)}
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
      <ConfirmDialog open={deleteId !== null} title="Delete Leave Request?" message="This leave request will be permanently removed." onCancel={() => setDeleteId(null)} onConfirm={async () => { await deleteItem(deleteId); setDeleteId(null); }} loading={deleting} />
      <PageHeader title="Leave Management" subtitle={`${items.length} leave requests`}>
        <Btn onClick={openAdd}><Plus size={16} weight="bold" /> Apply Leave</Btn>
      </PageHeader>
      <div style={{ background: 'white', borderRadius: 12, border: '1.5px solid rgba(30,27,75,0.1)', overflow: 'hidden' }}>
        <DataTable columns={cols} data={items} loading={loading} emptyMessage="No leave requests yet." />
      </div>
      <Modal isOpen={open} onClose={() => setOpen(false)} title={editing ? 'Edit Leave Request' : 'Apply for Leave'} size="md">
        <form onSubmit={handleSave}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <FormSelect label="Leave Type" id="lv-t" value={form.leave_type} onChange={e => setForm(f => ({ ...f, leave_type: e.target.value }))}>
              <option value="casual">Casual Leave</option>
              <option value="sick">Sick Leave</option>
              <option value="earned">Earned Leave</option>
              <option value="maternity">Maternity Leave</option>
              <option value="other">Other</option>
            </FormSelect>
            <div className="grid-responsive-2">
              <FormInput label="Start Date *" id="lv-sd" type="date" value={form.start_date} onChange={e => setForm(f => ({ ...f, start_date: e.target.value }))} required />
              <FormInput label="End Date *" id="lv-ed" type="date" value={form.end_date} onChange={e => setForm(f => ({ ...f, end_date: e.target.value }))} required />
            </div>
            <FormTextarea label="Reason" id="lv-r" value={form.reason} onChange={e => setForm(f => ({ ...f, reason: e.target.value }))} placeholder="Reason for leave..." />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
            <Btn variant="secondary" onClick={() => setOpen(false)}>Cancel</Btn>
            <Btn type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Apply Leave'}</Btn>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Leave;
