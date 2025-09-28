// Types pour l'authentification
export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'ADMIN' | 'DOCTOR' | 'NURSE' | 'RECEPTIONIST' | 'PHARMACIST' | 'LAB_TECHNICIAN' | 'RADIOLOGIST' | 'PATIENT';
  isEnabled: boolean;
}

// Types pour les patients
export interface Patient {
  id?: number;
  patientNumber?: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  phoneNumber?: string;
  email?: string;
  address?: string;
  city?: string;
  postalCode?: string;
  country?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  emergencyContactRelationship?: string;
  bloodGroup?: string;
  allergies?: string;
  medicalHistory?: string;
  insuranceNumber?: string;
  insuranceProvider?: string;
  nationalId?: string;
}

// Types pour le personnel médical
export interface Staff {
  id?: number;
  employeeNumber?: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: string;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  phoneNumber?: string;
  email?: string;
  address?: string;
  specialization?: string;
  qualification?: string;
  licenseNumber?: string;
  hireDate?: string;
  salary?: number;
  isAvailable?: boolean;
}

// Types pour les rendez-vous
export interface Appointment {
  id?: number;
  appointmentNumber?: string;
  patientId: number;
  doctorId: number;
  serviceId: number;
  appointmentDate: string;
  durationMinutes?: number;
  status: 'SCHEDULED' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW' | 'RESCHEDULED';
  reason?: string;
  notes?: string;
  symptoms?: string;
  diagnosis?: string;
  treatmentPlan?: string;
  prescription?: string;
  followUpRequired?: boolean;
  followUpDate?: string;
  consultationFee?: number;
  isEmergency?: boolean;
}

// Types pour les services médicaux
export interface Service {
  id?: number;
  name: string;
  description?: string;
  location?: string;
  capacity?: number;
  phoneNumber?: string;
}

// Types pour les admissions
export interface Admission {
  id?: number;
  admissionNumber?: string;
  patientId: number;
  serviceId: number;
  attendingDoctorId: number;
  admissionDate: string;
  dischargeDate?: string;
  status: 'ADMITTED' | 'DISCHARGED' | 'TRANSFERRED' | 'EMERGENCY';
  roomNumber?: string;
  bedNumber?: string;
  admissionReason?: string;
  diagnosis?: string;
  treatmentPlan?: string;
  dischargeSummary?: string;
  dischargeInstructions?: string;
  dailyRoomCharge?: number;
  totalCharges?: number;
  isInsuranceCovered?: boolean;
}
