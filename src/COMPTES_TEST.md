# 🧪 Comptes de Test - Allô Dakar

## 📝 Comptes Pré-configurés pour Tests

Utilisez ces informations pour tester rapidement l'application.

## 👤 Client 1

```
Nom: Amadou Diallo
Email: amadou@allodarkar.sn
Téléphone: +221771234567
Mot de passe: test1234
PIN Wallet: 1234
```

**Utilisation:**
- Tester les réservations de courses
- Tester le wallet client
- Tester les paiements

## 👤 Client 2

```
Nom: Fatou Sall
Email: fatou@allodarkar.sn
Téléphone: +221771234568
Mot de passe: test1234
PIN Wallet: 1234
```

**Utilisation:**
- Tester les transferts entre clients
- Tester les réservations simultanées

## 🚗 Chauffeur 1

```
Nom: Moussa Ba
Email: moussa@allodarkar.sn
Téléphone: +221770000001
Mot de passe: test1234
PIN Wallet: 1234
```

**Utilisation:**
- Accepter des courses
- Tester les gains
- Tester le wallet chauffeur

## 🚗 Chauffeur 2

```
Nom: Ibrahima Ndiaye
Email: ibrahima@allodarkar.sn
Téléphone: +221770000002
Mot de passe: test1234
PIN Wallet: 1234
```

**Utilisation:**
- Tester plusieurs chauffeurs simultanés
- Compétition pour accepter courses

## 🎬 Scénarios de Test

### Scénario 1: Première Course Complète

**Étape 1: Inscription Client**
1. Email: `client.test1@mail.com`
2. Password: `test1234`
3. Type: Client

**Étape 2: Configurer Wallet**
1. Créer PIN: `1234`
2. Déposer: 50000 FCFA via Wave
3. Téléphone: +221771111111

**Étape 3: Créer Réservation**
1. Type: Voyager
2. Départ: Dakar Plateau
3. Destination: Yoff
4. Passagers: 2

**Étape 4: Chauffeur Accepte**
1. Nouvel onglet privé
2. Inscription chauffeur: `driver.test1@mail.com`
3. Accepter la course

**Étape 5: Terminer Course**
1. Démarrer course
2. Terminer course
3. Montant: 5000 FCFA

**Résultat Attendu:**
- Client: 45000 FCFA (50000 - 5000)
- Chauffeur: 4750 FCFA (5000 - 5%)
- Commission: 250 FCFA

### Scénario 2: Transfert entre Utilisateurs

**Étape 1: Client 1**
1. Email: `client1@mail.com`
2. Déposer: 30000 FCFA
3. PIN: `1234`

**Étape 2: Client 2**
1. Email: `client2@mail.com`
2. Téléphone: `+221772222222`
3. PIN: `1234`

**Étape 3: Transfert**
1. Client 1 → Wallet → Transfert
2. Destinataire: `+221772222222`
3. Montant: 10000 FCFA

**Résultat Attendu:**
- Client 1: 20000 FCFA
- Client 2: 10000 FCFA
- Frais: 0 FCFA

### Scénario 3: Réservation Colis

**Client:**
1. Dashboard → Onglet "Yobanté"
2. Départ: Marché Sandaga
3. Destination: HLM Grand Yoff
4. Description: Valise + 2 cartons
5. Poids: 15 kg

**Chauffeur:**
1. Accepter réservation colis
2. Terminer avec montant: 3000 FCFA

**Résultat Attendu:**
- Client débité: 3000 FCFA
- Chauffeur crédité: 2850 FCFA
- Commission: 150 FCFA

## 💳 Montants de Test Recommandés

### Dépôts Initiaux
```
Client léger: 10,000 FCFA
Client normal: 50,000 FCFA
Client premium: 100,000 FCFA
```

### Tarifs Courses
```
Course courte (< 5km): 2,000 - 3,000 FCFA
Course moyenne (5-15km): 5,000 - 8,000 FCFA
Course longue (> 15km): 10,000 - 20,000 FCFA
```

