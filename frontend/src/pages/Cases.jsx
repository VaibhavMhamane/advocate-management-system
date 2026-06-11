import { useEffect, useState } from 'react';
import { Plus, PencilSimple, Trash, MagnifyingGlass } from '@phosphor-icons/react';
import { PageHeader, Btn, Badge, DataTable, Modal, FormInput, FormSelect, FormTextarea, ConfirmDialog } from '../components/ui/index.jsx';
import { useCRUD } from '../hooks/useCRUD.js';
import api from '../services/api';

const statusColors = { running: 'green', waiting: 'yellow', closed: 'gray' };
const empty = { case_number: '', title: '', client_id: '', court_id: '', assigned_lawyer_id: '', opposite_lawyer_id: '', status: 'running', case_type: '', filed_date: '', description: '' };

const Cases = () => {
  const { items, loading, saving, deleting, saveItem, deleteItem } = useCRUD('/cases');
  const [clients, setClients] = useState([]);
  const [courts, setCourts] = useState([]);
  const [lawyers, setLawyers] = useState([]);
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    api.get('/clients').then(r => setClients(r.data)).catch(() => {});
    api.get('/courts').then(r => setCourts(r.data)).catch(() => {});
    api.get('/hr').then(r => setLawyers(r.data.filter(u => u.role === 'lawyer' || u.role === 'admin'))).catch(() => {});
  }, []);

  const openAdd = () => { setEditing(null); setForm(empty); setOpen(true); };
  const openEdit = (r) => {
    setEditing(r);
    setForm({ case_number: r.case_number || '', title: r.title, client_id: r.client_id || '', court_id: r.court_id || '', assigned_lawyer_id: r.assigned_lawyer_id || '', opposite_lawyer_id: r.opposite_lawyer_id || '', status: r.status, case_type: r.case_type || '', filed_date: r.filed_date || '', description: r.description || '' });
    setOpen(true);
  };
  const handleSave = async (e) => { e.preventDefault(); const ok = await saveItem(form, editing?.id); if (ok) setOpen(false); };
  const handleDelete = async () => { await deleteItem(deleteId); setDeleteId(null); };

  const filtered = items.filter(c =>
    c.title?.toLowerCase().includes(search.toLowerCase()) ||
    (c.case_number || '').toLowerCase().includes(search.toLowerCase())
  );

  const cols = [
    { key: 'case_number', label: 'Case No.', render: r => <span style={{ fontWeight: 700, color: '#1E1B4B', fontSize: 12.5 }}>{r.case_number || `#${r.id}`}</span> },
    { key: 'title', label: 'Case Title', render: r => <span style={{ fontWeight: 600, color: '#1E1B4B', maxWidth: 200, display: 'block', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.title}</span> },
    { key: 'client', label: 'Client', render: r => r.Client?.name || '—' },
    { key: 'court', label: 'Court', render: r => r.Court?.name || '—' },
    { key: 'case_type', label: 'Type', render: r => r.case_type || '—' },
    { key: 'status', label: 'Status', render: r => <Badge label={r.status} color={statusColors[r.status]} /> },
    { key: 'filed_date', label: 'Filed', render: r => r.filed_date || '—' },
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
      <ConfirmDialog open={deleteId !== null} title="Delete Case?" message="This case and all its associated data will be permanently removed." onCancel={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} />
      <PageHeader title="Cases" subtitle={`${items.length} total cases`}>
        <Btn onClick={openAdd}><Plus size={16} weight="bold" /> Add Case</Btn>
      </PageHeader>
      <div style={{ background: 'white', borderRadius: 12, border: '1.5px solid rgba(30,27,75,0.1)', padding: '10px 14px', marginBottom: 14 }}>
        <div style={{ position: 'relative', maxWidth: 360 }}>
          <MagnifyingGlass size={14} weight="bold" style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#9B8EC4' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by title or case number..." style={{ width: '100%', paddingLeft: 33, paddingRight: 13, paddingTop: 8, paddingBottom: 8, border: '1.5px solid rgba(30,27,75,0.12)', borderRadius: 10, fontSize: 13, fontFamily: 'Inter,sans-serif', outline: 'none', color: '#1E1B4B', background: '#FAFAFE', boxSizing: 'border-box' }} />
        </div>
      </div>
      <div style={{ background: 'white', borderRadius: 12, border: '1.5px solid rgba(30,27,75,0.1)', overflow: 'hidden' }}>
        <DataTable columns={cols} data={filtered} loading={loading} emptyMessage="No cases found. Add your first case!" />
      </div>
      <Modal isOpen={open} onClose={() => setOpen(false)} title={editing ? 'Edit Case' : 'Add New Case'} size="lg">
        <form onSubmit={handleSave}>
          <div className="grid-responsive-2">
            <FormInput label="Case Number" id="cs-num" value={form.case_number} onChange={e => setForm(f => ({ ...f, case_number: e.target.value }))} placeholder="e.g. CIV/2026/001" />
            <FormInput label="Case Title *" id="cs-title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required placeholder="Case title" />
            <FormSelect label="Client" id="cs-cl" value={form.client_id} onChange={e => setForm(f => ({ ...f, client_id: e.target.value }))}>
              <option value="">Select Client</option>
              {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </FormSelect>
            <FormSelect label="Court" id="cs-ct" value={form.court_id} onChange={e => setForm(f => ({ ...f, court_id: e.target.value }))}>
              <option value="">Select Court</option>
              {courts.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </FormSelect>
            <FormSelect label="Assigned Lawyer" id="cs-lw" value={form.assigned_lawyer_id} onChange={e => setForm(f => ({ ...f, assigned_lawyer_id: e.target.value }))}>
              <option value="">Select Lawyer</option>
              {lawyers.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
            </FormSelect>
            <FormInput label="Case Type" id="cs-type" value={form.case_type} onChange={e => setForm(f => ({ ...f, case_type: e.target.value }))} placeholder="e.g. Civil, Criminal" />
            <FormSelect label="Status" id="cs-st" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
              <option value="running">Running</option>
              <option value="waiting">Waiting</option>
              <option value="closed">Closed</option>
            </FormSelect>
            <FormInput label="Filed Date" id="cs-fd" type="date" value={form.filed_date} onChange={e => setForm(f => ({ ...f, filed_date: e.target.value }))} />
            <FormTextarea label="Description" id="cs-desc" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="col-span-2" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
            <Btn variant="secondary" onClick={() => setOpen(false)}>Cancel</Btn>
            <Btn type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update Case' : 'Add Case'}</Btn>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Cases;
