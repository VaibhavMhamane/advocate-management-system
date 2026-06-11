import { useEffect, useState } from 'react';
import { Plus, PencilSimple, Trash, MagnifyingGlass } from '@phosphor-icons/react';
import { PageHeader, Btn, Badge, DataTable, Modal, FormInput, FormSelect, FormTextarea, ConfirmDialog } from '../components/ui/index.jsx';
import api from '../services/api';
import toast from 'react-hot-toast';

const empty = { name: '', email: '', phone: '', address: '', city: '', state: '', occupation: '', gender: '', notes: '' };

const Clients = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadClients = async () => {
    try { const { data } = await api.get('/clients'); setClients(data); }
    catch { toast.error('Failed to load clients'); }
    finally { setLoading(false); }
  };

  useEffect(() => { loadClients(); }, []);

  const openAdd = () => { setEditing(null); setForm(empty); setModalOpen(true); };
  const openEdit = (c) => {
    setEditing(c);
    setForm({ name: c.name, email: c.email || '', phone: c.phone, address: c.address || '', city: c.city || '', state: c.state || '', occupation: c.occupation || '', gender: c.gender || '', notes: c.notes || '' });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      if (editing) { await api.put(`/clients/${editing.id}`, form); toast.success('Client updated!'); }
      else { await api.post('/clients', form); toast.success('Client added!'); }
      setModalOpen(false); loadClients();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try { await api.delete(`/clients/${deleteId}`); setClients(p => p.filter(c => c.id !== deleteId)); toast.success('Client deleted successfully'); }
    catch { toast.error('Failed to delete client'); }
    finally { setDeleting(false); setDeleteId(null); }
  };

  const filtered = clients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search) ||
    (c.email || '').toLowerCase().includes(search.toLowerCase())
  );

  const actionBtns = (row) => (
    <div style={{ display: 'flex', gap: 6 }}>
      <button onClick={() => openEdit(row)} style={{ padding: '5px 8px', borderRadius: 8, background: 'rgba(30,27,75,0.07)', border: '1px solid rgba(30,27,75,0.1)', cursor: 'pointer', color: '#1E1B4B', display: 'flex', transition: 'all 0.15s' }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(30,27,75,0.12)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(30,27,75,0.07)'}
      ><PencilSimple size={14} weight="duotone" /></button>
      <button onClick={() => setDeleteId(row.id)} style={{ padding: '5px 8px', borderRadius: 8, background: '#FEF2F2', border: '1px solid #FECACA', cursor: 'pointer', color: '#DC2626', display: 'flex', transition: 'all 0.15s' }}
        onMouseEnter={e => e.currentTarget.style.background = '#FEE2E2'}
        onMouseLeave={e => e.currentTarget.style.background = '#FEF2F2'}
      ><Trash size={14} weight="duotone" /></button>
    </div>
  );

  const columns = [
    { key: 'sn', label: '#', render: (_, i) => <span style={{ color: '#B0A8D0', fontWeight: 600 }}>{i + 1}</span> },
    { key: 'name', label: 'Name', render: r => (
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#1A1740', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 13, flexShrink: 0 }}>
          {r.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <p style={{ fontWeight: 600, color: '#1E1B4B', fontSize: 13.5 }}>{r.name}</p>
          <p style={{ fontSize: 12, color: '#B0A8D0' }}>{r.email || '—'}</p>
        </div>
      </div>
    )},
    { key: 'phone', label: 'Phone' },
    { key: 'gender', label: 'Gender', render: r => r.gender ? <Badge label={r.gender} color={r.gender === 'male' ? 'blue' : r.gender === 'female' ? 'pink' : 'gray'} /> : '—' },
    { key: 'city', label: 'City', render: r => r.city || '—' },
    { key: 'occupation', label: 'Occupation', render: r => r.occupation || '—' },
    { key: 'actions', label: 'Actions', render: r => actionBtns(r) },
  ];

  return (
    <div>
      <ConfirmDialog open={deleteId !== null} title="Delete Client?" message="This client will be permanently removed. This action cannot be undone." onCancel={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} />
      <PageHeader title="Clients" subtitle={`${clients.length} total clients`}>
        <Btn onClick={openAdd}><Plus size={16} weight="bold" /> Add Client</Btn>
      </PageHeader>

      <div style={{ background: 'white', borderRadius: 14, border: '1.5px solid rgba(30,27,75,0.1)', padding: '12px 16px', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 360 }}>
          <MagnifyingGlass size={15} weight="bold" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#B0A8D0' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, phone, email..." style={{ width: '100%', paddingLeft: 36, paddingRight: 14, paddingTop: 9, paddingBottom: 9, border: '1.5px solid #E8E4FF', borderRadius: 11, fontSize: 13, fontFamily: 'Inter,sans-serif', outline: 'none', color: '#1E1B4B', background: '#FAFAFE', boxSizing: 'border-box' }} />
        </div>
        <span style={{ fontSize: 12.5, color: '#B0A8D0', fontWeight: 500 }}>{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      <div style={{ background: 'white', borderRadius: 14, border: '1.5px solid rgba(30,27,75,0.1)', overflow: 'hidden' }}>
        <DataTable columns={columns} data={filtered} loading={loading} emptyMessage="No clients found. Add your first client!" />
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Client' : 'Add New Client'} size="lg">
        <form onSubmit={handleSave}>
          <div className="grid-responsive-2">
            <FormInput label="Full Name *" id="cl-name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required placeholder="Full name" />
            <FormInput label="Phone *" id="cl-phone" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} required placeholder="+91 99999 99999" />
            <FormInput label="Email" id="cl-email" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="email@example.com" />
            <FormInput label="Occupation" id="cl-occ" value={form.occupation} onChange={e => setForm(f => ({ ...f, occupation: e.target.value }))} placeholder="Profession" />
            <FormSelect label="Gender" id="cl-gender" value={form.gender} onChange={e => setForm(f => ({ ...f, gender: e.target.value }))}>
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </FormSelect>
            <FormInput label="City" id="cl-city" value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} placeholder="City" />
            <FormInput label="State" id="cl-state" value={form.state} onChange={e => setForm(f => ({ ...f, state: e.target.value }))} placeholder="State" />
            <FormTextarea label="Address" id="cl-addr" value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} placeholder="Full address" className="col-span-2" />
            <FormTextarea label="Notes" id="cl-notes" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="Additional notes" className="col-span-2" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
            <Btn variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Btn>
            <Btn type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update Client' : 'Add Client'}</Btn>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Clients;
