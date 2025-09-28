import React, { useState, useEffect } from 'react';
import { Appointment } from '../types';
import { appointmentService } from '../services/api';
import {
  Plus,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Filter
} from 'lucide-react';

const AppointmentManagement: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('ALL');

  const [newAppointment, setNewAppointment] = useState<Appointment>({
    patientId: 0,
    doctorId: 0,
    serviceId: 0,
    appointmentDate: '',
    status: 'SCHEDULED',
    reason: '',
    durationMinutes: 30,
    isEmergency: false
  });

  useEffect(() => {
    loadAppointments();
  }, [selectedDate]);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      const data = await appointmentService.getAll();
      setAppointments(data);
    } catch (error) {
      console.error('Erreur lors du chargement des rendez-vous:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'CANCELLED':
      case 'NO_SHOW':
        return <XCircle className="w-4 h-4 text-error" />;
      case 'IN_PROGRESS':
        return <Clock className="w-4 h-4 text-warning" />;
      default:
        return <AlertCircle className="w-4 h-4 text-info" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      'SCHEDULED': 'badge-info',
      'CONFIRMED': 'badge-success',
      'IN_PROGRESS': 'badge-warning',
      'COMPLETED': 'badge-success',
      'CANCELLED': 'badge-error',
      'NO_SHOW': 'badge-error',
      'RESCHEDULED': 'badge-warning'
    };
    return `badge ${statusMap[status as keyof typeof statusMap] || 'badge-ghost'}`;
  };

  const getStatusText = (status: string) => {
    const statusText = {
      'SCHEDULED': 'Programmé',
      'CONFIRMED': 'Confirmé',
      'IN_PROGRESS': 'En cours',
      'COMPLETED': 'Terminé',
      'CANCELLED': 'Annulé',
      'NO_SHOW': 'Absent',
      'RESCHEDULED': 'Reprogrammé'
    };
    return statusText[status as keyof typeof statusText] || status;
  };

  const timeSlots = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
  ];

  const mockPatients = [
    { id: 1, name: 'Marie Dubois' },
    { id: 2, name: 'Jean Dupont' },
    { id: 3, name: 'Sophie Bernard' }
  ];

  const mockDoctors = [
    { id: 1, name: 'Dr. Martin', specialization: 'Cardiologie' },
    { id: 2, name: 'Dr. Leroy', specialization: 'Pédiatrie' },
    { id: 3, name: 'Dr. Rousseau', specialization: 'Neurologie' }
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion des Rendez-vous</h1>
          <p className="text-gray-600 mt-1">Planifier et gérer les consultations</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nouveau RDV
        </button>
      </div>

      {/* Statistiques du jour */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="stats shadow bg-white">
          <div className="stat">
            <div className="stat-figure text-primary">
              <Calendar className="w-6 h-6" />
            </div>
            <div className="stat-title">Aujourd'hui</div>
            <div className="stat-value text-primary">24</div>
            <div className="stat-desc">Rendez-vous programmés</div>
          </div>
        </div>
        <div className="stats shadow bg-white">
          <div className="stat">
            <div className="stat-figure text-success">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div className="stat-title">Terminés</div>
            <div className="stat-value text-success">18</div>
            <div className="stat-desc">75% des RDV</div>
          </div>
        </div>
        <div className="stats shadow bg-white">
          <div className="stat">
            <div className="stat-figure text-warning">
              <Clock className="w-6 h-6" />
            </div>
            <div className="stat-title">En attente</div>
            <div className="stat-value text-warning">4</div>
            <div className="stat-desc">Patients en salle d'attente</div>
          </div>
        </div>
        <div className="stats shadow bg-white">
          <div className="stat">
            <div className="stat-figure text-error">
              <XCircle className="w-6 h-6" />
            </div>
            <div className="stat-title">Annulés</div>
            <div className="stat-value text-error">2</div>
            <div className="stat-desc">8% du total</div>
          </div>
        </div>
      </div>

      {/* Filtres et sélection de date */}
      <div className="card bg-white shadow-sm">
        <div className="card-body">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Date</span>
              </label>
              <input
                type="date"
                className="input input-bordered"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Statut</span>
              </label>
              <select
                className="select select-bordered"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="ALL">Tous les statuts</option>
                <option value="SCHEDULED">Programmé</option>
                <option value="CONFIRMED">Confirmé</option>
                <option value="IN_PROGRESS">En cours</option>
                <option value="COMPLETED">Terminé</option>
                <option value="CANCELLED">Annulé</option>
              </select>
            </div>
            <div className="flex gap-2 mt-6">
              <button className="btn btn-outline">
                <Filter className="w-4 h-4 mr-2" />
                Plus de filtres
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Planning des rendez-vous */}
      <div className="card bg-white shadow-xl">
        <div className="card-body">
          <h2 className="card-title mb-4">Planning du {new Date(selectedDate).toLocaleDateString('fr-FR', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}</h2>

          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>Heure</th>
                  <th>Patient</th>
                  <th>Médecin</th>
                  <th>Motif</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {timeSlots.map((time, index) => {
                  // Simulation de données pour démonstration
                  const hasAppointment = index % 3 === 0;
                  const appointment = hasAppointment ? {
                    id: index,
                    time,
                    patient: mockPatients[index % mockPatients.length],
                    doctor: mockDoctors[index % mockDoctors.length],
                    reason: ['Consultation générale', 'Suivi', 'Urgence'][index % 3],
                    status: ['SCHEDULED', 'CONFIRMED', 'COMPLETED'][index % 3],
                    isEmergency: index % 7 === 0
                  } : null;

                  return (
                    <tr key={time} className={hasAppointment ? '' : 'opacity-50'}>
                      <td className="font-mono font-bold">{time}</td>
                      <td>
                        {appointment ? (
                          <div className="flex items-center space-x-2">
                            <div className="avatar placeholder">
                              <div className="bg-neutral-focus text-neutral-content rounded-full w-8">
                                <span className="text-xs">
                                  {appointment.patient.name.split(' ').map(n => n[0]).join('')}
                                </span>
                              </div>
                            </div>
                            <span className="font-medium">{appointment.patient.name}</span>
                            {appointment.isEmergency && (
                              <span className="badge badge-error badge-xs">URGENCE</span>
                            )}
                          </div>
                        ) : (
                          <span className="text-gray-400">Libre</span>
                        )}
                      </td>
                      <td>
                        {appointment ? (
                          <div>
                            <div className="font-medium">{appointment.doctor.name}</div>
                            <div className="text-sm text-gray-500">{appointment.doctor.specialization}</div>
                          </div>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                      <td>
                        {appointment ? appointment.reason : <span className="text-gray-400">-</span>}
                      </td>
                      <td>
                        {appointment ? (
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(appointment.status)}
                            <span className={getStatusBadge(appointment.status)}>
                              {getStatusText(appointment.status)}
                            </span>
                          </div>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                      <td>
                        {appointment ? (
                          <div className="flex space-x-1">
                            <button className="btn btn-ghost btn-xs">Voir</button>
                            <button className="btn btn-ghost btn-xs">Modifier</button>
                            <button className="btn btn-ghost btn-xs text-error">Annuler</button>
                          </div>
                        ) : (
                          <button className="btn btn-ghost btn-xs btn-primary">
                            Réserver
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal d'ajout de rendez-vous */}
      {showAddModal && (
        <div className="modal modal-open">
          <div className="modal-box w-11/12 max-w-2xl">
            <h3 className="font-bold text-lg mb-4">Nouveau Rendez-vous</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Patient *</span>
                  </label>
                  <select className="select select-bordered" required>
                    <option value="">Sélectionner un patient</option>
                    {mockPatients.map((patient) => (
                      <option key={patient.id} value={patient.id}>
                        {patient.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Médecin *</span>
                  </label>
                  <select className="select select-bordered" required>
                    <option value="">Sélectionner un médecin</option>
                    {mockDoctors.map((doctor) => (
                      <option key={doctor.id} value={doctor.id}>
                        {doctor.name} - {doctor.specialization}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Date *</span>
                  </label>
                  <input
                    type="date"
                    className="input input-bordered"
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Heure *</span>
                  </label>
                  <select className="select select-bordered" required>
                    <option value="">Sélectionner une heure</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Durée (minutes)</span>
                  </label>
                  <select className="select select-bordered">
                    <option value="30">30 minutes</option>
                    <option value="45">45 minutes</option>
                    <option value="60">1 heure</option>
                    <option value="90">1h30</option>
                  </select>
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Type</span>
                  </label>
                  <select className="select select-bordered">
                    <option value="CONSULTATION">Consultation</option>
                    <option value="FOLLOW_UP">Suivi</option>
                    <option value="EMERGENCY">Urgence</option>
                    <option value="SURGERY">Chirurgie</option>
                  </select>
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Motif de consultation</span>
                </label>
                <textarea
                  className="textarea textarea-bordered h-20"
                  placeholder="Décrivez le motif de la consultation..."
                ></textarea>
              </div>

              <div className="form-control">
                <label className="cursor-pointer label">
                  <span className="label-text">Marquer comme urgence</span>
                  <input type="checkbox" className="checkbox checkbox-error" />
                </label>
              </div>

              <div className="modal-action">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="btn btn-ghost"
                >
                  Annuler
                </button>
                <button type="submit" className="btn btn-primary">
                  Créer Rendez-vous
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentManagement;
