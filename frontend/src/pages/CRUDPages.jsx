import { useState } from 'react';
import { Plus, PencilSimple, Trash, MagnifyingGlass } from '@phosphor-icons/react';
import { PageHeader, Btn, Badge, DataTable, Modal, FormInput, FormSelect, FormTextarea, ConfirmDialog } from '../components/ui/index.jsx';
import { useCRUD } from '../hooks/useCRUD.js';

/* ── Shared Action Buttons ─────────────────────────────────────── */
const ActionBtns = ({ onEdit, onDelete }) => (
  <div style={{ display: 'flex', gap: 6 }}>
    <button onClick={onEdit} style={{ padding: '5px 8px', borderRadius: 8, background: 'rgba(30,27,75,0.07)', border: '1px solid rgba(30,27,75,0.1)', cursor: 'pointer', color: '#1E1B4B', display: 'flex', transition: 'all 0.15s' }}
      onMouseEnter={e => e.currentTarget.style.background = 'rgba(30,27,75,0.13)'}
      onMouseLeave={e => e.currentTarget.style.background = 'rgba(30,27,75,0.07)'}
    ><PencilSimple size={14} weight="duotone" /></button>
    <button onClick={onDelete} style={{ padding: '5px 8px', borderRadius: 8, background: '#FEF2F2', border: '1px solid #FECACA', cursor: 'pointer', color: '#DC2626', display: 'flex', transition: 'all 0.15s' }}
      onMouseEnter={e => e.currentTarget.style.background = '#FEE2E2'}
      onMouseLeave={e => e.currentTarget.style.background = '#FEF2F2'}
    ><Trash size={14} weight="duotone" /></button>
  </div>
);

const SearchBar = ({ value, onChange, placeholder }) => (
  <div style={{ background: 'white', borderRadius: 12, border: '1.5px solid rgba(30,27,75,0.1)', padding: '10px 16px', marginBottom: 14 }}>
    <div style={{ position: 'relative', maxWidth: 360 }}>
      <MagnifyingGlass size={14} weight="bold" style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#9B8EC4' }} />
      <input value={value} onChange={onChange} placeholder={placeholder}
        style={{ width: '100%', paddingLeft: 33, paddingRight: 13, paddingTop: 8, paddingBottom: 8, border: '1.5px solid rgba(30,27,75,0.12)', borderRadius: 10, fontSize: 13, fontFamily: 'Inter,sans-serif', outline: 'none', color: '#1E1B4B', background: '#FAFAFE', boxSizing: 'border-box', transition: 'all 0.18s' }}
        onFocus={e => { e.target.style.borderColor = '#1E1B4B'; e.target.style.boxShadow = '0 0 0 3px rgba(30,27,75,0.07)'; }}
        onBlur={e => { e.target.style.borderColor = 'rgba(30,27,75,0.12)'; e.target.style.boxShadow = 'none'; }}
      />
    </div>
  </div>
);

const TableWrap = ({ children }) => (
  <div style={{ background: 'white', borderRadius: 12, border: '1.5px solid rgba(30,27,75,0.1)', overflow: 'hidden' }}>{children}</div>
);

/* ══════════════════════════════════════════════════════════════
   CONTACTS
   ══════════════════════════════════════════════════════════════ */
