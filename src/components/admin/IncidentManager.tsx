'use client';

import { useState } from 'react';
import { useStatusStore } from '@/lib/store';
import { format } from 'date-fns';
import { Plus, X, Trash2, MessageSquarePlus } from 'lucide-react';
import { getSeverityColor, getIncidentStatusColor } from '@/lib/utils';

export function IncidentManager() {
  const { incidents, services, addIncident, addIncidentUpdate, deleteIncident } = useStatusStore();
  const [showAdd, setShowAdd] = useState(false);
  const [addUpdateFor, setAddUpdateFor] = useState<string | null>(null);
  const [form, setForm] = useState({ title: '', serviceId: '', severity: 'minor' as 'minor' | 'major' | 'critical', status: 'investigating' as const });
  const [updateForm, setUpdateForm] = useState({ message: '', status: 'investigating' as 'investigating' | 'identified' | 'monitoring' | 'resolved' });

  const handleAddIncident = () => {
    if (!form.title || !form.serviceId) return;
    addIncident(form);
    setForm({ title: '', serviceId: '', severity: 'minor', status: 'investigating' });
    setShowAdd(false);
  };

  const handleAddUpdate = (incidentId: string) => {
    if (!updateForm.message) return;
    addIncidentUpdate(incidentId, updateForm);
    setUpdateForm({ message: '', status: 'investigating' });
    setAddUpdateFor(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Incidents</h2>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-md bg-orange-500 text-white hover:bg-orange-600 transition-colors"
        >
          <Plus className="w-4 h-4" /> New Incident
        </button>
      </div>

      {showAdd && (
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-gray-900 dark:text-white">Create Incident</h3>
            <button onClick={() => setShowAdd(false)}><X className="w-4 h-4 text-gray-400" /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              placeholder="Incident title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm col-span-full"
            />
            <select
              value={form.serviceId}
              onChange={(e) => setForm({ ...form, serviceId: e.target.value })}
              className="px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
            >
              <option value="">Select service...</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <select
              value={form.severity}
              onChange={(e) => setForm({ ...form, severity: e.target.value as 'minor' | 'major' | 'critical' })}
              className="px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
            >
              <option value="minor">Minor</option>
              <option value="major">Major</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <button
            onClick={handleAddIncident}
            className="mt-3 px-4 py-2 rounded-md bg-orange-500 text-white text-sm hover:bg-orange-600 transition-colors"
          >
            Create Incident
          </button>
        </div>
      )}

      <div className="space-y-3">
        {incidents.map((incident) => {
          const service = services.find((s) => s.id === incident.serviceId);
          return (
            <div key={incident.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{incident.title}</h4>
                    <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${getSeverityColor(incident.severity)}`}>
                      {incident.severity}
                    </span>
                    <span className={`text-xs font-medium ${getIncidentStatusColor(incident.status)}`}>
                      {incident.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{service?.name} · {format(new Date(incident.createdAt), 'MMM d, yyyy HH:mm')}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setAddUpdateFor(addUpdateFor === incident.id ? null : incident.id)}
                    className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
                    title="Add update"
                  >
                    <MessageSquarePlus className="w-3.5 h-3.5 text-blue-400" />
                  </button>
                  <button
                    onClick={() => deleteIncident(incident.id)}
                    className="p-1.5 rounded hover:bg-red-50 dark:hover:bg-red-900/20"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-red-400" />
                  </button>
                </div>
              </div>

              {addUpdateFor === incident.id && (
                <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-md">
                  <textarea
                    placeholder="Update message..."
                    value={updateForm.message}
                    onChange={(e) => setUpdateForm({ ...updateForm, message: e.target.value })}
                    className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm mb-2"
                    rows={2}
                  />
                  <div className="flex items-center gap-2">
                    <select
                      value={updateForm.status}
                      onChange={(e) => setUpdateForm({ ...updateForm, status: e.target.value as typeof updateForm.status })}
                      className="text-xs px-2 py-1.5 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                    >
                      <option value="investigating">Investigating</option>
                      <option value="identified">Identified</option>
                      <option value="monitoring">Monitoring</option>
                      <option value="resolved">Resolved</option>
                    </select>
                    <button
                      onClick={() => handleAddUpdate(incident.id)}
                      className="text-xs px-3 py-1.5 rounded bg-blue-500 text-white hover:bg-blue-600"
                    >
                      Post Update
                    </button>
                  </div>
                </div>
              )}

              {incident.updates.length > 0 && (
                <div className="mt-2 border-l-2 border-gray-200 dark:border-gray-700 pl-3 space-y-2">
                  {incident.updates.slice(-3).map((update) => (
                    <div key={update.id} className="text-xs">
                      <span className={`font-semibold uppercase ${getIncidentStatusColor(update.status)}`}>{update.status}</span>
                      <span className="text-gray-400 ml-1">{format(new Date(update.createdAt), 'HH:mm')}</span>
                      <p className="text-gray-600 dark:text-gray-400 mt-0.5">{update.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
