import { openDB, IDBPDatabase } from 'idb';

export interface LocalPatient {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string | null;
  gender: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  nationalId: string | null;
  allergies: string | null;
  antecedents: string | null;
  chronicConditions: string | null;
  activeMedications: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface LocalConsultation {
  id: string;
  patientId: string;
  userId: string;
  date: string;
  notes: string | null;
  anamnese: string | null;
  examenClinique: string | null;
  diagnostic: string | null;
  planTherapeutique: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface LocalPrescription {
  id: string;
  patientId: string;
  userId: string;
  date: string;
  items: any;
  createdAt: string;
  updatedAt: string;
}

export interface LocalCertificate {
  id: string;
  patientId: string;
  userId: string;
  type: string;
  date: string;
  contentData: any;
  createdAt: string;
  updatedAt: string;
}

export interface SyncQueueItem {
  id?: number;
  type: 'CREATE' | 'UPDATE' | 'DELETE';
  model: 'patient' | 'consultation' | 'prescription' | 'certificate';
  data: any;
  timestamp: string;
  synced: boolean;
}

const DB_NAME = 'docpoc-offline-db';
const DB_VERSION = 1;

export async function getDB(): Promise<IDBPDatabase> {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('patients')) {
        db.createObjectStore('patients', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('consultations')) {
        const store = db.createObjectStore('consultations', { keyPath: 'id' });
        store.createIndex('by-patient', 'patientId');
      }
      if (!db.objectStoreNames.contains('prescriptions')) {
        const store = db.createObjectStore('prescriptions', { keyPath: 'id' });
        store.createIndex('by-patient', 'patientId');
      }
      if (!db.objectStoreNames.contains('certificates')) {
        const store = db.createObjectStore('certificates', { keyPath: 'id' });
        store.createIndex('by-patient', 'patientId');
      }
      if (!db.objectStoreNames.contains('sync-queue')) {
        db.createObjectStore('sync-queue', { 
          keyPath: 'id', 
          autoIncrement: true 
        });
      }
    },
  });
}

// Helper to save a local record and queue sync
export async function saveLocalAndQueue(
  model: 'patient' | 'consultation' | 'prescription' | 'certificate',
  data: any,
  type: 'CREATE' | 'UPDATE' = 'CREATE'
) {
  const db = await getDB();
  const tx = db.transaction([model, 'sync-queue'], 'readwrite');
  
  // Save to local store
  await tx.objectStore(model).put({
    ...data,
    updatedAt: new Date().toISOString()
  });
  
  // Add to sync queue
  await tx.objectStore('sync-queue').add({
    type,
    model,
    data,
    timestamp: new Date().toISOString(),
    synced: false
  });
  
  await tx.done;
}

export async function getAllLocal<T>(model: string): Promise<T[]> {
  const db = await getDB();
  return db.getAll(model);
}

export async function getLocalById<T>(model: string, id: string): Promise<T | undefined> {
  const db = await getDB();
  return db.get(model, id);
}