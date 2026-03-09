import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Check, AlertCircle } from 'lucide-react';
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

export default function WithdrawScreen() {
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

  const handleWithdraw = async () => {
    if (!selectedMethod || !amount || !phoneNumber) {
      toast.error('Veuillez remplir tous les champs');
      return;
    }

    const withdrawAmount = parseInt(amount);
    if (withdrawAmount < 500) {
      toast.error('Le montant minimum est de 500 FCFA');
      return;
    }

    if (withdrawAmount > walletData.balance) {
      toast.error('Solde insuffisant');
      return;
    }

    setIsProcessing(true);

    // Simulate API call
    setTimeout(() => {
      updateWalletBalance(-withdrawAmount);
      addTransaction({
        type: 'withdraw',
        amount: withdrawAmount,
        status: 'completed',
        description: `Retrait vers ${paymentMethods.find(m => m.id === selectedMethod)?.name}`,
        method: selectedMethod,
        reference: `WTH-${Date.now()}`,
      });

      toast.success('Retrait effectué avec succès !');
      setTimeout(() => {
        navigate('/wallet');
      }, 500);
    }, 2000);
  };

  const availableBalance = walletData.balance;
  const canWithdraw = amount && parseInt(amount) <= availableBalance;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="flex items-center gap-4 px-4 py-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-semibold">Retirer de l'argent</h1>
            <p className="text-sm text-gray-500">Vers Mobile Money</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Current Balance */}
        <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl p-5 text-white">
          <p className="text-white/80 text-sm mb-1">Solde disponible</p>
          <p className="text-2xl font-bold">{formatCurrency(availableBalance)}</p>
        </div>

        {/* Select Payment Method */}
        <div>
          <label className="block font-medium mb-3">Choisir un moyen de retrait</label>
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
              <p className="text-xs text-gray-500 mt-1">
                Le compte {paymentMethods.find(m => m.id === selectedMethod)?.name} associé à ce numéro
              </p>
            </div>

            {/* Amount Input */}
            <div>
              <label className="block font-medium mb-2">Montant à retirer</label>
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

            {/* Quick withdraw all */}
            <button
              onClick={() => setAmount(availableBalance.toString())}
              className="text-sm text-yellow-600 hover:text-yellow-700 font-medium"
            >
              Retirer tout le solde ({formatCurrency(availableBalance)})
            </button>

            {/* Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                Le retrait sera effectué instantanément vers votre compte {paymentMethods.find(m => m.id === selectedMethod)?.name}.
              </p>
            </div>

            {/* Withdraw Button */}
            <Button
              onClick={handleWithdraw}
              disabled={!amount || !phoneNumber || !canWithdraw || isProcessing}
              className="w-full h-12"
            >
              {isProcessing ? 'Traitement en cours...' : `Retirer ${amount ? formatCurrency(parseInt(amount)) : ''}`}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
