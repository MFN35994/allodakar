import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Check } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { toast } from 'sonner@2.0.3';

type PaymentMethod = 'wave' | 'orange_money' | 'yass';

const paymentMethods = [
  {
    id: 'wave' as PaymentMethod,
    name: 'Wave',
    logo: '🌊',
    color: 'from-blue-500 to-blue-600',
  },
  {
    id: 'orange_money' as PaymentMethod,
    name: 'Orange Money',
    logo: '🍊',
    color: 'from-orange-500 to-orange-600',
  },
  {
    id: 'yass' as PaymentMethod,
    name: 'Yass',
    logo: '💚',
    color: 'from-green-500 to-green-600',
  },
];

const quickAmounts = [5000, 10000, 25000, 50000, 100000];

export default function DepositScreen() {
  const navigate = useNavigate();
  const { updateWalletBalance, addTransaction, walletData } = useApp();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [amount, setAmount] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const handleQuickAmount = (value: number) => {
    setAmount(value.toString());
  };

  const handleDeposit = async () => {
    if (!selectedMethod || !amount || !phoneNumber) {
      toast.error('Veuillez remplir tous les champs');
      return;
    }

    const depositAmount = parseInt(amount);
    if (depositAmount < 500) {
      toast.error('Le montant minimum est de 500 FCFA');
      return;
    }

    if (depositAmount > 1000000) {
      toast.error('Le montant maximum est de 1 000 000 FCFA');
      return;
    }

    setIsProcessing(true);

    // Simulate API call
    setTimeout(() => {
      updateWalletBalance(depositAmount);
      addTransaction({
        type: 'deposit',
        amount: depositAmount,
        status: 'completed',
        description: `Dépôt via ${paymentMethods.find(m => m.id === selectedMethod)?.name}`,
        method: selectedMethod,
        reference: `${selectedMethod.toUpperCase()}-${Date.now()}`,
      });

      toast.success('Dépôt effectué avec succès !');
      setTimeout(() => {
        navigate('/wallet');
      }, 500);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="flex items-center gap-4 px-4 py-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-semibold">Déposer de l'argent</h1>
            <p className="text-sm text-gray-500">Via Mobile Money</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Current Balance */}
        <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl p-5 text-white">
          <p className="text-white/80 text-sm mb-1">Solde actuel</p>
          <p className="text-2xl font-bold">{formatCurrency(walletData.balance)}</p>
        </div>

        {/* Select Payment Method */}
        <div>
          <label className="block font-medium mb-3">Choisir un moyen de paiement</label>
          <div className="space-y-3">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                className={`w-full p-4 rounded-xl border-2 transition-all ${
                  selectedMethod === method.id
                    ? 'border-yellow-400 bg-yellow-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 bg-gradient-to-br ${method.color} rounded-xl flex items-center justify-center text-2xl`}>
                      {method.logo}
                    </div>
                    <span className="font-medium">{method.name}</span>
                  </div>
                  {selectedMethod === method.id && (
                    <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {selectedMethod && (
          <>
            {/* Phone Number */}
            <div>
              <label className="block font-medium mb-2">Numéro de téléphone</label>
              <Input
                type="tel"
                placeholder="77 123 45 67"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="text-base"
              />
            </div>

            {/* Amount Input */}
            <div>
              <label className="block font-medium mb-2">Montant à déposer</label>
              <div className="relative">
                <Input
                  type="number"
                  placeholder="5000"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="text-base pr-16"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
                  FCFA
                </span>
              </div>
            </div>

            {/* Quick Amount Buttons */}
            <div>
              <label className="block font-medium mb-2">Montants rapides</label>
              <div className="grid grid-cols-3 gap-2">
                {quickAmounts.map((value) => (
                  <button
                    key={value}
                    onClick={() => handleQuickAmount(value)}
                    className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                      amount === value.toString()
                        ? 'border-yellow-400 bg-yellow-50 text-yellow-700'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    {formatCurrency(value)}
                  </button>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                Un code de confirmation sera envoyé au numéro {phoneNumber || '...'} pour valider le dépôt.
              </p>
            </div>

            {/* Deposit Button */}
            <Button
              onClick={handleDeposit}
              disabled={!amount || !phoneNumber || isProcessing}
              className="w-full h-12"
            >
              {isProcessing ? 'Traitement en cours...' : `Déposer ${amount ? formatCurrency(parseInt(amount)) : ''}`}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
