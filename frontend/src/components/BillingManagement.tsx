import React, { useState, useEffect } from 'react';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Filter,
  Download,
  TrendingUp,
  Activity,
  CheckCircle,
  Clock,
  Star,
  Grid3X3,
  List,
  MoreVertical,
  DollarSign,
  CreditCard,
  FileText,
  AlertTriangle,
  Calendar,
  User
} from 'lucide-react';

interface Bill {
  id?: number;
  billNumber?: string;
  patientName: string;
  patientId: number;
  serviceNames: string[];
  totalAmount: number;
  paidAmount: number;
  remainingAmount: number;
  status: 'PENDING' | 'PAID' | 'OVERDUE' | 'CANCELLED' | 'PARTIAL';
  billDate: string;
  dueDate: string;
  paymentMethod?: 'CASH' | 'CARD' | 'INSURANCE' | 'TRANSFER';
  insuranceCovered: boolean;
  notes?: string;
}

const BillingManagement: React.FC = () => {
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const [newBill, setNewBill] = useState<Bill>({
    patientName: '',
    patientId: 0,
    serviceNames: [],
    totalAmount: 0,
    paidAmount: 0,
    remainingAmount: 0,
    status: 'PENDING',
    billDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    insuranceCovered: false
  });

  useEffect(() => {
    loadBills();
  }, []);

  const loadBills = async () => {
    try {
      setLoading(true);
      // Simulation avec des données mockées
      setBills([
        {
          id: 1,
          billNumber: 'BILL-2024-001',
          patientName: 'Pierre Dupont',
          patientId: 1,
          serviceNames: ['Cardiologie', 'Analyses de sang'],
          totalAmount: 450.00,
          paidAmount: 450.00,
          remainingAmount: 0,
          status: 'PAID',
          billDate: '2024-01-15',
          dueDate: '2024-02-15',
          paymentMethod: 'INSURANCE',
          insuranceCovered: true
        },
        {
          id: 2,
          billNumber: 'BILL-2024-002',
          patientName: 'Claire Moreau',
          patientId: 2,
          serviceNames: ['Pédiatrie', 'Vaccinations'],
          totalAmount: 180.00,
          paidAmount: 100.00,
          remainingAmount: 80.00,
          status: 'PARTIAL',
          billDate: '2024-01-20',
          dueDate: '2024-02-20',
          paymentMethod: 'CARD',
          insuranceCovered: false
        },
        {
          id: 3,
          billNumber: 'BILL-2024-003',
          patientName: 'Michel Blanc',
          patientId: 3,
          serviceNames: ['Neurologie', 'IRM'],
          totalAmount: 850.00,
          paidAmount: 0,
          remainingAmount: 850.00,
          status: 'PENDING',
          billDate: '2024-01-25',
          dueDate: '2024-02-25',
          insuranceCovered: true
        },
        {
          id: 4,
          billNumber: 'BILL-2024-004',
          patientName: 'Sophie Bernard',
          patientId: 4,
          serviceNames: ['Urgences', 'Radiologie'],
          totalAmount: 320.00,
          paidAmount: 0,
          remainingAmount: 320.00,
          status: 'OVERDUE',
          billDate: '2023-12-15',
          dueDate: '2024-01-15',
          paymentMethod: 'CASH',
          insuranceCovered: false
        },
        {
          id: 5,
          billNumber: 'BILL-2024-005',
          patientName: 'Anne Roux',
          patientId: 5,
          serviceNames: ['Chirurgie Générale'],
          totalAmount: 1200.00,
          paidAmount: 1200.00,
          remainingAmount: 0,
          status: 'PAID',
          billDate: '2024-01-22',
          dueDate: '2024-02-22',
          paymentMethod: 'INSURANCE',
          insuranceCovered: true
        }
      ]);
    } catch (error) {
      console.error('Erreur lors du chargement des factures:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBill = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newBillWithId = {
        ...newBill,
        id: Date.now(),
        billNumber: `BILL-2024-${String(bills.length + 1).padStart(3, '0')}`,
        remainingAmount: newBill.totalAmount - newBill.paidAmount
      };
      setBills([...bills, newBillWithId]);
      setShowAddModal(false);
      setNewBill({
        patientName: '',
        patientId: 0,
        serviceNames: [],
        totalAmount: 0,
        paidAmount: 0,
        remainingAmount: 0,
        status: 'PENDING',
        billDate: new Date().toISOString().split('T')[0],
        dueDate: '',
        insuranceCovered: false
      });
    } catch (error) {
      console.error('Erreur lors de l\'ajout de la facture:', error);
    }
  };

  const handleDeleteBill = async (id: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette facture ?')) {
      try {
        setBills(bills.filter(bill => bill.id !== id));
      } catch (error) {
        console.error('Erreur lors de la suppression de la facture:', error);
      }
    }
  };

  const filteredBills = bills.filter(bill => {
    const matchesSearch = searchTerm === '' ||
      bill.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.billNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.serviceNames.some(service => service.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = filterStatus === 'ALL' || bill.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      'PAID': 'bg-green-100 text-green-700 border-green-200',
      'PENDING': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'OVERDUE': 'bg-red-100 text-red-700 border-red-200',
      'PARTIAL': 'bg-blue-100 text-blue-700 border-blue-200',
      'CANCELLED': 'bg-gray-100 text-gray-700 border-gray-200'
    };
    return colors[status] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  const getStatusText = (status: string) => {
    const texts: { [key: string]: string } = {
      'PAID': '● Payé',
      'PENDING': '● En attente',
      'OVERDUE': '● En retard',
      'PARTIAL': '● Partiellement payé',
      'CANCELLED': '● Annulé'
    };
    return texts[status] || status;
  };

  const getPaymentMethodIcon = (method?: string) => {
    switch (method) {
      case 'CARD': return <CreditCard className="w-4 h-4" />;
      case 'CASH': return <DollarSign className="w-4 h-4" />;
      case 'INSURANCE': return <FileText className="w-4 h-4" />;
      case 'TRANSFER': return <Activity className="w-4 h-4" />;
      default: return <DollarSign className="w-4 h-4" />;
    }
  };

  const totalRevenue = bills.reduce((sum, bill) => sum + bill.paidAmount, 0);
  const pendingAmount = bills.reduce((sum, bill) => sum + bill.remainingAmount, 0);
  const overdueCount = bills.filter(bill => bill.status === 'OVERDUE').length;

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
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-xl shadow-lg text-white p-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold flex items-center mb-3">
              <DollarSign className="h-10 w-10 text-emerald-200 mr-4" />
              Gestion de la Facturation
            </h1>
            <p className="text-emerald-100 text-lg">
              Gérez les factures, paiements et revenus de votre établissement
            </p>
            <div className="flex items-center mt-4 space-x-6">
              <div className="flex items-center">
                <Activity className="h-5 w-5 text-emerald-200 mr-2" />
                <span className="text-emerald-100">{bills.length} factures actives</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-emerald-200 mr-2" />
                <span className="text-emerald-100">Mise à jour: Maintenant</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-white text-emerald-600 hover:bg-emerald-50 px-6 py-3 rounded-xl flex items-center transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
            >
              <Plus className="w-5 h-5 mr-2" />
              Nouvelle Facture
            </button>
          </div>
        </div>
      </div>

      {/* Statistiques principales redessinées */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Revenus Totaux</p>
              <p className="text-3xl font-bold text-emerald-600 mt-1">{totalRevenue.toLocaleString()}€</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600 font-medium">+15% ce mois</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-lg">
              <DollarSign className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">En Attente</p>
              <p className="text-3xl font-bold text-orange-600 mt-1">{pendingAmount.toLocaleString()}€</p>
              <div className="flex items-center mt-2">
                <Clock className="h-4 w-4 text-orange-500 mr-1" />
                <span className="text-sm text-orange-600 font-medium">À encaisser</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg">
              <Clock className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Factures Payées</p>
              <p className="text-3xl font-bold text-green-600 mt-1">{bills.filter(b => b.status === 'PAID').length}</p>
              <div className="flex items-center mt-2">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600 font-medium">Complètes</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg">
              <CheckCircle className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">En Retard</p>
              <p className="text-3xl font-bold text-red-600 mt-1">{overdueCount}</p>
              <div className="flex items-center mt-2">
                <AlertTriangle className="h-4 w-4 text-red-500 mr-1" />
                <span className="text-sm text-red-600 font-medium">Action requise</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg">
              <AlertTriangle className="h-8 w-8 text-white" />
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
                placeholder="Rechercher par patient, n° facture, service..."
                className="pl-12 pr-4 py-4 w-full border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-gray-50 hover:bg-white transition-all duration-200 text-gray-900 placeholder-gray-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="flex gap-3 items-center">
            <select
              className="px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white text-gray-900 font-medium min-w-[200px]"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="ALL">Toutes les factures</option>
              <option value="PAID">Payées</option>
              <option value="PENDING">En attente</option>
              <option value="OVERDUE">En retard</option>
              <option value="PARTIAL">Partiellement payées</option>
              <option value="CANCELLED">Annulées</option>
            </select>

            <div className="flex bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  viewMode === 'grid' 
                    ? 'bg-white shadow-sm text-emerald-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  viewMode === 'list' 
                    ? 'bg-white shadow-sm text-emerald-600' 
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
          <span>{filteredBills.length} facture(s) trouvée(s)</span>
          <span>Triées par: Date (Plus récentes)</span>
        </div>
      </div>

      {/* Grille des factures complètement redessinée */}
      <div className={viewMode === 'grid'
        ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        : "space-y-4"
      }>
        {filteredBills.map((bill) => (
          <div key={bill.id} className={`bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden ${
            viewMode === 'grid' ? 'hover:scale-105' : ''
          }`}>
            <div className="p-6">
              {/* En-tête de la carte facture */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg">
                      {bill.patientName.split(' ').map(n => n.charAt(0)).join('')}
                    </div>
                    <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white shadow-sm ${
                      bill.status === 'PAID' ? 'bg-green-400' : 
                      bill.status === 'OVERDUE' ? 'bg-red-400' : 'bg-yellow-400'
                    }`}></div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {bill.patientName}
                    </h3>
                    <p className="text-sm text-gray-500 font-medium mb-2">{bill.billNumber}</p>
                    <div className="flex items-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(bill.status)}`}>
                        {getStatusText(bill.status)}
                      </span>
                    </div>
                  </div>
                </div>
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              {/* Informations principales de la facture */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg border border-emerald-100">
                  <div className="flex items-center text-sm text-emerald-700">
                    <DollarSign className="w-4 h-4 mr-2" />
                    <span className="font-semibold">Montant Total</span>
                  </div>
                  <span className="text-lg font-bold text-emerald-700">
                    {bill.totalAmount.toLocaleString()}€
                  </span>
                </div>

                {bill.remainingAmount > 0 && (
                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-100">
                    <div className="flex items-center text-sm text-orange-700">
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      <span className="font-semibold">Restant à payer</span>
                    </div>
                    <span className="text-sm text-orange-700 font-semibold">
                      {bill.remainingAmount.toLocaleString()}€
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <div className="flex items-center text-sm text-blue-700">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span className="font-semibold">Échéance</span>
                  </div>
                  <span className="text-sm text-blue-700 font-semibold">
                    {new Date(bill.dueDate).toLocaleDateString('fr-FR')}
                  </span>
                </div>

                {bill.paymentMethod && (
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg border border-purple-100">
                    <div className="flex items-center text-sm text-purple-700">
                      {getPaymentMethodIcon(bill.paymentMethod)}
                      <span className="font-semibold ml-2">Mode de paiement</span>
                    </div>
                    <span className="text-sm text-purple-700 font-semibold">
                      {bill.paymentMethod}
                    </span>
                  </div>
                )}
              </div>

              {/* Services facturés */}
              <div className="border-t border-gray-100 pt-4 mb-4">
                <p className="text-sm font-semibold text-gray-700 mb-2">Services facturés:</p>
                <div className="flex flex-wrap gap-1">
                  {bill.serviceNames.map((service, index) => (
                    <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs">
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions de la carte */}
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setSelectedBill(bill);
                    setShowViewModal(true);
                  }}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center justify-center transition-colors font-medium"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Voir
                </button>
                <button
                  onClick={() => {
                    setSelectedBill(bill);
                    setShowEditModal(true);
                  }}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center justify-center transition-colors font-medium"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Modifier
                </button>
                <button
                  onClick={() => bill.id && handleDeleteBill(bill.id)}
                  className="bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal d'ajout de facture modernisé */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={() => setShowAddModal(false)}></div>
            <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full mx-auto z-10 max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 flex items-center">
                  <Plus className="h-6 w-6 text-emerald-600 mr-2" />
                  Nouvelle Facture
                </h3>
                <p className="text-gray-600 mt-1">Créer une nouvelle facture pour un patient</p>
              </div>

              <form onSubmit={handleAddBill} className="p-6">
                <div className="space-y-6">
                  {/* Informations patient */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Informations Patient</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nom du patient *
                        </label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                          value={newBill.patientName}
                          onChange={(e) => setNewBill({...newBill, patientName: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          ID Patient *
                        </label>
                        <input
                          type="number"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                          value={newBill.patientId || ''}
                          onChange={(e) => setNewBill({...newBill, patientId: parseInt(e.target.value) || 0})}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Informations facture */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Détails de la Facture</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Montant total *
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                          value={newBill.totalAmount || ''}
                          onChange={(e) => {
                            const total = parseFloat(e.target.value) || 0;
                            setNewBill({
                              ...newBill,
                              totalAmount: total,
                              remainingAmount: total - newBill.paidAmount
                            });
                          }}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Montant payé
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                          value={newBill.paidAmount || ''}
                          onChange={(e) => {
                            const paid = parseFloat(e.target.value) || 0;
                            setNewBill({
                              ...newBill,
                              paidAmount: paid,
                              remainingAmount: newBill.totalAmount - paid
                            });
                          }}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Date d'échéance *
                        </label>
                        <input
                          type="date"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                          value={newBill.dueDate}
                          onChange={(e) => setNewBill({...newBill, dueDate: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Statut
                        </label>
                        <select
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                          value={newBill.status}
                          onChange={(e) => setNewBill({...newBill, status: e.target.value as any})}
                        >
                          <option value="PENDING">En attente</option>
                          <option value="PAID">Payé</option>
                          <option value="PARTIAL">Partiellement payé</option>
                          <option value="OVERDUE">En retard</option>
                        </select>
                      </div>
                    </div>
                    <div className="mt-4">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          className="rounded border-gray-300 text-emerald-600 shadow-sm focus:border-emerald-300 focus:ring focus:ring-emerald-200 focus:ring-opacity-50"
                          checked={newBill.insuranceCovered}
                          onChange={(e) => setNewBill({...newBill, insuranceCovered: e.target.checked})}
                        />
                        <span className="ml-2 text-sm text-gray-700">Couvert par l'assurance</span>
                      </label>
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
                    className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    Créer Facture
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

export default BillingManagement;
