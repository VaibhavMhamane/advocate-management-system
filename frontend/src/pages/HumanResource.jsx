import { useState } from 'react';
import { Plus, PencilSimple, Trash, MagnifyingGlass } from '@phosphor-icons/react';
import { PageHeader, Btn, Badge, DataTable, Modal, FormInput, FormSelect, ConfirmDialog } from '../components/ui/index.jsx';
import { useCRUD } from '../hooks/useCRUD.js';
import api from '../services/api';
import toast from 'react-hot-toast';


const roleColors = { admin: 'purple', lawyer: 'blue', staff: 'green' };

const HumanResource = () => {
  const { items, loading, saving, deleting, saveItem, deleteItem, loadItems } = useCRUD('/hr');
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', role: 'staff', address: '', password: '' });
  const [deleteId, setDeleteId] = useState(null);

  const openAdd = () => { setEditing(null); setForm({ name: '', email: '', phone: '', role: 'staff', address: '', password: '' }); setOpen(true); };
  const openEdit = (r) => { setEditing(r); setForm({ name: r.name, email: r.email, phone: r.phone || '', role: r.role, address: r.address || '', password: '' }); setOpen(true); };
  const handleSave = async (e) => {
    e.preventDefault();
    const payload = { ...form };
    if (!payload.password) delete payload.password;
    if (editing) {
      const ok = await saveItem(payload, editing.id);
      if (ok) setOpen(false);
    } else {
      try {
        await api.post('/auth/register', payload);
        toast.success('Staff member added!');
        await loadItems();
        setOpen(false);
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to create staff');
      }
    }
  };


  const filtered = items.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    (u.email || '').toLowerCase().includes(search.toLowerCase()) ||
    (u.role || '').includes(search.toLowerCase())
  );

  const cols = [
    { key: 'name', label: 'Name', render: r => (
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#1A1740', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 13, flexShrink: 0 }}>
          {r.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <p style={{ fontWeight: 600, color: '#1E1B4B', fontSize: 13.5 }}>{r.name}</p>
          <p style={{ fontSize: 11.5, color: '#B0A8D0' }}>{r.email}</p>
        </div>
      </div>
    )},
    { key: 'phone', label: 'Phone', render: r => r.phone || '—' },
    { key: 'role', label: 'Role', render: r => <Badge label={r.role} color={roleColors[r.role] || 'gray'} /> },
    { key: 'is_active', label: 'Status', render: r => <Badge label={r.is_active ? 'Active' : 'Inactive'} color={r.is_active ? 'green' : 'gray'} /> },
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
      <ConfirmDialog open={deleteId !== null} title="Delete Staff Member?" message="This staff member's account will be permanently removed." onCancel={() => setDeleteId(null)} onConfirm={async () => { await deleteItem(deleteId); setDeleteId(null); }} loading={deleting} />
      <PageHeader title="Human Resource" subtitle={`${items.length} staff members`}>
        <Btn onClick={openAdd}><Plus size={16} weight="bold" /> Add Staff</Btn>
      </PageHeader>
      <div style={{ background: 'white', borderRadius: 12, border: '1.5px solid rgba(30,27,75,0.1)', padding: '10px 14px', marginBottom: 14 }}>
        <div style={{ position: 'relative', maxWidth: 360 }}>
          <MagnifyingGlass size={14} weight="bold" style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#9B8EC4' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search staff by name, role..." style={{ width: '100%', paddingLeft: 33, paddingRight: 13, paddingTop: 8, paddingBottom: 8, border: '1.5px solid rgba(30,27,75,0.12)', borderRadius: 10, fontSize: 13, fontFamily: 'Inter,sans-serif', outline: 'none', color: '#1E1B4B', background: '#FAFAFE', boxSizing: 'border-box' }} />
        </div>
      </div>
      <div style={{ background: 'white', borderRadius: 12, border: '1.5px solid rgba(30,27,75,0.1)', overflow: 'hidden' }}>
        <DataTable columns={cols} data={filtered} loading={loading} emptyMessage="No staff found." />
      </div>
      <Modal isOpen={open} onClose={() => setOpen(false)} title={editing ? 'Edit Staff Member' : 'Add Staff Member'} size="md">
        <form onSubmit={handleSave}>
          <div className="grid-responsive-2">
            <FormInput label="Full Name *" id="hr-n" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required placeholder="Full name" />
            <FormInput label="Email *" id="hr-e" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required={!editing} placeholder="Email" disabled={!!editing} />
            <FormInput label="Phone" id="hr-p" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="Phone" />
            <FormSelect label="Role" id="hr-r" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
              <option value="staff">Staff</option>
              <option value="lawyer">Lawyer</option>
              <option value="admin">Admin</option>
            </FormSelect>
            {!editing && (
              <FormInput label="Password *" id="hr-pw" type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required={!editing} placeholder="Set password" className="col-span-2" />
            )}
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
            <Btn variant="secondary" onClick={() => setOpen(false)}>Cancel</Btn>
            <Btn type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update Staff' : 'Add Staff'}</Btn>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default HumanResource;
