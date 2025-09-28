import axios from 'axios';
import { LoginRequest, LoginResponse, Patient, Staff, Appointment, Service } from '../types';

const API_BASE_URL = 'http://localhost:8080/api';

// Configuration axios avec intercepteurs pour JWT
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token JWT aux requêtes
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour gérer les erreurs d'authentification
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Services d'authentification
export const authService = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('token');
  },

  getToken: (): string | null => {
    return localStorage.getItem('token');
  },

  setToken: (token: string) => {
    localStorage.setItem('token', token);
  }
};

// Services pour les patients
export const patientService = {
  getAll: async (): Promise<Patient[]> => {
    const response = await api.get('/patients');
    return response.data;
  },

  getById: async (id: number): Promise<Patient> => {
    const response = await api.get(`/patients/${id}`);
    return response.data;
  },

  create: async (patient: Patient): Promise<Patient> => {
    const response = await api.post('/patients', patient);
    return response.data;
  },

  update: async (id: number, patient: Patient): Promise<Patient> => {
    const response = await api.put(`/patients/${id}`, patient);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/patients/${id}`);
  },

  search: async (searchTerm: string): Promise<Patient[]> => {
    const response = await api.get(`/patients/search?q=${searchTerm}`);
    return response.data;
  }
};

// Services pour le personnel médical
export const staffService = {
  getAll: async (): Promise<Staff[]> => {
    const response = await api.get('/staff');
    return response.data;
  },

  getById: async (id: number): Promise<Staff> => {
    const response = await api.get(`/staff/${id}`);
    return response.data;
  },

  create: async (staff: Staff): Promise<Staff> => {
    const response = await api.post('/staff', staff);
    return response.data;
  },

  update: async (id: number, staff: Staff): Promise<Staff> => {
    const response = await api.put(`/staff/${id}`, staff);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/staff/${id}`);
  },

  getAvailable: async (): Promise<Staff[]> => {
    const response = await api.get('/staff/available');
    return response.data;
  }
};

// Services pour les rendez-vous
export const appointmentService = {
  getAll: async (): Promise<Appointment[]> => {
    const response = await api.get('/appointments');
    return response.data;
  },

  getById: async (id: number): Promise<Appointment> => {
    const response = await api.get(`/appointments/${id}`);
    return response.data;
  },

  create: async (appointment: Appointment): Promise<Appointment> => {
    const response = await api.post('/appointments', appointment);
    return response.data;
  },

  update: async (id: number, appointment: Appointment): Promise<Appointment> => {
    const response = await api.put(`/appointments/${id}`, appointment);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/appointments/${id}`);
  },

  getByPatient: async (patientId: number): Promise<Appointment[]> => {
    const response = await api.get(`/appointments/patient/${patientId}`);
    return response.data;
  },

  getByDoctor: async (doctorId: number): Promise<Appointment[]> => {
    const response = await api.get(`/appointments/doctor/${doctorId}`);
    return response.data;
  }
};

// Services pour les services médicaux
export const serviceService = {
  getAll: async (): Promise<Service[]> => {
    const response = await api.get('/services');
    return response.data;
  },

  getById: async (id: number): Promise<Service> => {
    const response = await api.get(`/services/${id}`);
    return response.data;
  },

  create: async (service: Service): Promise<Service> => {
    const response = await api.post('/services', service);
    return response.data;
  },

  update: async (id: number, service: Service): Promise<Service> => {
    const response = await api.put(`/services/${id}`, service);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/services/${id}`);
  }
};

export default api;
