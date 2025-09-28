import React, { useState, useEffect } from 'react';
import { Service } from '../types';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Filter,
  TrendingUp,
  Activity,
  CheckCircle,
  Clock,
  Star,
  Grid3X3,
  List,
  MoreVertical,
  MapPin,
  Phone,
  Users,
  Stethoscope,
  Building,
  Heart,
  Shield
} from 'lucide-react';

const ServiceManagement: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const [newService, setNewService] = useState<Service>({
    name: '',
    description: '',
    location: '',
    capacity: 0,
    phoneNumber: ''
  });

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      setLoading(true);
      // Simulation avec des données mockées
      setServices([
        {
          id: 1,
          name: 'Cardiologie',
          description: 'Spécialité médicale qui étudie le cœur et les maladies cardiovasculaires',
          location: 'Aile A - 2ème étage',
          capacity: 50,
          phoneNumber: '01-23-45-67-10'
        },
        {
          id: 2,
          name: 'Neurologie',
          description: 'Spécialité médicale clinique qui étudie l\'ensemble des maladies du système nerveux',
          location: 'Aile B - 3ème étage',
          capacity: 30,
          phoneNumber: '01-23-45-67-11'
        },
        {
          id: 3,
          name: 'Pédiatrie',
          description: 'Branche de la médecine consacrée aux enfants et aux adolescents',
          location: 'Aile C - 1er étage',
          capacity: 40,
          phoneNumber: '01-23-45-67-12'
        },
        {
          id: 4,
          name: 'Urgences',
          description: 'Service d\'accueil des urgences médicales et chirurgicales',
          location: 'Rez-de-chaussée',
          capacity: 25,
          phoneNumber: '01-23-45-67-15'
        },
        {
          id: 5,
          name: 'Chirurgie Générale',
          description: 'Spécialité chirurgicale qui traite les affections des organes abdominaux',
          location: 'Aile A - 4ème étage',
          capacity: 20,
          phoneNumber: '01-23-45-67-13'
        },
        {
          id: 6,
          name: 'Radiologie',
          description: 'Spécialité médicale qui utilise l\'imagerie médicale pour le diagnostic',
          location: 'Sous-sol',
          capacity: 15,
          phoneNumber: '01-23-45-67-14'
        }
      ]);
    } catch (error) {
      console.error('Erreur lors du chargement des services:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Simulation ajout
      const newServiceWithId = { ...newService, id: Date.now() };
      setServices([...services, newServiceWithId]);
      setShowAddModal(false);
      setNewService({
        name: '',
        description: '',
        location: '',
        capacity: 0,
        phoneNumber: ''
      });
    } catch (error) {
      console.error('Erreur lors de l\'ajout du service:', error);
    }
  };

  const handleDeleteService = async (id: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce service ?')) {
      try {
        setServices(services.filter(service => service.id !== id));
      } catch (error) {
        console.error('Erreur lors de la suppression du service:', error);
      }
    }
  };

  const filteredServices = services.filter(service => {
    const matchesSearch = searchTerm === '' ||
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.location?.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

  const getServiceIcon = (serviceName: string) => {
    const icons: { [key: string]: React.ReactNode } = {
      'Cardiologie': <Heart className="h-6 w-6" />,
      'Neurologie': <Activity className="h-6 w-6" />,
      'Pédiatrie': <Users className="h-6 w-6" />,
      'Urgences': <Shield className="h-6 w-6" />,
      'Chirurgie Générale': <Stethoscope className="h-6 w-6" />,
      'Radiologie': <Eye className="h-6 w-6" />
    };
    return icons[serviceName] || <Building className="h-6 w-6" />;
  };

  const getServiceColor = (serviceName: string) => {
    const colors: { [key: string]: string } = {
      'Cardiologie': 'from-red-500 to-red-600',
      'Neurologie': 'from-purple-500 to-purple-600',
      'Pédiatrie': 'from-blue-500 to-blue-600',
      'Urgences': 'from-orange-500 to-orange-600',
      'Chirurgie Générale': 'from-green-500 to-green-600',
      'Radiologie': 'from-indigo-500 to-indigo-600'
    };
    return colors[serviceName] || 'from-gray-500 to-gray-600';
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
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-xl shadow-lg text-white p-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold flex items-center mb-3">
              <Building className="h-10 w-10 text-indigo-200 mr-4" />
              Gestion des Services
            </h1>
            <p className="text-indigo-100 text-lg">
              Organisez et gérez tous vos services médicaux et départements
            </p>
            <div className="flex items-center mt-4 space-x-6">
              <div className="flex items-center">
                <Activity className="h-5 w-5 text-indigo-200 mr-2" />
                <span className="text-indigo-100">{services.length} services actifs</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-indigo-200 mr-2" />
                <span className="text-indigo-100">Mise à jour: Maintenant</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-white text-indigo-600 hover:bg-indigo-50 px-6 py-3 rounded-xl flex items-center transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
            >
              <Plus className="w-5 h-5 mr-2" />
              Nouveau Service
            </button>
          </div>
        </div>
      </div>

      {/* Statistiques principales redessinées */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Services</p>
              <p className="text-3xl font-bold text-indigo-600 mt-1">{services.length}</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600 font-medium">+2 ce mois</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl shadow-lg">
              <Building className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Capacité Totale</p>
              <p className="text-3xl font-bold text-blue-600 mt-1">{services.reduce((acc, service) => acc + (service.capacity || 0), 0)}</p>
              <div className="flex items-center mt-2">
                <CheckCircle className="h-4 w-4 text-blue-500 mr-1" />
                <span className="text-sm text-blue-600 font-medium">Lits disponibles</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
              <Users className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Services Critiques</p>
              <p className="text-3xl font-bold text-orange-600 mt-1">2</p>
              <div className="flex items-center mt-2">
                <Activity className="h-4 w-4 text-orange-500 mr-1" />
                <span className="text-sm text-orange-600 font-medium">Urgences & Réa</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg">
              <Shield className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Taux Occupation</p>
              <p className="text-3xl font-bold text-green-600 mt-1">78%</p>
              <div className="flex items-center mt-2">
                <Star className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600 font-medium">Optimal</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg">
              <Heart className="h-8 w-8 text-white" />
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
                placeholder="Rechercher par nom, description, localisation..."
                className="pl-12 pr-4 py-4 w-full border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-gray-50 hover:bg-white transition-all duration-200 text-gray-900 placeholder-gray-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="flex gap-3 items-center">
            <select
              className="px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white text-gray-900 font-medium min-w-[200px]"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="ALL">Tous les services</option>
              <option value="MEDICAL">Services médicaux</option>
              <option value="SURGICAL">Services chirurgicaux</option>
              <option value="DIAGNOSTIC">Services de diagnostic</option>
            </select>

            <div className="flex bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  viewMode === 'grid' 
                    ? 'bg-white shadow-sm text-indigo-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  viewMode === 'list' 
                    ? 'bg-white shadow-sm text-indigo-600' 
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
          <span>{filteredServices.length} service(s) trouvé(s)</span>
          <span>Triés par: Nom (A-Z)</span>
        </div>
      </div>

      {/* Grille des services complètement redessinée */}
      <div className={viewMode === 'grid'
        ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        : "space-y-4"
      }>
        {filteredServices.map((service) => (
          <div key={service.id} className={`bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden ${
            viewMode === 'grid' ? 'hover:scale-105' : ''
          }`}>
            <div className="p-6">
              {/* En-tête de la carte service */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className={`w-16 h-16 bg-gradient-to-br ${getServiceColor(service.name)} rounded-xl flex items-center justify-center text-white shadow-lg`}>
                      {getServiceIcon(service.name)}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white shadow-sm"></div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {service.name}
                    </h3>
                    <div className="flex items-center">
                      <span className="px-3 py-1 bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-full text-xs font-semibold">
                        ● Actif
                      </span>
                    </div>
                  </div>
                </div>
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              {/* Informations principales du service */}
              <div className="space-y-4 mb-6">
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                  <p className="text-sm text-gray-600 font-medium mb-1">Description</p>
                  <p className="text-sm text-gray-900">{service.description}</p>
                </div>

                {service.location && (
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="flex items-center text-sm text-blue-700">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span className="font-semibold">Localisation</span>
                    </div>
                    <span className="text-sm text-blue-700 font-semibold">{service.location}</span>
                  </div>
                )}

                {service.capacity && (
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-100">
                    <div className="flex items-center text-sm text-green-700">
                      <Users className="w-4 h-4 mr-2" />
                      <span className="font-semibold">Capacité</span>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                      {service.capacity} lits
                    </span>
                  </div>
                )}

                {service.phoneNumber && (
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg border border-purple-100">
                    <div className="flex items-center text-sm text-purple-700">
                      <Phone className="w-4 h-4 mr-2" />
                      <span className="font-semibold">Contact</span>
                    </div>
                    <span className="text-sm text-purple-700 font-semibold">{service.phoneNumber}</span>
                  </div>
                )}
              </div>

              {/* Actions de la carte */}
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setSelectedService(service);
                    setShowViewModal(true);
                  }}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center justify-center transition-colors font-medium"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Voir
                </button>
                <button
                  onClick={() => {
                    setSelectedService(service);
                    setShowEditModal(true);
                  }}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center justify-center transition-colors font-medium"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Modifier
                </button>
                <button
                  onClick={() => service.id && handleDeleteService(service.id)}
                  className="bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal d'ajout de service modernisé */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={() => setShowAddModal(false)}></div>
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full mx-auto z-10 max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 flex items-center">
                  <Plus className="h-6 w-6 text-indigo-600 mr-2" />
                  Nouveau Service
                </h3>
                <p className="text-gray-600 mt-1">Ajouter un nouveau service médical</p>
              </div>

              <form onSubmit={handleAddService} className="p-6">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nom du service *
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        value={newService.name}
                        onChange={(e) => setNewService({...newService, name: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Description
                      </label>
                      <textarea
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        rows={3}
                        value={newService.description}
                        onChange={(e) => setNewService({...newService, description: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Localisation
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        value={newService.location}
                        onChange={(e) => setNewService({...newService, location: e.target.value})}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Capacité (lits)
                        </label>
                        <input
                          type="number"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          value={newService.capacity || ''}
                          onChange={(e) => setNewService({...newService, capacity: parseInt(e.target.value) || 0})}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Téléphone
                        </label>
                        <input
                          type="tel"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                          value={newService.phoneNumber}
                          onChange={(e) => setNewService({...newService, phoneNumber: e.target.value})}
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
                    className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    Créer Service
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

export default ServiceManagement;
