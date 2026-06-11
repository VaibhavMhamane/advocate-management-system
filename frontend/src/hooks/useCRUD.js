// Shared CRUD hook used by all simple pages
import { useCallback, useEffect, useState } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

export const useCRUD = (endpoint) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const loadItems = useCallback(async () => {
    setLoading(true);
    try { const { data } = await api.get(endpoint); setItems(data); }
    catch { toast.error('Failed to load data'); }
    finally { setLoading(false); }
  }, [endpoint]);

  useEffect(() => { loadItems(); }, [loadItems]);

  const saveItem = async (form, editingId) => {
    setSaving(true);
    try {
      if (editingId) { await api.put(`${endpoint}/${editingId}`, form); toast.success('Updated successfully!'); }
      else { await api.post(endpoint, form); toast.success('Added successfully!'); }
      await loadItems();
      return true;
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to save'); return false; }
    finally { setSaving(false); }
  };

  // Now just performs the delete — caller handles confirmation dialog
  const deleteItem = async (id) => {
    setDeleting(true);
    try { await api.delete(`${endpoint}/${id}`); setItems(p => p.filter(i => i.id !== id)); toast.success('Deleted successfully!'); return true; }
    catch { toast.error('Failed to delete'); return false; }
    finally { setDeleting(false); }
  };

  return { items, loading, saving, deleting, loadItems, saveItem, deleteItem };
};
