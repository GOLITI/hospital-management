import React, { useState } from 'react';
import {
  Users,
  UserCheck,
  Calendar,
  CreditCard,
  TrendingUp,
  Activity,
  AlertCircle,
  Clock,
  Heart,
  Stethoscope,
  ArrowUpRight,
  Bell,
  Star,
  CheckCircle,
  Eye,
  MapPin,
  DollarSign,
  BarChart3
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const [stats] = useState({
    totalPatients: 1247,
    activeStaff: 89,
    todayAppointments: 34,
    pendingBills: 156,
    monthlyRevenue: 245600,
    occupancyRate: 78
  });

  const recentAppointments = [
    { id: 1, patient: 'Marie Dubois', doctor: 'Dr. Martin', time: '09:00', status: 'confirmed' },
    { id: 2, patient: 'Jean Dupont', doctor: 'Dr. Leroy', time: '10:30', status: 'pending' },
    { id: 3, patient: 'Sophie Bernard', doctor: 'Dr. Rousseau', time: '14:00', status: 'completed' },
    { id: 4, patient: 'Pierre Moreau', doctor: 'Dr. Martin', time: '15:30', status: 'confirmed' },
  ];

  const recentAdmissions = [
    { id: 1, patient: 'Claire Petit', room: '205A', doctor: 'Dr. Dubois', date: '2024-01-15' },
    { id: 2, patient: 'Michel Blanc', room: '312B', doctor: 'Dr. Garcia', date: '2024-01-14' },
    { id: 3, patient: 'Anne Roux', room: '108C', doctor: 'Dr. Leroy', date: '2024-01-14' },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-700 border border-green-200 px-3 py-1 rounded-full text-xs font-semibold';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border border-yellow-200 px-3 py-1 rounded-full text-xs font-semibold';
      case 'completed':
        return 'bg-blue-100 text-blue-700 border border-blue-200 px-3 py-1 rounded-full text-xs font-semibold';
      default:
        return 'bg-gray-100 text-gray-700 border border-gray-200 px-3 py-1 rounded-full text-xs font-semibold';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed': return '● Confirmé';
      case 'pending': return '● En attente';
      case 'completed': return '● Terminé';
      default: return status;
    }
  };

  return (
    <div className="space-y-8">
      {/* En-tête principal redessiné */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-xl shadow-lg text-white p-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold flex items-center mb-3">
              <Heart className="h-10 w-10 text-blue-200 mr-4" />
              Tableau de Bord Hospitalier
            </h1>
            <p className="text-blue-100 text-lg">
              Vue d'ensemble complète de votre établissement de santé
            </p>
            <div className="flex items-center mt-4 space-x-6">
              <div className="flex items-center">
                <Activity className="h-5 w-5 text-blue-200 mr-2" />
                <span className="text-blue-100">{stats.activeStaff} personnel actif</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-blue-200 mr-2" />
                <span className="text-blue-100">Mise à jour: Maintenant</span>
              </div>
              <div className="flex items-center">
                <Bell className="h-5 w-5 text-blue-200 mr-2" />
                <span className="text-blue-100">3 alertes</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <p className="text-blue-100 text-sm mb-1">Taux d'occupation</p>
              <p className="text-3xl font-bold text-white">{stats.occupancyRate}%</p>
              <div className="w-full bg-white/20 rounded-full h-2 mt-2">
                <div
                  className="bg-white rounded-full h-2 transition-all duration-300"
                  style={{ width: `${stats.occupancyRate}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques principales redessinées */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Patients</p>
              <p className="text-3xl font-bold text-blue-600 mt-1">{stats.totalPatients.toLocaleString()}</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600 font-medium">+12% ce mois</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
              <Users className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Personnel Actif</p>
              <p className="text-3xl font-bold text-green-600 mt-1">{stats.activeStaff}</p>
              <div className="flex items-center mt-2">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600 font-medium">Tous disponibles</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg">
              <UserCheck className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">RDV Aujourd'hui</p>
              <p className="text-3xl font-bold text-purple-600 mt-1">{stats.todayAppointments}</p>
              <div className="flex items-center mt-2">
                <Calendar className="h-4 w-4 text-purple-500 mr-1" />
                <span className="text-sm text-purple-600 font-medium">8 en cours</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg">
              <Calendar className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Revenus Mensuels</p>
              <p className="text-3xl font-bold text-orange-600 mt-1">{(stats.monthlyRevenue / 1000).toFixed(0)}K€</p>
              <div className="flex items-center mt-2">
                <ArrowUpRight className="h-4 w-4 text-orange-500 mr-1" />
                <span className="text-sm text-orange-600 font-medium">+8% vs mois dernier</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg">
              <DollarSign className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Section d'activité récente redessinée */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Rendez-vous récents */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900 flex items-center">
              <Calendar className="h-6 w-6 text-blue-600 mr-2" />
              Rendez-vous Récents
            </h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center">
              Voir tout
              <ArrowUpRight className="h-4 w-4 ml-1" />
            </button>
          </div>
          <div className="space-y-4">
            {recentAppointments.map((appointment) => (
              <div key={appointment.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {appointment.patient.split(' ').map(n => n.charAt(0)).join('')}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{appointment.patient}</p>
                      <p className="text-sm text-gray-600">{appointment.doctor}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{appointment.time}</p>
                    <span className={getStatusBadge(appointment.status)}>
                      {getStatusText(appointment.status)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Admissions récentes */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900 flex items-center">
              <Stethoscope className="h-6 w-6 text-green-600 mr-2" />
              Admissions Récentes
            </h3>
            <button className="text-green-600 hover:text-green-700 text-sm font-medium flex items-center">
              Voir tout
              <ArrowUpRight className="h-4 w-4 ml-1" />
            </button>
          </div>
          <div className="space-y-4">
            {recentAdmissions.map((admission) => (
              <div key={admission.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {admission.patient.split(' ').map(n => n.charAt(0)).join('')}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{admission.patient}</p>
                      <p className="text-sm text-gray-600">{admission.doctor}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-sm text-gray-600 mb-1">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span className="font-medium">Chambre {admission.room}</span>
                    </div>
                    <p className="text-xs text-gray-500">{new Date(admission.date).toLocaleDateString('fr-FR')}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section de métriques avancées */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center">
            <BarChart3 className="h-6 w-6 text-purple-600 mr-2" />
            Métriques de Performance
          </h3>
          <select className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 font-medium">
            <option>Cette semaine</option>
            <option>Ce mois</option>
            <option>Ce trimestre</option>
          </select>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-100">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mx-auto mb-3 flex items-center justify-center">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <p className="text-2xl font-bold text-blue-600">98.5%</p>
            <p className="text-sm text-blue-700 font-medium">Satisfaction Patient</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg border border-green-100">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full mx-auto mb-3 flex items-center justify-center">
              <Activity className="h-8 w-8 text-white" />
            </div>
            <p className="text-2xl font-bold text-green-600">2.3min</p>
            <p className="text-sm text-green-700 font-medium">Temps d'attente moyen</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-100">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full mx-auto mb-3 flex items-center justify-center">
              <Star className="h-8 w-8 text-white" />
            </div>
            <p className="text-2xl font-bold text-purple-600">4.8/5</p>
            <p className="text-sm text-purple-700 font-medium">Note globale</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

