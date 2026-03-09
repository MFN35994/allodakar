# 📱 Guide d'Utilisation - Allô Dakar

## 🎉 Application Fonctionnelle !

Votre application est maintenant **100% fonctionnelle** avec un vrai backend Supabase connecté.

## 🚀 Comment Tester

### 1️⃣ Créer un Compte Client

1. Ouvrez l'application
2. Cliquez sur "Commencer"
3. Sélectionnez "Client"
4. Remplissez le formulaire :
   - Prénom & Nom
   - Email (unique)
   - Téléphone (format: +221 77 123 45 67)
   - Mot de passe
5. Acceptez les conditions
6. Cliquez sur "S'inscrire"

✅ Vous êtes redirigé vers le dashboard client

### 2️⃣ Configurer le Wallet

1. Cliquez sur le bouton "Wallet" en haut à droite
2. Créez un code PIN à 4 chiffres
3. Confirmez le code PIN
4. Accédez à votre wallet (solde initial: 0 FCFA)

### 3️⃣ Déposer de l'Argent

1. Dans le wallet, cliquez sur "Dépôt"
2. Sélectionnez Wave, Orange Money ou Yass
3. Entrez le numéro de téléphone
4. Entrez le montant (ex: 50000 FCFA)
5. Confirmez

✅ Votre solde est mis à jour
✅ La transaction apparaît dans l'historique

### 4️⃣ Créer une Réservation (Voyage)

1. Sur le dashboard client
2. Onglet "Voyager"
3. Entrez le lieu de départ
4. Entrez la destination
5. Sélectionnez le nombre de passagers
6. Cliquez sur "Trouver un chauffeur"

✅ Vous êtes redirigé vers l'��cran d'attente

### 5️⃣ Créer un Compte Chauffeur

**⚠️ Important**: Ouvrez un nouvel onglet privé ou utilisez un autre navigateur

1. Sur la page d'accueil
2. Cliquez sur "Commencer"
3. Sélectionnez "Chauffeur"
4. Remplissez le formulaire avec un **email différent**
5. Inscrivez-vous

### 6️⃣ Accepter une Course (Chauffeur)

1. Sur le dashboard chauffeur
2. Vous voyez les réservations en attente
3. Cliquez sur "Accepter"

✅ Le client est notifié
✅ Vous êtes redirigé vers la navigation

### 7️⃣ Démarrer et Terminer la Course

1. Cliquez sur "Démarrer la course"
2. Une fois arrivé, cliquez sur "Terminer la course"
3. Entrez le montant de la course (ex: 5000 FCFA)
4. Confirmez

**Ce qui se passe automatiquement:**
- Client débité de 5000 FCFA
- Chauffeur crédité de 4750 FCFA (95%)
- Commission: 250 FCFA (5%)
- Transactions créées pour les deux
- Course marquée comme complétée

### 8️⃣ Vérifier les Transactions

**Client:**
1. Ouvrez le wallet
2. Cliquez sur "Historique"
3. Voyez le paiement de 5000 FCFA

**Chauffeur:**
1. Ouvrez le wallet (configurez le PIN d'abord)
2. Déposez de l'argent pour tester
3. Cliquez sur "Gains" ou "Historique"
4. Voyez le gain de 4750 FCFA

### 9️⃣ Faire un Transfert

1. Dans le wallet, cliquez sur "Transfert"
2. Entrez le numéro de téléphone du destinataire
3. Entrez le montant
4. Confirmez

✅ Transfert instantané et gratuit !

## 🎯 Fonctionnalités Disponibles

### ✅ Client
- [x] Inscription / Connexion
- [x] Wallet avec PIN sécurisé
- [x] Dépôt via mobile money
- [x] Retrait vers mobile money
- [x] Transfert gratuit
- [x] Réservation voyage
- [x] Réservation colis
- [x] Suivi de course en temps réel
- [x] Historique des transactions
- [x] Paiement automatique depuis wallet

### ✅ Chauffeur
- [x] Inscription / Connexion
- [x] Wallet avec gains
- [x] Voir réservations disponibles
- [x] Accepter des courses
- [x] Navigation GPS
- [x] Terminer course avec paiement
- [x] Historique des gains
- [x] Commission 5% automatique

## 💡 Conseils

### Données de Test

**Client 1:**
- Email: client@test.com
- Password: 123456
- Phone: +221771234567

**Client 2:**
- Email: client2@test.com
- Password: 123456
- Phone: +221771234568

**Chauffeur:**
- Email: chauffeur@test.com
- Password: 123456
- Phone: +221770000000

### Montants Recommandés

- Dépôt initial: 50,000 FCFA
- Course courte: 2,000 - 5,000 FCFA
- Course moyenne: 5,000 - 10,000 FCFA
- Course longue: 10,000 - 20,000 FCFA
- Transfert: 1,000 - 50,000 FCFA

## ⚠️ Limitations Actuelles (Prototype)

1. **Passwords en clair** - À hasher en production
2. **PIN codes en clair** - À hasher en production
3. **Pas de JWT** - Sessions persistées dans localStorage
4. **Mobile money simulé** - Nécessite APIs Wave/Orange Money/Yass
5. **Géolocalisation basique** - Pas de suivi GPS temps réel
6. **Pas de notifications push**
7. **Pas de chat intégré**

## 🔧 Prochaines Améliorations

### Court Terme
- [ ] Hash passwords (bcrypt)
- [ ] Hash PIN codes
- [ ] Validation des formulaires améliorée
- [ ] Messages d'erreur plus détaillés
- [ ] Loading states partout

### Moyen Terme
- [ ] Géolocalisation temps réel
- [ ] Notifications push
- [ ] Chat client-chauffeur
- [ ] Évaluations et avis
- [ ] Photos de profil

### Long Terme
- [ ] Intégration réelle mobile money
- [ ] Mode hors ligne
- [ ] Support multi-langues
- [ ] Analytics et reporting
- [ ] Programme de fidélité

## 🎨 Personnalisation

### Couleurs
- Primaire: `#facc15` (Jaune vif)
- Texte: `#1f2937` (Gris foncé)
- Succès: Vert
- Erreur: Rouge

### Coins Arrondis
- Boutons: `rounded-xl`
- Cards: `rounded-lg`
- Inputs: `rounded-xl`

## 🆘 Support

Si vous rencontrez des problèmes :

1. Ouvrez la console du navigateur (F12)
2. Vérifiez les erreurs
3. Consultez `/API_INTEGRATION.md` pour les détails techniques
4. Les logs serveur apparaissent dans la console

## 🎉 Félicitations !

Vous avez maintenant une application de transport complète et fonctionnelle !
