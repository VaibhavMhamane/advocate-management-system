import { useEffect, useState } from 'react';
import { Plus, PencilSimple, Trash, MagnifyingGlass } from '@phosphor-icons/react';
import { PageHeader, Btn, Badge, DataTable, Modal, FormInput, FormSelect, FormTextarea, ConfirmDialog } from '../components/ui/index.jsx';
import { useCRUD } from '../hooks/useCRUD.js';
import api from '../services/api';

const statusColors = { pending: 'yellow', confirmed: 'green', cancelled: 'red' };

const Appointments = () => {
  const { items, loading, saving, deleting, saveItem, deleteItem } = useCRUD('/appointments');
  const [clients, setClients] = useState([]);
  const [lawyers, setLawyers] = useState([]);
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ client_id: '', lawyer_id: '', appointment_date: '', purpose: '', status: 'pending', notes: '' });
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    api.get('/clients').then(r => setClients(r.data)).catch(() => {});
    api.get('/hr').then(r => setLawyers(r.data)).catch(() => {});
  }, []);

  const openAdd = () => { setEditing(null); setForm({ client_id: '', lawyer_id: '', appointment_date: '', purpose: '', status: 'pending', notes: '' }); setOpen(true); };
  const openEdit = (r) => { setEditing(r); setForm({ client_id: r.client_id || '', lawyer_id: r.lawyer_id || '', appointment_date: r.appointment_date?.slice(0, 16) || '', purpose: r.purpose || '', status: r.status, notes: r.notes || '' }); setOpen(true); };
  const handleSave = async (e) => { e.preventDefault(); const ok = await saveItem(form, editing?.id); if (ok) setOpen(false); };

  const filtered = items.filter(a =>
    (a.Client?.name || '').toLowerCase().includes(search.toLowerCase()) ||
    (a.purpose || '').toLowerCase().includes(search.toLowerCase())
  );

  const cols = [
    { key: 'client', label: 'Client', render: r => <span style={{ fontWeight: 600, color: '#1E1B4B' }}>{r.Client?.name || '—'}</span> },
    { key: 'lawyer', label: 'Lawyer', render: r => r.lawyer?.name || '—' },
    { key: 'date', label: 'Date & Time', render: r => r.appointment_date ? <span style={{ color: '#1E1B4B', fontWeight: 600, fontSize: 12.5 }}>{new Date(r.appointment_date).toLocaleString('en-IN')}</span> : '—' },
    { key: 'purpose', label: 'Purpose', render: r => r.purpose || '—' },
    { key: 'status', label: 'Status', render: r => <Badge label={r.status} color={statusColors[r.status]} /> },
    { key: 'notified', label: 'Notified', render: r => <Badge label={r.sms_sent ? '✓ Sent' : 'Pending'} color={r.sms_sent ? 'green' : 'gray'} /> },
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
      <ConfirmDialog open={deleteId !== null} title="Delete Appointment?" message="This appointment will be permanently cancelled and removed." onCancel={() => setDeleteId(null)} onConfirm={async () => { await deleteItem(deleteId); setDeleteId(null); }} loading={deleting} />
      <PageHeader title="Appointments" subtitle={`${items.length} appointments scheduled`}>
        <Btn onClick={openAdd}><Plus size={16} weight="bold" /> Book Appointment</Btn>
      </PageHeader>
      <div style={{ background: 'white', borderRadius: 12, border: '1.5px solid rgba(30,27,75,0.1)', padding: '10px 14px', marginBottom: 14 }}>
        <div style={{ position: 'relative', maxWidth: 360 }}>
          <MagnifyingGlass size={14} weight="bold" style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#9B8EC4' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search appointments..." style={{ width: '100%', paddingLeft: 33, paddingRight: 13, paddingTop: 8, paddingBottom: 8, border: '1.5px solid rgba(30,27,75,0.12)', borderRadius: 10, fontSize: 13, fontFamily: 'Inter,sans-serif', outline: 'none', color: '#1E1B4B', background: '#FAFAFE', boxSizing: 'border-box' }} />
        </div>
      </div>
      <div style={{ background: 'white', borderRadius: 12, border: '1.5px solid rgba(30,27,75,0.1)', overflow: 'hidden' }}>
        <DataTable columns={cols} data={filtered} loading={loading} emptyMessage="No appointments yet." />
      </div>
      <Modal isOpen={open} onClose={() => setOpen(false)} title={editing ? 'Edit Appointment' : 'Book Appointment'} size="md">
        <form onSubmit={handleSave}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <FormSelect label="Client" id="ap-cl" value={form.client_id} onChange={e => setForm(f => ({ ...f, client_id: e.target.value }))}>
              <option value="">Select Client</option>
              {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </FormSelect>
            <FormSelect label="Lawyer" id="ap-lw" value={form.lawyer_id} onChange={e => setForm(f => ({ ...f, lawyer_id: e.target.value }))}>
              <option value="">Select Lawyer / Staff</option>
              {lawyers.map(l => <option key={l.id} value={l.id}>{l.name} ({l.role})</option>)}
            </FormSelect>
            <FormInput label="Date & Time *" id="ap-dt" type="datetime-local" value={form.appointment_date} onChange={e => setForm(f => ({ ...f, appointment_date: e.target.value }))} required />
            <FormInput label="Purpose" id="ap-p" value={form.purpose} onChange={e => setForm(f => ({ ...f, purpose: e.target.value }))} placeholder="Reason for appointment" />
            <FormSelect label="Status" id="ap-st" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </FormSelect>
            <FormTextarea label="Notes" id="ap-nt" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
            <Btn variant="secondary" onClick={() => setOpen(false)}>Cancel</Btn>
            <Btn type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Book Appointment'}</Btn>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Appointments;
