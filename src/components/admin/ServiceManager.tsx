'use client';

import { useState } from 'react';
import { useStatusStore } from '@/lib/store';
import { ServiceStatus } from '@/lib/types';
import { Trash2, Edit2, Plus, X, Globe } from 'lucide-react';
import { getStatusDotColor, getStatusLabel, calculateOverallUptime } from '@/lib/utils';

export function ServiceManager() {
  const { services, addService, updateService, deleteService, setServiceStatus } = useStatusStore();
  const [showAdd, setShowAdd] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', url: '', checkInterval: 5, status: 'operational' as ServiceStatus });

  const resetForm = () => {
    setForm({ name: '', url: '', checkInterval: 5, status: 'operational' });
    setShowAdd(false);
    setEditId(null);
  };

  const handleSubmit = () => {
    if (!form.name || !form.url) return;
    if (editId) {
      updateService(editId, form);
      setEditId(null);
    } else {
      addService(form);
    }
    resetForm();
  };

  const startEdit = (id: string) => {
    const svc = services.find((s) => s.id === id);
    if (svc) {
      setForm({ name: svc.name, url: svc.url, checkInterval: svc.checkInterval, status: svc.status });
      setEditId(id);
      setShowAdd(true);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Services</h2>
        <button
          onClick={() => { resetForm(); setShowAdd(true); }}
          className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-md bg-green-500 text-white hover:bg-green-600 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Service
        </button>
      </div>

      {showAdd && (
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-gray-900 dark:text-white">{editId ? 'Edit Service' : 'Add Service'}</h3>
            <button onClick={resetForm}><X className="w-4 h-4 text-gray-400" /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              placeholder="Service name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
            />
            <input
              placeholder="URL (e.g., https://api.example.com/health)"
              value={form.url}
              onChange={(e) => setForm({ ...form, url: e.target.value })}
              className="px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
            />
            <select
              value={form.checkInterval}
              onChange={(e) => setForm({ ...form, checkInterval: Number(e.target.value) })}
              className="px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
            >
              <option value={1}>Every 1 min</option>
              <option value={5}>Every 5 min</option>
              <option value={10}>Every 10 min</option>
              <option value={30}>Every 30 min</option>
              <option value={60}>Every 60 min</option>
            </select>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value as ServiceStatus })}
              className="px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
            >
              <option value="operational">Operational</option>
              <option value="degraded">Degraded</option>
              <option value="down">Down</option>
            </select>
          </div>
          <button
            onClick={handleSubmit}
            className="mt-3 px-4 py-2 rounded-md bg-blue-500 text-white text-sm hover:bg-blue-600 transition-colors"
          >
            {editId ? 'Update' : 'Add'} Service
          </button>
        </div>
      )}

      <div className="space-y-2">
        {services.map((svc) => (
          <div key={svc.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-2.5 h-2.5 rounded-full ${getStatusDotColor(svc.status)}`} />
              <div>
                <p className="font-medium text-gray-900 dark:text-white text-sm">{svc.name}</p>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <Globe className="w-3 h-3" /> {svc.url} · {svc.checkInterval}min · {calculateOverallUptime(svc.uptimeHistory)}% uptime
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={svc.status}
                onChange={(e) => setServiceStatus(svc.id, e.target.value as ServiceStatus)}
                className="text-xs px-2 py-1 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="operational">Operational</option>
                <option value="degraded">Degraded</option>
                <option value="down">Down</option>
              </select>
              <button onClick={() => startEdit(svc.id)} className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800">
                <Edit2 className="w-3.5 h-3.5 text-gray-400" />
              </button>
              <button onClick={() => deleteService(svc.id)} className="p-1.5 rounded hover:bg-red-50 dark:hover:bg-red-900/20">
                <Trash2 className="w-3.5 h-3.5 text-red-400" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
