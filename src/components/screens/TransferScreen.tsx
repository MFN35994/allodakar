import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, User, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { toast } from 'sonner@2.0.3';

// Mock user search results
const mockUsers = [
  { id: '1', name: 'Amadou Diallo', phone: '77 123 45 67', avatar: '👨🏾' },
  { id: '2', name: 'Fatou Sow', phone: '76 234 56 78', avatar: '👩🏾' },
  { id: '3', name: 'Ousmane Ndiaye', phone: '78 345 67 89', avatar: '👨🏿' },
  { id: '4', name: 'Aïssatou Fall', phone: '70 456 78 90', avatar: '👩🏾' },
];

export default function TransferScreen() {
  const navigate = useNavigate();
  const { updateWalletBalance, addTransaction, walletData, user } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState<typeof mockUsers[0] | null>(null);
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const filteredUsers = searchQuery.length >= 2 
    ? mockUsers.filter(u => 
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.phone.includes(searchQuery)
      )
    : [];

  const handleTransfer = async () => {
    if (!selectedUser || !amount) {
      toast.error('Veuillez remplir tous les champs');
      return;
    }

    const transferAmount = parseInt(amount);
    if (transferAmount < 100) {
      toast.error('Le montant minimum est de 100 FCFA');
      return;
    }

    if (transferAmount > walletData.balance) {
      toast.error('Solde insuffisant');
      return;
    }

    setIsProcessing(true);

    // Simulate API call
    setTimeout(() => {
      updateWalletBalance(-transferAmount);
      addTransaction({
        type: 'transfer_out',
        amount: transferAmount,
        status: 'completed',
        description: `Transfert vers ${selectedUser.name}`,
        method: 'wallet',
        to: selectedUser.id,
      });

      toast.success('Transfert effectué avec succès !');
      setTimeout(() => {
        navigate('/wallet');
      }, 500);
    }, 2000);
  };

  const availableBalance = walletData.balance;
  const canTransfer = amount && parseInt(amount) <= availableBalance;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="flex items-center gap-4 px-4 py-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-semibold">Transférer de l'argent</h1>
            <p className="text-sm text-gray-500">Vers un utilisateur Allô Dakar</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Current Balance */}
        <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl p-5 text-white">
          <p className="text-white/80 text-sm mb-1">Solde disponible</p>
          <p className="text-2xl font-bold">{formatCurrency(availableBalance)}</p>
        </div>

        {/* Search User */}
        <div>
          <label className="block font-medium mb-2">Destinataire</label>
          {!selectedUser ? (
            <>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Rechercher par nom ou numéro..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="text-base pl-10"
                />
              </div>

              {/* Search Results */}
              {filteredUsers.length > 0 && (
                <div className="mt-2 bg-white rounded-xl border shadow-sm overflow-hidden">
                  {filteredUsers.map((user) => (
                    <button
                      key={user.id}
                      onClick={() => {
                        setSelectedUser(user);
                        setSearchQuery('');
                      }}
                      className="w-full px-4 py-3 hover:bg-gray-50 transition-colors text-left border-b last:border-b-0"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-xl">
                          {user.avatar}
                        </div>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-gray-500">{user.phone}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {searchQuery.length >= 2 && filteredUsers.length === 0 && (
                <div className="mt-2 p-4 bg-gray-100 rounded-xl text-center text-gray-500 text-sm">
                  Aucun utilisateur trouvé
                </div>
              )}
            </>
          ) : (
            <div className="bg-white rounded-xl border p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-2xl">
                    {selectedUser.avatar}
                  </div>
                  <div>
                    <p className="font-medium">{selectedUser.name}</p>
                    <p className="text-sm text-gray-500">{selectedUser.phone}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedUser(null)}
                  className="text-sm text-red-600 hover:text-red-700 font-medium"
                >
                  Changer
                </button>
              </div>
            </div>
          )}
        </div>

        {selectedUser && (
          <>
            {/* Amount Input */}
            <div>
              <label className="block font-medium mb-2">Montant à transférer</label>
              <div className="relative">
                <Input
                  type="number"
                  placeholder="5000"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="text-base pr-16"
                  max={availableBalance}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
                  FCFA
                </span>
              </div>
              {amount && parseInt(amount) > availableBalance && (
                <div className="flex items-center gap-2 mt-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>Solde insuffisant</span>
                </div>
              )}
            </div>

            {/* Message (optional) */}
            <div>
              <label className="block font-medium mb-2">Message (optionnel)</label>
              <Input
                type="text"
                placeholder="Ex: Remboursement, Cadeau..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="text-base"
              />
            </div>

            {/* Free Transfer Info */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-green-900">
                  <p className="font-medium mb-1">Transfert gratuit</p>
                  <p className="text-green-700">
                    Les transferts entre utilisateurs Allô Dakar sont 100% gratuits et instantanés.
                  </p>
                </div>
              </div>
            </div>

            {/* Transfer Summary */}
            {amount && canTransfer && (
              <div className="bg-gray-100 rounded-xl p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Montant</span>
                  <span className="font-medium">{formatCurrency(parseInt(amount))}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Frais</span>
                  <span className="font-medium text-green-600">Gratuit</span>
                </div>
                <div className="border-t pt-2 flex justify-between">
                  <span className="font-medium">Total</span>
                  <span className="font-semibold">{formatCurrency(parseInt(amount))}</span>
                </div>
              </div>
            )}

            {/* Transfer Button */}
            <Button
              onClick={handleTransfer}
              disabled={!amount || !canTransfer || isProcessing}
              className="w-full h-12"
            >
              {isProcessing ? 'Traitement en cours...' : `Transférer ${amount ? formatCurrency(parseInt(amount)) : ''}`}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
