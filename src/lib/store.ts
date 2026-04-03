import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Service, Incident, IncidentUpdate, ServiceStatus } from './types';
import { mockServices, mockIncidents } from './mock-data';

interface StatusStore {
  services: Service[];
  incidents: Incident[];
  theme: 'light' | 'dark';
  initialized: boolean;

  // Services
  addService: (service: Omit<Service, 'id' | 'uptimeHistory' | 'createdAt'>) => void;
  updateService: (id: string, updates: Partial<Service>) => void;
  deleteService: (id: string) => void;
  setServiceStatus: (id: string, status: ServiceStatus) => void;

  // Incidents
  addIncident: (incident: Omit<Incident, 'id' | 'createdAt' | 'updatedAt' | 'updates'>) => void;
  updateIncident: (id: string, updates: Partial<Incident>) => void;
  addIncidentUpdate: (incidentId: string, update: Omit<IncidentUpdate, 'id' | 'createdAt'>) => void;
  deleteIncident: (id: string) => void;

  // Theme
  toggleTheme: () => void;

  // Init
  initialize: () => void;
}

const generateId = () => Math.random().toString(36).substring(2, 11);

function generateDefaultUptime() {
  const history = [];
  for (let i = 89; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    history.push({
      date: d.toISOString().split('T')[0],
      uptime: 100,
      status: 'operational' as ServiceStatus,
    });
  }
  return history;
}

export const useStatusStore = create<StatusStore>()(
  persist(
    (set, get) => ({
      services: [],
      incidents: [],
      theme: 'dark',
      initialized: false,

      initialize: () => {
        if (!get().initialized) {
          set({ services: mockServices, incidents: mockIncidents, initialized: true });
        }
      },

      addService: (service) => {
        const newService: Service = {
          ...service,
          id: generateId(),
          uptimeHistory: generateDefaultUptime(),
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ services: [...s.services, newService] }));
        // Placeholder: email notification
        console.log(`[Email Placeholder] New service added: ${newService.name}`);
      },

      updateService: (id, updates) => {
        set((s) => ({
          services: s.services.map((svc) => (svc.id === id ? { ...svc, ...updates } : svc)),
        }));
      },

      deleteService: (id) => {
        set((s) => ({
          services: s.services.filter((svc) => svc.id !== id),
          incidents: s.incidents.filter((inc) => inc.serviceId !== id),
        }));
      },

      setServiceStatus: (id, status) => {
        const prev = get().services.find((s) => s.id === id);
        if (prev && prev.status !== status) {
          console.log(`[Email Placeholder] Service "${prev.name}" status changed: ${prev.status} → ${status}`);
        }
        set((s) => ({
          services: s.services.map((svc) => (svc.id === id ? { ...svc, status } : svc)),
        }));
      },

      addIncident: (incident) => {
        const newIncident: Incident = {
          ...incident,
          id: generateId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          updates: [],
        };
        set((s) => ({ incidents: [newIncident, ...s.incidents] }));
        console.log(`[Email Placeholder] New incident: ${newIncident.title}`);
      },

      updateIncident: (id, updates) => {
        set((s) => ({
          incidents: s.incidents.map((inc) =>
            inc.id === id ? { ...inc, ...updates, updatedAt: new Date().toISOString() } : inc
          ),
        }));
      },

      addIncidentUpdate: (incidentId, update) => {
        const newUpdate: IncidentUpdate = {
          ...update,
          id: generateId(),
          createdAt: new Date().toISOString(),
        };
        set((s) => ({
          incidents: s.incidents.map((inc) =>
            inc.id === incidentId
              ? {
                  ...inc,
                  updates: [...inc.updates, newUpdate],
                  status: update.status,
                  updatedAt: new Date().toISOString(),
                }
              : inc
          ),
        }));
      },

      deleteIncident: (id) => {
        set((s) => ({ incidents: s.incidents.filter((inc) => inc.id !== id) }));
      },

      toggleTheme: () => {
        set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' }));
      },
    }),
    { name: 'statuspage-storage' }
  )
);
