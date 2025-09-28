import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/api';
import { LoginRequest } from '../types';
import { Heart, Shield, Users, Stethoscope, Activity, UserCheck, Eye, EyeOff } from 'lucide-react';

const Login: React.FC = () => {
  const [credentials, setCredentials] = useState<LoginRequest>({
    username: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authService.login(credentials);
      authService.setToken(response.token);
      navigate('/');
    } catch (err: any) {
      setError('Nom d\'utilisateur ou mot de passe incorrect');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex">
      {/* Section gauche - Informations et branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-12 flex-col justify-between text-white relative overflow-hidden">
        {/* Motif de fond décoratif */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 border border-white rounded-full"></div>
          <div className="absolute top-40 right-20 w-24 h-24 border border-white rounded-full"></div>
          <div className="absolute bottom-32 left-20 w-28 h-28 border border-white rounded-full"></div>
        </div>

        {/* Logo et titre principal */}
        <div className="relative z-10">
          <div className="flex items-center mb-8">
            <div className="bg-white bg-opacity-20 p-4 rounded-full mr-4">
              <Heart className="h-10 w-10 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">HospitalCare</h1>
              <p className="text-blue-100 text-lg">Système de Gestion Hospitalière</p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl font-bold leading-tight">
              Modernisez la gestion de votre établissement de santé
            </h2>
            <p className="text-xl text-blue-100 leading-relaxed">
              Une solution complète pour la gestion des patients, du personnel médical,
              des rendez-vous et de la facturation. Sécurisée, intuitive et conforme aux normes de santé.
            </p>
          </div>
        </div>

        {/* Fonctionnalités principales */}
        <div className="relative z-10 grid grid-cols-2 gap-6">
          <div className="bg-white bg-opacity-10 p-4 rounded-lg backdrop-blur-sm">
            <Users className="h-8 w-8 mb-3 text-blue-200" />
            <h3 className="font-semibold mb-2">Gestion Patients</h3>
            <p className="text-sm text-blue-100">Dossiers médicaux électroniques complets</p>
          </div>
          <div className="bg-white bg-opacity-10 p-4 rounded-lg backdrop-blur-sm">
            <Stethoscope className="h-8 w-8 mb-3 text-green-200" />
            <h3 className="font-semibold mb-2">Personnel Médical</h3>
            <p className="text-sm text-blue-100">Gestion du planning et des spécialisations</p>
          </div>
          <div className="bg-white bg-opacity-10 p-4 rounded-lg backdrop-blur-sm">
            <Activity className="h-8 w-8 mb-3 text-purple-200" />
            <h3 className="font-semibold mb-2">Suivi en Temps Réel</h3>
            <p className="text-sm text-blue-100">Tableaux de bord et analytics avancés</p>
          </div>
          <div className="bg-white bg-opacity-10 p-4 rounded-lg backdrop-blur-sm">
            <Shield className="h-8 w-8 mb-3 text-yellow-200" />
            <h3 className="font-semibold mb-2">Sécurité Maximale</h3>
            <p className="text-sm text-blue-100">Conformité RGPD and authentification sécurisée</p>
          </div>
        </div>
      </div>

      {/* Section droite - Formulaire de connexion */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo mobile */}
          <div className="lg:hidden text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">HospitalCare</h1>
            <p className="text-gray-600">Système de Gestion Hospitalière</p>
          </div>

          {/* Titre de connexion */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Connexion
            </h2>
            <p className="text-gray-600">
              Connectez-vous pour accéder au système de gestion
            </p>
          </div>

          {/* Formulaire */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-800">{error}</p>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                    Nom d'utilisateur
                  </label>
                  <input
                    id="username"
                    name="username"
                    type="text"
                    value={credentials.username}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                    placeholder="Entrez votre nom d'utilisateur"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Mot de passe
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={credentials.password}
                      onChange={handleChange}
                      className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                      placeholder="Entrez votre mot de passe"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-[1.02] disabled:scale-100 flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Connexion en cours...
                  </>
                ) : (
                  <>
                    <UserCheck className="w-5 h-5 mr-2" />
                    Se connecter
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Comptes de test */}
          <div className="mt-8 bg-gray-50 rounded-xl p-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-4 text-center">Comptes de test disponibles</h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-white p-3 rounded-lg border">
                <p className="font-medium text-blue-600">Administrateur</p>
                <p className="text-gray-600">admin / admin123</p>
              </div>
              <div className="bg-white p-3 rounded-lg border">
                <p className="font-medium text-green-600">Médecin</p>
                <p className="text-gray-600">doctor / doctor123</p>
              </div>
              <div className="bg-white p-3 rounded-lg border">
                <p className="font-medium text-purple-600">Infirmière</p>
                <p className="text-gray-600">nurse / nurse123</p>
              </div>
              <div className="bg-white p-3 rounded-lg border">
                <p className="font-medium text-orange-600">Réceptionniste</p>
                <p className="text-gray-600">receptionist / receptionist123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
