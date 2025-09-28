import React, { useState, useEffect } from 'react';
import { Staff } from '../types';
import { staffService } from '../services/api';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  UserCheck,
  Stethoscope,
  GraduationCap,
  Award,
  Phone,
  Mail,
  Calendar,
  TrendingUp,
  Users,
  Clock,
  Filter,
  Grid3X3,
  List,
  MoreVertical,
  Star,
  Heart,
  Activity,
  CheckCircle
} from 'lucide-react';

const StaffManagement: React.FC = () => {
  const [staff, setStaff] = useState<Staff[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [filterSpecialization, setFilterSpecialization] = useState('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const [newStaff, setNewStaff] = useState<Staff>({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: 'MALE',
    phoneNumber: '',
    email: '',
    address: '',
    specialization: '',
    qualification: '',
    licenseNumber: '',
    hireDate: '',
    salary: 0,
    isAvailable: true
  });

  useEffect(() => {
    loadStaff();
  }, []);

  const loadStaff = async () => {
    try {
      setLoading(true);
      const data = await staffService.getAll();
      setStaff(data);
    } catch (error) {
      console.error('Erreur lors du chargement du personnel:', error);
      // Utilisation de données mockées pour la démonstration
      setStaff([
        {
          id: 1,
          firstName: 'Jean',
          lastName: 'Martin',
          employeeNumber: 'EMP17390493662895FB',
          specialization: 'Cardiologie',
          qualification: 'Docteur en Médecine',
          licenseNumber: 'MD12345',
          email: 'jean.martin@hospital.com',
          phoneNumber: '01-23-45-67-89',
          isAvailable: true,
          hireDate: '2010-01-15'
        },
        {
          id: 2,
          firstName: 'Anne',
          lastName: 'Leroy',
          employeeNumber: 'EMP17390493663257AF6',
          specialization: 'Pédiatrie',
          qualification: 'Docteur en Médecine',
          licenseNumber: 'MD67890',
          email: 'anne.leroy@hospital.com',
          phoneNumber: '01-23-45-67-90',
          isAvailable: true,
          hireDate: '2015-03-20'
        },
        {
          id: 3,
          firstName: 'Paul',
          lastName: 'Rousseau',
          employeeNumber: 'EMP17390493634495D8',
          specialization: 'Neurologie',
          qualification: 'Docteur en Médecine',
          licenseNumber: 'MD11111',
          email: 'paul.rousseau@hospital.com',
          phoneNumber: '01-23-45-67-91',
          isAvailable: true,
          hireDate: '2018-06-01'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await staffService.create(newStaff);
      setShowAddModal(false);
      setNewStaff({
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        gender: 'MALE',
        phoneNumber: '',
        email: '',
        address: '',
        specialization: '',
        qualification: '',
        licenseNumber: '',
        hireDate: '',
        salary: 0,
        isAvailable: true
      });
      loadStaff();
    } catch (error) {
      console.error('Erreur lors de l\'ajout du personnel:', error);
    }
  };

  const specializations = [
    'Cardiologie', 'Neurologie', 'Pédiatrie', 'Chirurgie', 'Radiologie',
    'Anesthésie', 'Urgences', 'Gynécologie', 'Psychiatrie', 'Dermatologie'
  ];

  const filteredStaff = staff.filter(member => {
    const matchesSearch = searchTerm === '' ||
      member.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.specialization?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSpecialization = filterSpecialization === 'ALL' ||
      member.specialization === filterSpecialization;

    return matchesSearch && matchesSpecialization;
  });

  const getSpecializationColor = (specialization: string) => {
    const colors: { [key: string]: string } = {
      'Cardiologie': 'bg-red-100 text-red-800',
      'Neurologie': 'bg-purple-100 text-purple-800',
      'Pédiatrie': 'bg-blue-100 text-blue-800',
      'Chirurgie': 'bg-green-100 text-green-800',
      'Radiologie': 'bg-indigo-100 text-indigo-800',
      'Anesthésie': 'bg-yellow-100 text-yellow-800',
    };
    return colors[specialization] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* En-tête principal amélioré */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg text-white p-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold flex items-center mb-3">
              <Users className="h-10 w-10 text-blue-200 mr-4" />
              Gestion du Personnel
            </h1>
            <p className="text-blue-100 text-lg">
              Gérez votre équipe médicale et administrative avec efficacité
            </p>
            <div className="flex items-center mt-4 space-x-6">
              <div className="flex items-center">
                <Activity className="h-5 w-5 text-blue-200 mr-2" />
                <span className="text-blue-100">{staff.filter(s => s.isAvailable).length} disponibles</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-blue-200 mr-2" />
                <span className="text-blue-100">Mise à jour: Maintenant</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-xl flex items-center transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
            >
              <Plus className="w-5 h-5 mr-2" />
              Nouveau Personnel
            </button>
          </div>
        </div>
      </div>

      {/* Statistiques principales redessinées */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Personnel</p>
              <p className="text-3xl font-bold text-blue-600 mt-1">{staff.length}</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600 font-medium">+5% ce mois</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
              <UserCheck className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Médecins</p>
              <p className="text-3xl font-bold text-green-600 mt-1">{staff.filter(s => s.qualification?.includes('Docteur')).length}</p>
              <div className="flex items-center mt-2">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600 font-medium">Spécialistes actifs</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg">
              <Stethoscope className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Disponibles</p>
              <p className="text-3xl font-bold text-purple-600 mt-1">{staff.filter(s => s.isAvailable).length}</p>
              <div className="flex items-center mt-2">
                <Activity className="h-4 w-4 text-purple-500 mr-1" />
                <span className="text-sm text-purple-600 font-medium">En service</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg">
              <Heart className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Spécialisations</p>
              <p className="text-3xl font-bold text-orange-600 mt-1">{Array.from(new Set(staff.map(s => s.specialization).filter(Boolean))).length}</p>
              <div className="flex items-center mt-2">
                <Star className="h-4 w-4 text-orange-500 mr-1" />
                <span className="text-sm text-orange-600 font-medium">Domaines couverts</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Barre de recherche et filtres améliorés */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row gap-4 items-center">
          <div className="flex-1 w-full">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Rechercher par nom, spécialisation, qualification..."
                className="pl-12 pr-4 py-4 w-full border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 hover:bg-white transition-all duration-200 text-gray-900 placeholder-gray-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="flex gap-3 items-center">
            <select
              className="px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 font-medium min-w-[200px]"
              value={filterSpecialization}
              onChange={(e) => setFilterSpecialization(e.target.value)}
            >
              <option value="ALL">Toutes les spécialisations</option>
              {specializations.map((spec) => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>

            <div className="flex bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  viewMode === 'grid' 
                    ? 'bg-white shadow-sm text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  viewMode === 'list' 
                    ? 'bg-white shadow-sm text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>

            <button className="flex items-center px-4 py-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all duration-200 text-gray-700 font-medium">
              <Filter className="w-4 h-4 mr-2" />
              Filtres avancés
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <span>{filteredStaff.length} membre(s) trouvé(s)</span>
          <span>Triés par: Nom (A-Z)</span>
        </div>
      </div>

      {/* Grille du personnel complètement redessinée */}
      {loading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className={viewMode === 'grid'
          ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
          : "space-y-4"
        }>
          {filteredStaff.map((member) => (
            <div key={member.id} className={`bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden ${
              viewMode === 'grid' ? 'hover:scale-105' : ''
            }`}>
              <div className="p-6">
                {/* En-tête de la carte amélioré */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg">
                        {member.firstName.charAt(0)}{member.lastName.charAt(0)}
                      </div>
                      {member.isAvailable && (
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white shadow-sm"></div>
                      )}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {member.firstName} {member.lastName}
                      </h3>
                      <p className="text-sm text-gray-500 font-medium mb-2">{member.employeeNumber}</p>
                      <div className="flex items-center">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          member.isAvailable 
                            ? 'bg-green-100 text-green-700 border border-green-200' 
                            : 'bg-red-100 text-red-700 border border-red-200'
                        }`}>
                          {member.isAvailable ? '● Disponible' : '● Indisponible'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>

                {/* Informations principales redessinées */}
                <div className="space-y-4 mb-6">
                  {member.specialization && (
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-100">
                      <div className="flex items-center text-sm text-blue-700">
                        <Stethoscope className="w-4 h-4 mr-2" />
                        <span className="font-semibold">Spécialisation</span>
                      </div>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                        {member.specialization}
                      </span>
                    </div>
                  )}

                  {member.qualification && (
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-100">
                      <div className="flex items-center text-sm text-green-700">
                        <GraduationCap className="w-4 h-4 mr-2" />
                        <span className="font-semibold">Qualification</span>
                      </div>
                      <span className="text-sm text-green-700 font-semibold">{member.qualification}</span>
                    </div>
                  )}

                  {member.licenseNumber && (
                    <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg border border-purple-100">
                      <div className="flex items-center text-sm text-purple-700">
                        <Award className="w-4 h-4 mr-2" />
                        <span className="font-semibold">N° Licence</span>
                      </div>
                      <span className="text-sm text-purple-700 font-mono font-semibold">{member.licenseNumber}</span>
                    </div>
                  )}

                  {member.hireDate && (
                    <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-100">
                      <div className="flex items-center text-sm text-orange-700">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span className="font-semibold">Date d'embauche</span>
                      </div>
                      <span className="text-sm text-orange-700 font-semibold">{new Date(member.hireDate).toLocaleDateString('fr-FR')}</span>
                    </div>
                  )}
                </div>

                {/* Informations de contact redessinées */}
                <div className="border-t border-gray-100 pt-4 mb-4">
                  <div className="space-y-3">
                    {member.phoneNumber && (
                      <div className="flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors">
                        <Phone className="w-4 h-4 mr-3 text-gray-400" />
                        <span className="font-medium">{member.phoneNumber}</span>
                      </div>
                    )}
                    {member.email && (
                      <div className="flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors">
                        <Mail className="w-4 h-4 mr-3 text-gray-400" />
                        <span className="font-medium">{member.email}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions de la carte */}
                <div className="flex gap-2">
                  <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center justify-center transition-colors font-medium">
                    <Eye className="w-4 h-4 mr-2" />
                    Voir
                  </button>
                  <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center justify-center transition-colors font-medium">
                    <Edit className="w-4 h-4 mr-2" />
                    Modifier
                  </button>
                  <button className="bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg flex items-center justify-center transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal d'ajout de personnel amélioré */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={() => setShowAddModal(false)}></div>
            <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full mx-auto z-10 max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 flex items-center">
                  <Plus className="h-6 w-6 text-blue-600 mr-2" />
                  Nouveau Personnel Médical
                </h3>
                <p className="text-gray-600 mt-1">Ajouter un nouveau membre au personnel hospitalier</p>
              </div>

              <form onSubmit={handleAddStaff} className="p-6">
                <div className="space-y-6">
                  {/* Informations personnelles */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Informations Personnelles</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Prénom *
                        </label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          value={newStaff.firstName}
                          onChange={(e) => setNewStaff({...newStaff, firstName: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nom *
                        </label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          value={newStaff.lastName}
                          onChange={(e) => setNewStaff({...newStaff, lastName: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          value={newStaff.email}
                          onChange={(e) => setNewStaff({...newStaff, email: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Téléphone
                        </label>
                        <input
                          type="tel"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          value={newStaff.phoneNumber}
                          onChange={(e) => setNewStaff({...newStaff, phoneNumber: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Informations professionnelles */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Informations Professionnelles</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Spécialisation
                        </label>
                        <select
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          value={newStaff.specialization}
                          onChange={(e) => setNewStaff({...newStaff, specialization: e.target.value})}
                        >
                          <option value="">Sélectionner une spécialisation</option>
                          {specializations.map((spec) => (
                            <option key={spec} value={spec}>{spec}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Qualification
                        </label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          value={newStaff.qualification}
                          onChange={(e) => setNewStaff({...newStaff, qualification: e.target.value})}
                          placeholder="Ex: Docteur en Médecine"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          N° de Licence
                        </label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          value={newStaff.licenseNumber}
                          onChange={(e) => setNewStaff({...newStaff, licenseNumber: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Date d'embauche
                        </label>
                        <input
                          type="date"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          value={newStaff.hireDate}
                          onChange={(e) => setNewStaff({...newStaff, hireDate: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 mt-8 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Créer Personnel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffManagement;
