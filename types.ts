export type Role = 'admin' | 'student';

export type User = {
  id: number;
  username: string;
  role: Role;
  patient_id?: number;
};

export type Patient = {
  id: number;
  name: string;
  age: number;
  gender: string;
  grade_level: string;
  medical_history: string;
  allergies: string;
};

export type Visit = {
  id: number;
  patient_id: number;
  patient_name?: string;
  symptoms: string;
  temperature: number;
  notes: string;
  diagnosis: string;
  classification: string;
  date: string;
};

export type Feedback = {
  id: number;
  user_id: number;
  username: string;
  rating: number;
  comment: string;
  created_at: string;
};

export type Report = {
  total_patients: number;
  total_visits: number;
  most_common_illness: string;
  condition_distribution: { classification: string; count: number; percentage: number }[];
  mean_visits_per_patient: number;
  ai_accuracy_rate: number;
  peak_visits_day: string;
  health_insight: string;
  confusion_matrix: number[][];
};
