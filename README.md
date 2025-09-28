# 🏥 Système de Gestion Hospitalière

Un système de gestion hospitalière moderne et complet développé avec Spring Boot et React TypeScript.

## 🌟 Fonctionnalités

### 📊 **Tableau de Bord**
- Vue d'ensemble complète avec statistiques en temps réel
- Graphiques et métriques de performance
- Notifications et alertes importantes

### 👥 **Gestion des Patients**
- Dossiers patients complets avec toutes les informations médicales
- Recherche et filtrage avancés
- Gestion des assurances et contacts d'urgence
- Historique médical et allergies

### 👨‍⚕️ **Personnel Médical**
- Gestion complète du personnel (médecins, infirmières, personnel administratif)
- Spécialisations et qualifications
- Planning et disponibilités
- Licences professionnelles

### 📅 **Rendez-vous**
- Planification et gestion des rendez-vous
- Calendrier interactif
- Statuts des consultations (programmé, confirmé, terminé, annulé)

### 🏢 **Services Médicaux**
- Gestion des différents services hospitaliers
- Capacités et localisations
- Taux d'occupation et statistiques

### 💰 **Facturation**
- Gestion complète des factures patients
- Suivi des paiements et échéances
- Modes de paiement multiples
- Intégration assurances

## 🛠️ Technologies Utilisées

### Backend
- **Java 21** avec Spring Boot 3.5.6
- **Spring Security** pour l'authentification JWT
- **Spring Data JPA** avec Hibernate
- **PostgreSQL** comme base de données principale
- **Redis** pour le cache et les sessions
- **Maven** pour la gestion des dépendances

### Frontend
- **React 18** avec TypeScript
- **Tailwind CSS** pour le styling moderne
- **Lucide React** pour les icônes
- **React Router** pour la navigation
- **Axios** pour les appels API

### Infrastructure
- **Docker & Docker Compose** pour le déploiement
- **PostgreSQL** en conteneur
- **Redis** en conteneur

## 🚀 Installation et Configuration

### Prérequis
- Java 21+
- Node.js 18+
- Docker & Docker Compose
- Git

### 1. Cloner le projet
```bash
git clone https://github.com/GOLITI/hospital-management.git
cd hospital-management
```

### 2. Configuration de la base de données
```bash
# Démarrer PostgreSQL et Redis avec Docker
docker-compose up -d postgres redis
```

### 3. Backend (Spring Boot)
```bash
# Installer et démarrer le backend
./mvnw clean install
./mvnw spring-boot:run
```

### 4. Frontend (React)
```bash
# Aller dans le dossier frontend
cd frontend

# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm start
```

### 5. Accès à l'application
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080
- Base de données: localhost:5432

## 👥 Comptes de Test

L'application inclut des comptes de test pour chaque rôle :

| Rôle | Nom d'utilisateur | Mot de passe |
|------|------------------|--------------|
| Administrateur | `admin` | `admin123` |
| Médecin | `doctor` | `doctor123` |
| Infirmière | `nurse` | `nurse123` |
| Réceptionniste | `receptionist` | `receptionist123` |

## 📱 Interface Utilisateur

### Design Moderne
- Interface responsive et mobile-friendly
- Thème sombre/clair
- Animations fluides et transitions
- Cartes interactives avec effets hover

### Navigation Intuitive
- Menu latéral avec navigation claire
- Breadcrumb et fil d'Ariane
- Recherche globale intégrée

### Fonctionnalités Avancées
- Vue grille et liste pour tous les modules
- Filtres et tri dynamiques
- Export des données (PDF, Excel)
- Notifications en temps réel

## 🔧 Configuration

### Variables d'environnement
Créer un fichier `.env` dans le dossier backend :

```env
# Base de données
SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/hospital_db
SPRING_DATASOURCE_USERNAME=hospital_user
SPRING_DATASOURCE_PASSWORD=hospital_password

# Redis
SPRING_REDIS_HOST=localhost
SPRING_REDIS_PORT=6379

# JWT
JWT_SECRET=your-secret-key-here
JWT_EXPIRATION=86400000

# Profil actif
SPRING_PROFILES_ACTIVE=dev
```

## 📊 Base de Données

### Entités Principales
- **Users** - Gestion des utilisateurs et authentification
- **Patients** - Informations détaillées des patients
- **Staff** - Personnel médical et administratif
- **Appointments** - Rendez-vous et consultations
- **Services** - Services hospitaliers
- **Billing** - Facturation et paiements

### Relations
- Relations One-to-Many et Many-to-Many
- Contraintes d'intégrité référentielle
- Index optimisés pour les performances

## 🔒 Sécurité

### Authentification
- JWT (JSON Web Tokens)
- Hashage des mots de passe avec BCrypt
- Sessions sécurisées avec Redis

### Autorisation
- Contrôle d'accès basé sur les rôles (RBAC)
- Endpoints protégés par rôle
- Validation des données côté serveur

## 📈 Performance

### Optimisations Backend
- Cache Redis pour les données fréquentes
- Pagination pour les grandes listes
- Requêtes JPA optimisées

### Optimisations Frontend
- Code splitting avec React.lazy()
- Memoization des composants
- Gestion d'état optimisée

## 🧪 Tests

### Backend
```bash
./mvnw test
```

### Frontend
```bash
cd frontend
npm test
```

## 📦 Déploiement

### Docker Production
```bash
# Build et démarrage complet
docker-compose up --build -d
```

### Build Frontend pour Production
```bash
cd frontend
npm run build
```

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Contact

- **Développeur**: GOLITI
- **GitHub**: [@GOLITI](https://github.com/GOLITI)
- **Projet**: [hospital-management](https://github.com/GOLITI/hospital-management)

## 🙏 Remerciements

- Spring Boot pour le framework backend robuste
- React et TypeScript pour l'interface moderne
- Tailwind CSS pour le design system
- Lucide pour les icônes élégantes
- Docker pour la containerisation

---

⭐ **N'hésitez pas à mettre une étoile si ce projet vous plaît !**
