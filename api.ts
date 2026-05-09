import type { Feedback, Patient, Report, User, Visit } from './types';

const API_BASE = 'http://127.0.0.1:5051';

const tokenHeaders = (): HeadersInit => {
  const token = localStorage.getItem('clinic_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

async function req<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${url}`, init);
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || 'Request failed');
  }
  return response.json() as Promise<T>;
}

export const login = (username: string, password: string) =>
  req<{ token: string; user: User }>('/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

export const register = (payload: {
  username: string;
  password: string;
  name: string;
  age: number;
  gender: string;
  grade_level: string;
  medical_history: string;
  allergies: string;
}) =>
  req<{ token: string; user: User }>('/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

export const me = () => req<User>('/me', { headers: tokenHeaders() });
export const listPatients = () => req<Patient[]>('/patients', { headers: tokenHeaders() });
export const createPatient = (payload: Omit<Patient, 'id'>) =>
  req<Patient>('/patients', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...tokenHeaders() },
    body: JSON.stringify(payload),
  });
export const updatePatient = (id: number, payload: Omit<Patient, 'id'>) =>
  req<Patient>(`/patients/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...tokenHeaders() },
    body: JSON.stringify(payload),
  });
export const deletePatient = (id: number) =>
  req<{ message: string }>(`/patients/${id}`, { method: 'DELETE', headers: tokenHeaders() });
export const getPatient = (id: number) =>
  req<{ patient: Patient; visits: Visit[] }>(`/patients/${id}`, { headers: tokenHeaders() });

export const listVisits = () => req<Visit[]>('/visits', { headers: tokenHeaders() });
export const createVisit = (payload: {
  patient_id: number;
  symptoms: string;
  temperature: number;
  notes: string;
  diagnosis: string;
}) =>
  req<Visit>('/visits', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...tokenHeaders() },
    body: JSON.stringify(payload),
  });
export const updateVisit = (id: number, payload: Partial<Visit>) =>
  req<Visit>(`/visits/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...tokenHeaders() },
    body: JSON.stringify(payload),
  });
export const deleteVisit = (id: number) =>
  req<{ message: string }>(`/visits/${id}`, { method: 'DELETE', headers: tokenHeaders() });

export const classify = (age: number, temperature: number, symptoms: string) =>
  req<{ classification: string; accuracy: number }>('/classify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...tokenHeaders() },
    body: JSON.stringify({ age, temperature, symptoms }),
  });

export const getReports = () => req<Report>('/reports', { headers: tokenHeaders() });
export const submitFeedback = (rating: number, comment: string) =>
  req<{ message: string }>('/feedback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...tokenHeaders() },
    body: JSON.stringify({ rating, comment }),
  });
export const getFeedback = () => req<Feedback[]>('/feedback', { headers: tokenHeaders() });
