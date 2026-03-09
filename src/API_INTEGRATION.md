# 🚀 Allô Dakar - Intégration API Complète

## ✅ Backend Fonctionnel Supabase

L'application est maintenant connectée à un vrai backend Supabase avec toutes les fonctionnalités implémentées.

### 📡 Architecture

```
Frontend (React) 
    ↓ API Calls
Server (Hono on Supabase Edge Functions)
    ↓ KV Store
Database (Supabase PostgreSQL via kv_store)
```

## 🔐 Authentification

### Inscription
- **POST** `/auth/register`
- Crée un nouveau compte utilisateur (Client ou Chauffeur)
- Initialise automatiquement le wallet avec solde 0
- Stocke les données utilisateur dans le KV store

### Connexion  
- **POST** `/auth/login`
- Vérifie les identifiants
- Retourne les informations utilisateur

## 💰 Wallet (Portefeuille)

### Récupérer le wallet
- **GET** `/wallet/:userId`
- Retourne le solde et l'état du PIN

### Configuration du PIN
- **POST** `/wallet/setup-pin`
- Crée un code PIN à 4 chiffres
- Requis pour accéder au wallet

### Vérification du PIN
- **POST** `/wallet/verify-pin`
- Vérifie le code PIN avant transactions

### Dépôt
- **POST** `/wallet/deposit`
- Méthodes: Wave, Orange Money, Yass
- Ajoute de l'argent au wallet
- Crée une transaction

### Retrait
- **POST** `/wallet/withdraw`
- Retire de l'argent vers mobile money
- Vérifie le solde disponible
- Crée une transaction

### Transfert
- **POST** `/wallet/transfer`
- Transfert gratuit entre utilisateurs
- Recherche par numéro de téléphone
- Débit/crédit simultané

### Historique
- **GET** `/transactions/:userId`
- Liste toutes les transactions

## 🚗 Réservations & Courses

### Créer une réservation (Client)
- **POST** `/bookings/create`
- Type: voyage ou colis
- Status: waiting

### Réservation active
- **GET** `/bookings/active/:userId`
- Récupère la réservation en cours

### Réservations disponibles (Chauffeur)
- **GET** `/bookings/pending`
- Liste des réservations en attente

### Accepter une réservation (Chauffeur)
- **POST** `/bookings/accept`
- Change le status à "accepted"
- Assigne le chauffeur

### Démarrer une course
- **POST** `/bookings/start`
- Status passe à "in_progress"

### Terminer une course
- **POST** `/bookings/complete`
- Calcule la commission (5%)
- Débite le client
- Crédite le chauffeur
- Crée les transactions

### Annuler
- **POST** `/bookings/cancel`
- Annule la réservation

## 📊 Modèle Économique

### Commission
- **5%** sur chaque paiement de course
- Exemple: Course 10,000 FCFA
  - Client paie: 10,000 FCFA
  - Chauffeur reçoit: 9,500 FCFA
  - Commission: 500 FCFA

### Transferts
- **Gratuits** entre utilisateurs Allô Dakar
- Encourage l'utilisation du wallet

## 🗄️ Structure des Données (KV Store)

```typescript
// Users
user:{userId} → { id, name, email, phone, type, createdAt }
user:email:{email} → userId
user:phone:{phone} → userId
user:password:{userId} → password (hash en production)

// Wallet
wallet:{userId} → { balance, hasPinCode, pinCode, userId }

// Transactions
transactions:{userId} → Transaction[]

// Bookings
booking:{bookingId} → Booking
active_booking:{userId} → bookingId
active_ride:{driverId} → bookingId
pending_bookings → bookingId[]
```

## 🔧 Frontend API Client

### Import
```typescript
import { authApi, walletApi, bookingsApi } from '../lib/api';
```

### Utilisation
```typescript
// Inscription
const { data, error } = await authApi.register({
  name, email, phone, password, type: 'client'
});

// Dépôt
const { data, error } = await walletApi.deposit(
  userId, amount, 'wave', phoneNumber
);

// Créer réservation
const { data, error } = await bookingsApi.create(
  userId, 'voyage', pickup, destination, details
);
```

## 🔄 Context API Integration

Le `AppContext` est connecté au backend et :
- Sauvegarde l'utilisateur dans localStorage
- Synchronise le wallet avec l'API
- Rafraîchit automatiquement les données
- Gère les réservations actives

## 🎯 Prochaines Étapes

### Pour tester :
1. Inscrivez-vous comme Client
2. Inscrivez-vous comme Chauffeur (autre compte)
3. Créez un PIN pour votre wallet
4. Déposez de l'argent
5. Créez une réservation (Client)
6. Acceptez la course (Chauffeur)
7. Terminez la course
8. Vérifiez les transactions

### Pour production :
- [ ] Hasher les passwords (bcrypt)
- [ ] Hasher les PIN codes
- [ ] Ajouter JWT pour les sessions
- [ ] Rate limiting
- [ ] Validation des données
- [ ] Logs d'audit
- [ ] Webhooks pour mobile money
- [ ] Notifications push
- [ ] Géolocalisation temps réel
- [ ] Chat client-chauffeur

## 📝 Notes Importantes

⚠️ **Sécurité** : Les passwords et PIN sont stockés en clair pour le prototype. En production, TOUJOURS hasher avec bcrypt/argon2.

⚠️ **Paiements Mobile Money** : Les intégrations Wave/Orange Money/Yass nécessitent des API keys et webhooks réels.

✅ **KV Store** : Flexible et parfait pour le prototypage. Pour la production à grande échelle, considérez des tables PostgreSQL normalisées.