### Tarifs Colis
```
Petit colis (< 5kg): 1,500 - 2,500 FCFA
Colis moyen (5-15kg): 3,000 - 5,000 FCFA
Gros colis (> 15kg): 6,000 - 10,000 FCFA
```

## 🔄 Réinitialiser les Tests

Pour repartir à zéro :

1. **Nouveau compte**: Utilisez un nouvel email
2. **Nouveau numéro**: Utilisez un nouveau téléphone
3. **Effacer localStorage**:
   ```javascript
   localStorage.clear()
   location.reload()
   ```

## 📊 Vérification des Calculs

### Commission 5%

| Course | Client Paie | Commission (5%) | Chauffeur Reçoit |
|--------|-------------|-----------------|------------------|
| 1,000  | 1,000      | 50             | 950             |
| 2,000  | 2,000      | 100            | 1,900           |
| 5,000  | 5,000      | 250            | 4,750           |
| 10,000 | 10,000     | 500            | 9,500           |
| 20,000 | 20,000     | 1,000          | 19,000          |

### Exemples de Calcul

**Course à 7,500 FCFA:**
```
Montant: 7,500 FCFA
Commission (5%): 375 FCFA
Chauffeur reçoit: 7,125 FCFA
```

**Vérification:**
```
7,500 × 0.05 = 375 (commission)
7,500 - 375 = 7,125 (chauffeur)
```

## 🐛 Tests de Cas Limites

### Solde Insuffisant
```
Client avec 1,000 FCFA
Tente course de 2,000 FCFA
→ Erreur: "Solde insuffisant"
```

### PIN Incorrect
```
Tentative 1: PIN faux → Erreur
Tentative 2: PIN faux → Erreur
Tentative 3: PIN faux → Blocage temporaire
```

### Transfert Invalide
```
Destinataire: +221 99 999 99 99 (inexistant)
→ Erreur: "Utilisateur non trouvé"
```

### Email Déjà Utilisé
```
Inscription avec: amadou@allodarkar.sn
→ Erreur: "Email déjà utilisé"
```

## ✅ Checklist de Test Complète

### Authentification
- [ ] Inscription client
- [ ] Inscription chauffeur
- [ ] Connexion avec email
- [ ] Connexion avec mauvais password
- [ ] Email déjà utilisé
- [ ] Déconnexion

### Wallet
- [ ] Créer PIN
- [ ] Confirmer PIN
- [ ] PIN incorrect
- [ ] Vérifier PIN
- [ ] Dépôt Wave
- [ ] Dépôt Orange Money
- [ ] Dépôt Yass
- [ ] Retrait
- [ ] Transfert valide
- [ ] Transfert vers inexistant
- [ ] Solde insuffisant
- [ ] Historique transactions

### Courses (Client)
- [ ] Créer réservation voyage
- [ ] Créer réservation colis
- [ ] Voir réservation en attente
- [ ] Annuler réservation
- [ ] Payer course automatiquement

### Courses (Chauffeur)
- [ ] Voir réservations disponibles
- [ ] Accepter réservation
- [ ] Démarrer course
- [ ] Terminer course
- [ ] Recevoir paiement
- [ ] Voir historique gains

### UI/UX
- [ ] Navigation fluide
- [ ] Messages d'erreur clairs
- [ ] Loading states
- [ ] Toasts de confirmation
- [ ] Responsive design

## 📱 Multi-Device Testing

### Desktop
```
✓ Chrome
✓ Firefox
✓ Safari
✓ Edge
```

### Mobile (Responsive)
```
✓ iPhone (Safari)
✓ Android (Chrome)
✓ Tablette
```

### Onglets Multiples
```
✓ Client dans onglet 1
✓ Chauffeur dans onglet privé
✓ Tester synchronisation
```

---

**Bons tests ! 🚀**