export const Contacts = () => {
  const { items, loading, saving, deleting, saveItem, deleteItem } = useCRUD('/contacts');
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', email: '', type: 'other', address: '', notes: '' });
  const [deleteId, setDeleteId] = useState(null);

  const openAdd = () => { setEditing(null); setForm({ name: '', phone: '', email: '', type: 'other', address: '', notes: '' }); setOpen(true); };
  const openEdit = (r) => { setEditing(r); setForm({ name: r.name, phone: r.phone || '', email: r.email || '', type: r.type || 'other', address: r.address || '', notes: r.notes || '' }); setOpen(true); };
  const handleSave = async (e) => { e.preventDefault(); const ok = await saveItem(form, editing?.id); if (ok) setOpen(false); };
  const handleDelete = async () => { await deleteItem(deleteId); setDeleteId(null); };

  const filtered = items.filter(i => i.name?.toLowerCase().includes(search.toLowerCase()) || i.phone?.includes(search));
  const cols = [
    { key: 'name', label: 'Name', render: r => <span style={{ fontWeight: 600, color: '#1E1B4B' }}>{r.name}</span> },
    { key: 'phone', label: 'Phone', render: r => r.phone || '—' },
    { key: 'email', label: 'Email', render: r => r.email || '—' },
    { key: 'type', label: 'Type', render: r => <Badge label={r.type || 'other'} color="navy" /> },
    { key: 'actions', label: 'Actions', render: r => <ActionBtns onEdit={() => openEdit(r)} onDelete={() => setDeleteId(r.id)} /> },
  ];

  return (
    <div>
      <ConfirmDialog open={deleteId !== null} title="Delete Contact?" message="This contact will be permanently removed." onCancel={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} />
      <PageHeader title="Contacts" subtitle={`${items.length} contacts in directory`}>
        <Btn onClick={openAdd}><Plus size={16} weight="bold" /> Add Contact</Btn>
      </PageHeader>
      <SearchBar value={search} onChange={e => setSearch(e.target.value)} placeholder="Search contacts..." />
      <TableWrap><DataTable columns={cols} data={filtered} loading={loading} emptyMessage="No contacts yet. Add your first contact!" /></TableWrap>
      <Modal isOpen={open} onClose={() => setOpen(false)} title={editing ? 'Edit Contact' : 'Add Contact'} size="md">
        <form onSubmit={handleSave}>
          <div className="grid-responsive-2">
            <FormInput label="Name *" id="co-n" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required placeholder="Full name" />
            <FormInput label="Phone" id="co-p" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="Phone" />
            <FormInput label="Email" id="co-e" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="Email" />
            <FormSelect label="Type" id="co-t" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
              <option value="other">Other</option><option value="client">Client</option>
              <option value="witness">Witness</option><option value="party">Party</option><option value="opposite">Opposite</option>
            </FormSelect>
            <FormTextarea label="Notes" id="co-nt" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} className="col-span-2" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
            <Btn variant="secondary" onClick={() => setOpen(false)}>Cancel</Btn>
            <Btn type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Add Contact'}</Btn>
          </div>
        </form>
      </Modal>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════
   COURTS
   ══════════════════════════════════════════════════════════════ */
export const Courts = () => {
  const { items, loading, saving, deleting, saveItem, deleteItem } = useCRUD('/courts');
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', location: '', bench: '', district: '', state: '' });
  const [deleteId, setDeleteId] = useState(null);

  const openAdd = () => { setEditing(null); setForm({ name: '', location: '', bench: '', district: '', state: '' }); setOpen(true); };
  const openEdit = (r) => { setEditing(r); setForm({ name: r.name, location: r.location || '', bench: r.bench || '', district: r.district || '', state: r.state || '' }); setOpen(true); };
  const handleSave = async (e) => { e.preventDefault(); const ok = await saveItem(form, editing?.id); if (ok) setOpen(false); };
  const handleDelete = async () => { await deleteItem(deleteId); setDeleteId(null); };

  const filtered = items.filter(i => i.name?.toLowerCase().includes(search.toLowerCase()) || i.district?.toLowerCase().includes(search.toLowerCase()));
  const cols = [
    { key: 'name', label: 'Court Name', render: r => <span style={{ fontWeight: 600, color: '#1E1B4B' }}>{r.name}</span> },
    { key: 'bench', label: 'Bench', render: r => r.bench || '—' },
    { key: 'location', label: 'Location', render: r => r.location || '—' },
    { key: 'district', label: 'District', render: r => r.district || '—' },
    { key: 'state', label: 'State', render: r => r.state || '—' },
    { key: 'actions', label: 'Actions', render: r => <ActionBtns onEdit={() => openEdit(r)} onDelete={() => setDeleteId(r.id)} /> },
  ];

  return (
    <div>
      <ConfirmDialog open={deleteId !== null} title="Delete Court?" message="This court record will be permanently removed." onCancel={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} />
      <PageHeader title="Courts" subtitle={`${items.length} courts registered`}>
        <Btn onClick={openAdd}><Plus size={16} weight="bold" /> Add Court</Btn>
      </PageHeader>
      <SearchBar value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courts..." />
      <TableWrap><DataTable columns={cols} data={filtered} loading={loading} emptyMessage="No courts found." /></TableWrap>
      <Modal isOpen={open} onClose={() => setOpen(false)} title={editing ? 'Edit Court' : 'Add Court'} size="md">
        <form onSubmit={handleSave}>
          <div className="grid-responsive-2">
            <FormInput label="Court Name *" id="ct-n" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required placeholder="e.g. District Court" className="col-span-2" />
            <FormInput label="Bench" id="ct-b" value={form.bench} onChange={e => setForm(f => ({ ...f, bench: e.target.value }))} placeholder="Bench" />
            <FormInput label="Location" id="ct-l" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} placeholder="Location" />
            <FormInput label="District" id="ct-d" value={form.district} onChange={e => setForm(f => ({ ...f, district: e.target.value }))} placeholder="District" />
            <FormInput label="State" id="ct-s" value={form.state} onChange={e => setForm(f => ({ ...f, state: e.target.value }))} placeholder="State" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
            <Btn variant="secondary" onClick={() => setOpen(false)}>Cancel</Btn>
            <Btn type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Add Court'}</Btn>
          </div>
        </form>
      </Modal>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════
   OPPOSITE LAWYERS
   ══════════════════════════════════════════════════════════════ */
export const OppositeLawyers = () => {
  const { items, loading, saving, deleting, saveItem, deleteItem } = useCRUD('/opposite-lawyers');
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', email: '', bar_number: '', notes: '' });
  const [deleteId, setDeleteId] = useState(null);

  const openAdd = () => { setEditing(null); setForm({ name: '', phone: '', email: '', bar_number: '', notes: '' }); setOpen(true); };
  const openEdit = (r) => { setEditing(r); setForm({ name: r.name, phone: r.phone || '', email: r.email || '', bar_number: r.bar_number || '', notes: r.notes || '' }); setOpen(true); };
  const handleSave = async (e) => { e.preventDefault(); const ok = await saveItem(form, editing?.id); if (ok) setOpen(false); };
  const handleDelete = async () => { await deleteItem(deleteId); setDeleteId(null); };

  const filtered = items.filter(i => i.name?.toLowerCase().includes(search.toLowerCase()));
  const cols = [
    { key: 'name', label: 'Name', render: r => <span style={{ fontWeight: 600, color: '#1E1B4B' }}>{r.name}</span> },
    { key: 'phone', label: 'Phone', render: r => r.phone || '—' },
    { key: 'email', label: 'Email', render: r => r.email || '—' },
    { key: 'bar_number', label: 'Bar No.', render: r => r.bar_number ? <Badge label={r.bar_number} color="blue" /> : '—' },
    { key: 'actions', label: 'Actions', render: r => <ActionBtns onEdit={() => openEdit(r)} onDelete={() => setDeleteId(r.id)} /> },
  ];

  return (
    <div>
      <ConfirmDialog open={deleteId !== null} title="Delete Lawyer?" message="This opposite lawyer record will be permanently removed." onCancel={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} />
      <PageHeader title="Opposite Lawyers" subtitle="Manage opposing counsel">
        <Btn onClick={openAdd}><Plus size={16} weight="bold" /> Add Lawyer</Btn>
      </PageHeader>
      <SearchBar value={search} onChange={e => setSearch(e.target.value)} placeholder="Search opposite lawyers..." />
      <TableWrap><DataTable columns={cols} data={filtered} loading={loading} emptyMessage="No opposite lawyers found." /></TableWrap>
      <Modal isOpen={open} onClose={() => setOpen(false)} title={editing ? 'Edit Lawyer' : 'Add Opposite Lawyer'} size="md">
        <form onSubmit={handleSave}>
          <div className="grid-responsive-2">
            <FormInput label="Name *" id="ol-n" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required placeholder="Full name" />
            <FormInput label="Bar Number" id="ol-b" value={form.bar_number} onChange={e => setForm(f => ({ ...f, bar_number: e.target.value }))} placeholder="Bar enrollment no." />
            <FormInput label="Phone" id="ol-p" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="Phone" />
            <FormInput label="Email" id="ol-e" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="Email" />
            <FormTextarea label="Notes" id="ol-nt" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} className="col-span-2" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
            <Btn variant="secondary" onClick={() => setOpen(false)}>Cancel</Btn>
            <Btn type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Add Lawyer'}</Btn>
          </div>
        </form>
      </Modal>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════
   LOBBYING LIST
   ══════════════════════════════════════════════════════════════ */
export const LobbyingList = () => {
  const { items, loading, saving, deleting, saveItem, deleteItem } = useCRUD('/lobbying');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', date: '', status: 'pending' });
  const [deleteId, setDeleteId] = useState(null);

  const openAdd = () => { setEditing(null); setForm({ title: '', description: '', date: '', status: 'pending' }); setOpen(true); };
  const openEdit = (r) => { setEditing(r); setForm({ title: r.title || '', description: r.description || '', date: r.date || '', status: r.status || 'pending' }); setOpen(true); };
  const handleSave = async (e) => { e.preventDefault(); const ok = await saveItem(form, editing?.id); if (ok) setOpen(false); };
  const handleDelete = async () => { await deleteItem(deleteId); setDeleteId(null); };

  const cols = [
    { key: 'title', label: 'Title', render: r => <span style={{ fontWeight: 600, color: '#1E1B4B' }}>{r.title || '—'}</span> },
    { key: 'date', label: 'Date', render: r => r.date || '—' },
    { key: 'description', label: 'Description', render: r => <span style={{ color: '#7C6FA0', maxWidth: 260, display: 'block', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.description || '—'}</span> },
    { key: 'status', label: 'Status', render: r => <Badge label={r.status} color={r.status === 'done' ? 'green' : 'yellow'} /> },
    { key: 'actions', label: 'Actions', render: r => <ActionBtns onEdit={() => openEdit(r)} onDelete={() => setDeleteId(r.id)} /> },
  ];

  return (
    <div>
      <ConfirmDialog open={deleteId !== null} title="Delete Entry?" message="This lobbying entry will be permanently removed." onCancel={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} />
      <PageHeader title="Lobbying List" subtitle="Track lobbying activities">
        <Btn onClick={openAdd}><Plus size={16} weight="bold" /> Add Entry</Btn>
      </PageHeader>
      <TableWrap><DataTable columns={cols} data={items} loading={loading} emptyMessage="No lobbying entries yet." /></TableWrap>
      <Modal isOpen={open} onClose={() => setOpen(false)} title={editing ? 'Edit Entry' : 'Add Lobbying Entry'} size="md">
        <form onSubmit={handleSave}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <FormInput label="Title" id="lb-t" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Title" />
            <FormInput label="Date" id="lb-d" type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
            <FormSelect label="Status" id="lb-s" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
              <option value="pending">Pending</option><option value="done">Done</option>
            </FormSelect>
            <FormTextarea label="Description" id="lb-desc" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
            <Btn variant="secondary" onClick={() => setOpen(false)}>Cancel</Btn>
            <Btn type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Add Entry'}</Btn>
          </div>
        </form>
      </Modal>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════
   HEARING DATES (Put Up Date List)
   ══════════════════════════════════════════════════════════════ */
export const HearingDates = () => {
  const { items, loading, saving, deleting, saveItem, deleteItem } = useCRUD('/hearings');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ hearing_date: '', purpose: '', judge_name: '', result: '', next_date: '', case_id: '' });
  const [deleteId, setDeleteId] = useState(null);

  const openAdd = () => { setEditing(null); setForm({ hearing_date: '', purpose: '', judge_name: '', result: '', next_date: '', case_id: '' }); setOpen(true); };
  const openEdit = (r) => { setEditing(r); setForm({ hearing_date: r.hearing_date || '', purpose: r.purpose || '', judge_name: r.judge_name || '', result: r.result || '', next_date: r.next_date || '', case_id: r.case_id || '' }); setOpen(true); };
  const handleSave = async (e) => { e.preventDefault(); const ok = await saveItem(form, editing?.id); if (ok) setOpen(false); };
  const handleDelete = async () => { await deleteItem(deleteId); setDeleteId(null); };

  const cols = [
    { key: 'hearing_date', label: 'Hearing Date', render: r => <span style={{ fontWeight: 700, color: '#1E1B4B' }}>{r.hearing_date}</span> },
    { key: 'purpose', label: 'Purpose', render: r => r.purpose || '—' },
    { key: 'judge_name', label: 'Judge', render: r => r.judge_name || '—' },
    { key: 'next_date', label: 'Next Date', render: r => r.next_date ? <Badge label={r.next_date} color="blue" /> : '—' },
    { key: 'sms_sent', label: 'SMS', render: r => <Badge label={r.sms_sent ? 'Sent' : 'Pending'} color={r.sms_sent ? 'green' : 'gray'} /> },
    { key: 'actions', label: 'Actions', render: r => <ActionBtns onEdit={() => openEdit(r)} onDelete={() => setDeleteId(r.id)} /> },
  ];

  return (
    <div>
      <ConfirmDialog open={deleteId !== null} title="Delete Hearing?" message="This hearing date record will be permanently removed." onCancel={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} />
      <PageHeader title="Put Up Date List" subtitle="Manage hearing dates">
        <Btn onClick={openAdd}><Plus size={16} weight="bold" /> Add Hearing</Btn>
      </PageHeader>
      <TableWrap><DataTable columns={cols} data={items} loading={loading} emptyMessage="No hearing dates recorded." /></TableWrap>
      <Modal isOpen={open} onClose={() => setOpen(false)} title={editing ? 'Edit Hearing' : 'Add Hearing Date'} size="md">
        <form onSubmit={handleSave}>
          <div className="grid-responsive-2">
            <FormInput label="Hearing Date *" id="hd-d" type="date" value={form.hearing_date} onChange={e => setForm(f => ({ ...f, hearing_date: e.target.value }))} required />
            <FormInput label="Next Date" id="hd-nd" type="date" value={form.next_date} onChange={e => setForm(f => ({ ...f, next_date: e.target.value }))} />
            <FormInput label="Purpose" id="hd-p" value={form.purpose} onChange={e => setForm(f => ({ ...f, purpose: e.target.value }))} placeholder="Purpose" />
            <FormInput label="Judge Name" id="hd-j" value={form.judge_name} onChange={e => setForm(f => ({ ...f, judge_name: e.target.value }))} placeholder="Judge name" />
            <FormTextarea label="Result / Notes" id="hd-r" value={form.result} onChange={e => setForm(f => ({ ...f, result: e.target.value }))} className="col-span-2" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
            <Btn variant="secondary" onClick={() => setOpen(false)}>Cancel</Btn>
            <Btn type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Add Hearing'}</Btn>
          </div>
        </form>
      </Modal>
    </div>
  );
};
