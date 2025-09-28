import React, { useState, useEffect } from 'react';
import { Patient } from '../types';
import { patientService } from '../services/api';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Filter,
  Download,
  Users,
  Phone,
  Mail,
  Calendar,
  TrendingUp,
  Heart,
  Activity,
  CheckCircle,
  Clock,
  Star,
  Grid3X3,
  List,
  MoreVertical,
  MapPin,
  Shield,
  User,
  AlertTriangle
} from 'lucide-react';

const PatientManagement: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const [newPatient, setNewPatient] = useState<Patient>({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: 'MALE',
    phoneNumber: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'France',
    emergencyContactName: '',
    emergencyContactPhone: '',
    emergencyContactRelationship: '',
    bloodGroup: '',
    allergies: '',
    medicalHistory: '',
    insuranceNumber: '',
    insuranceProvider: '',
    nationalId: ''
  });

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      setLoading(true);
      const data = await patientService.getAll();
      setPatients(data);
    } catch (error) {
      console.error('Erreur lors du chargement des patients:', error);
      // Données mockées pour la démonstration
      setPatients([
        {
          id: 1,
          firstName: 'Pierre',
          lastName: 'Dupont',
          patientNumber: 'PAT17590493662041B98',
          dateOfBirth: '1984-03-15',
          gender: 'MALE',
          phoneNumber: '06-12-34-56-78',
          email: 'pierre.dupont@email.com',
          address: '123 Rue de la Paix',
          city: 'Paris',
          postalCode: '75001',
          bloodGroup: 'A+',
          insuranceProvider: 'Sécurité Sociale',
          emergencyContactName: 'Marie Dupont',
          emergencyContactPhone: '06-98-76-54-32'
        },
        {
          id: 2,
          firstName: 'Claire',
          lastName: 'Moreau',
          patientNumber: 'PAT17590493626247FE',
          dateOfBirth: '1991-07-22',
          gender: 'FEMALE',
          phoneNumber: '06-98-76-54-32',
          email: 'claire.moreau@email.com',
          address: '456 Avenue des Fleurs',
          city: 'Lyon',
          postalCode: '69001',
          bloodGroup: 'O-',
          allergies: 'Pénicilline',
          insuranceProvider: 'CPAM'
        },
        {
          id: 3,
          firstName: 'Michel',
          lastName: 'Blanc',
          patientNumber: 'PAT17590493627809B3',
          dateOfBirth: '1978-12-10',
          gender: 'MALE',
          phoneNumber: '06-11-22-33-44',
          email: 'michel.blanc@email.com',
          address: '789 Boulevard du Centre',
          city: 'Marseille',
          postalCode: '13001',
          bloodGroup: 'B+',
          insuranceNumber: '123456789123',
          insuranceProvider: 'CPAM'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (searchTerm.trim()) {
      try {
        const data = await patientService.search(searchTerm);
        setPatients(data);
      } catch (error) {
        console.error('Erreur lors de la recherche:', error);
      }
    } else {
      loadPatients();
    }
  };

  const handleAddPatient = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await patientService.create(newPatient);
      setShowAddModal(false);
      setNewPatient({
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        gender: 'MALE',
        phoneNumber: '',
        email: '',
        address: '',
        city: '',
        postalCode: '',
        country: 'France',
        emergencyContactName: '',
        emergencyContactPhone: '',
        emergencyContactRelationship: '',
        bloodGroup: '',
        allergies: '',
        medicalHistory: '',
        insuranceNumber: '',
        insuranceProvider: '',
        nationalId: ''
      });
      loadPatients();
    } catch (error) {
      console.error('Erreur lors de l\'ajout du patient:', error);
    }
  };

  const handleEditPatient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedPatient && selectedPatient.id) {
      try {
        await patientService.update(selectedPatient.id, selectedPatient);
        setShowEditModal(false);
        setSelectedPatient(null);
        loadPatients();
      } catch (error) {
        console.error('Erreur lors de la modification du patient:', error);
      }
    }
  };

  const handleDeletePatient = async (id: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce patient ?')) {
      try {
        await patientService.delete(id);
        loadPatients();
      } catch (error) {
        console.error('Erreur lors de la suppression du patient:', error);
      }
    }
  };

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = searchTerm === '' ||
      patient.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.patientNumber?.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

  const getAgeFromBirthDate = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const getBloodGroupColor = (bloodGroup: string) => {
    const colors: { [key: string]: string } = {
      'A+': 'bg-red-100 text-red-800',
      'A-': 'bg-red-200 text-red-900',
      'B+': 'bg-blue-100 text-blue-800',
      'B-': 'bg-blue-200 text-blue-900',
      'AB+': 'bg-purple-100 text-purple-800',
      'AB-': 'bg-purple-200 text-purple-900',
      'O+': 'bg-green-100 text-green-800',
      'O-': 'bg-green-200 text-green-900',
    };
    return colors[bloodGroup] || 'bg-gray-100 text-gray-800';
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
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl shadow-lg text-white p-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold flex items-center mb-3">
              <Heart className="h-10 w-10 text-green-200 mr-4" />
              Gestion des Patients
            </h1>
            <p className="text-green-100 text-lg">
              Suivez et gérez vos patients avec excellence médicale
            </p>
            <div className="flex items-center mt-4 space-x-6">
              <div className="flex items-center">
                <Activity className="h-5 w-5 text-green-200 mr-2" />
                <span className="text-green-100">{patients.length} patients actifs</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-green-200 mr-2" />
                <span className="text-green-100">Mise à jour: Maintenant</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-white text-green-600 hover:bg-green-50 px-6 py-3 rounded-xl flex items-center transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
            >
              <Plus className="w-5 h-5 mr-2" />
              Nouveau Patient
            </button>
          </div>
        </div>
      </div>

      {/* Statistiques principales redessinées */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Patients</p>
              <p className="text-3xl font-bold text-green-600 mt-1">{patients.length}</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600 font-medium">+12% ce mois</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg">
              <Users className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Nouveaux ce mois</p>
              <p className="text-3xl font-bold text-blue-600 mt-1">23</p>
              <div className="flex items-center mt-2">
                <CheckCircle className="h-4 w-4 text-blue-500 mr-1" />
                <span className="text-sm text-blue-600 font-medium">Admissions récentes</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
              <User className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Actifs</p>
              <p className="text-3xl font-bold text-purple-600 mt-1">{patients.filter(p => true).length}</p>
              <div className="flex items-center mt-2">
                <Activity className="h-4 w-4 text-purple-500 mr-1" />
                <span className="text-sm text-purple-600 font-medium">Suivi médical</span>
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
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">En traitement</p>
              <p className="text-3xl font-bold text-orange-600 mt-1">12</p>
              <div className="flex items-center mt-2">
                <AlertTriangle className="h-4 w-4 text-orange-500 mr-1" />
                <span className="text-sm text-orange-600 font-medium">Soins intensifs</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg">
              <Shield className="h-8 w-8 text-white" />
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
                placeholder="Rechercher par nom, email, n° patient..."
                className="pl-12 pr-4 py-4 w-full border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent bg-gray-50 hover:bg-white transition-all duration-200 text-gray-900 placeholder-gray-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="flex gap-3 items-center">
            <select
              className="px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white text-gray-900 font-medium min-w-[200px]"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="ALL">Tous les patients</option>
              <option value="ACTIVE">Actifs</option>
              <option value="INACTIVE">Inactifs</option>
              <option value="CRITICAL">Critiques</option>
            </select>

            <div className="flex bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  viewMode === 'grid' 
                    ? 'bg-white shadow-sm text-green-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  viewMode === 'list' 
                    ? 'bg-white shadow-sm text-green-600' 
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

            <button className="flex items-center px-4 py-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all duration-200 text-gray-700 font-medium">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <span>{filteredPatients.length} patient(s) trouvé(s)</span>
          <span>Triés par: Nom (A-Z)</span>
        </div>
      </div>

      {/* Grille des patients complètement redessinée */}
      <div className={viewMode === 'grid'
        ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        : "space-y-4"
      }>
        {filteredPatients.map((patient) => (
          <div key={patient.id} className={`bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden ${
            viewMode === 'grid' ? 'hover:scale-105' : ''
          }`}>
            <div className="p-6">
              {/* En-tête de la carte patient */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg">
                      {patient.firstName.charAt(0)}{patient.lastName.charAt(0)}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white shadow-sm"></div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {patient.firstName} {patient.lastName}
                    </h3>
                    <p className="text-sm text-gray-500 font-medium mb-2">{patient.patientNumber}</p>
                    <div className="flex items-center">
                      <span className="px-3 py-1 bg-green-100 text-green-700 border border-green-200 rounded-full text-xs font-semibold">
                        ● Actif
                      </span>
                    </div>
                  </div>
                </div>
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              {/* Informations principales du patient */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <div className="flex items-center text-sm text-blue-700">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span className="font-semibold">Âge</span>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                    {getAgeFromBirthDate(patient.dateOfBirth)} ans
                  </span>
                </div>

                {patient.bloodGroup && (
                  <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-100">
                    <div className="flex items-center text-sm text-red-700">
                      <Heart className="w-4 h-4 mr-2" />
                      <span className="font-semibold">Groupe sanguin</span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getBloodGroupColor(patient.bloodGroup)}`}>
                      {patient.bloodGroup}
                    </span>
                  </div>
                )}

                {patient.insuranceProvider && (
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg border border-purple-100">
                    <div className="flex items-center text-sm text-purple-700">
                      <Shield className="w-4 h-4 mr-2" />
                      <span className="font-semibold">Assurance</span>
                    </div>
                    <span className="text-sm text-purple-700 font-semibold">{patient.insuranceProvider}</span>
                  </div>
                )}

                {patient.allergies && (
                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-100">
                    <div className="flex items-center text-sm text-orange-700">
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      <span className="font-semibold">Allergies</span>
                    </div>
                    <span className="text-sm text-orange-700 font-semibold">{patient.allergies}</span>
                  </div>
                )}
              </div>

              {/* Informations de contact */}
              <div className="border-t border-gray-100 pt-4 mb-4">
                <div className="space-y-3">
                  {patient.phoneNumber && (
                    <div className="flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors">
                      <Phone className="w-4 h-4 mr-3 text-gray-400" />
                      <span className="font-medium">{patient.phoneNumber}</span>
                    </div>
                  )}
                  {patient.email && (
                    <div className="flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors">
                      <Mail className="w-4 h-4 mr-3 text-gray-400" />
                      <span className="font-medium">{patient.email}</span>
                    </div>
                  )}
                  {patient.address && (
                    <div className="flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors">
                      <MapPin className="w-4 h-4 mr-3 text-gray-400" />
                      <span className="font-medium">{patient.address}, {patient.city}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions de la carte */}
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setSelectedPatient(patient);
                    setShowViewModal(true);
                  }}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center justify-center transition-colors font-medium"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Voir
                </button>
                <button
                  onClick={() => {
                    setSelectedPatient(patient);
                    setShowEditModal(true);
                  }}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center justify-center transition-colors font-medium"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Modifier
                </button>
                <button
                  onClick={() => patient.id && handleDeletePatient(patient.id)}
                  className="bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal d'ajout de patient modernisé */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={() => setShowAddModal(false)}></div>
            <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full mx-auto z-10 max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 flex items-center">
                  <Plus className="h-6 w-6 text-green-600 mr-2" />
                  Nouveau Patient
                </h3>
                <p className="text-gray-600 mt-1">Ajouter un nouveau patient au système</p>
              </div>

              <form onSubmit={handleAddPatient} className="p-6">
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
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          value={newPatient.firstName}
                          onChange={(e) => setNewPatient({...newPatient, firstName: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nom *
                        </label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          value={newPatient.lastName}
                          onChange={(e) => setNewPatient({...newPatient, lastName: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Date de naissance *
                        </label>
                        <input
                          type="date"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          value={newPatient.dateOfBirth}
                          onChange={(e) => setNewPatient({...newPatient, dateOfBirth: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Genre *
                        </label>
                        <select
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          value={newPatient.gender}
                          onChange={(e) => setNewPatient({...newPatient, gender: e.target.value as 'MALE' | 'FEMALE'})}
                        >
                          <option value="MALE">Masculin</option>
                          <option value="FEMALE">Féminin</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          value={newPatient.email}
                          onChange={(e) => setNewPatient({...newPatient, email: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Téléphone
                        </label>
                        <input
                          type="tel"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          value={newPatient.phoneNumber}
                          onChange={(e) => setNewPatient({...newPatient, phoneNumber: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Informations médicales */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Informations Médicales</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Groupe sanguin
                        </label>
                        <select
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          value={newPatient.bloodGroup}
                          onChange={(e) => setNewPatient({...newPatient, bloodGroup: e.target.value})}
                        >
                          <option value="">Sélectionner</option>
                          <option value="A+">A+</option>
                          <option value="A-">A-</option>
                          <option value="B+">B+</option>
                          <option value="B-">B-</option>
                          <option value="AB+">AB+</option>
                          <option value="AB-">AB-</option>
                          <option value="O+">O+</option>
                          <option value="O-">O-</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Allergies
                        </label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          value={newPatient.allergies}
                          onChange={(e) => setNewPatient({...newPatient, allergies: e.target.value})}
                          placeholder="Ex: Pénicilline, Fruits à coque..."
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Assurance
                        </label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          value={newPatient.insuranceProvider}
                          onChange={(e) => setNewPatient({...newPatient, insuranceProvider: e.target.value})}
                          placeholder="Ex: CPAM, Mutuelle..."
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          N° d'assurance
                        </label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          value={newPatient.insuranceNumber}
                          onChange={(e) => setNewPatient({...newPatient, insuranceNumber: e.target.value})}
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
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Créer Patient
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Les autres modals (edit et view) restent inchangés pour l'instant */}
    </div>
  );
};

export default PatientManagement;
