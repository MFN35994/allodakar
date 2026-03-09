import { useNavigate } from 'react-router';
import { ArrowLeft, ArrowDownToLine, ArrowUpFromLine, ArrowRightLeft, Eye, EyeOff, Plus, Minus, History } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { useState } from 'react';
import { Button } from '../ui/button';

export default function WalletScreen() {
  const navigate = useNavigate();
  const { walletData, transactions, user } = useApp();
  const [showBalance, setShowBalance] = useState(true);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return "Aujourd'hui";
    } else if (diffDays === 1) {
      return "Hier";
    } else if (diffDays < 7) {
      return `Il y a ${diffDays} jours`;
    } else {
      return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return <ArrowDownToLine className="w-5 h-5 text-green-600" />;
      case 'withdraw':
        return <ArrowUpFromLine className="w-5 h-5 text-red-600" />;
      case 'transfer_in':
        return <Plus className="w-5 h-5 text-green-600" />;
      case 'transfer_out':
        return <Minus className="w-5 h-5 text-red-600" />;
      case 'payment':
        return <Minus className="w-5 h-5 text-red-600" />;
      case 'earning':
        return <Plus className="w-5 h-5 text-green-600" />;
      default:
        return <ArrowRightLeft className="w-5 h-5 text-gray-600" />;
    }
  };

  const getTransactionColor = (type: string) => {
    if (['deposit', 'transfer_in', 'earning'].includes(type)) {
      return 'text-green-600';
    }
    return 'text-red-600';
  };

  const getTransactionSign = (type: string) => {
    if (['deposit', 'transfer_in', 'earning'].includes(type)) {
      return '+';
    }
    return '-';
  };

  // Get recent transactions (last 5)
  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 text-white">
        <div className="flex items-center justify-between px-4 py-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/20 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-semibold">Mon Wallet</h1>
          <div className="w-9" /> {/* Spacer */}
        </div>

        {/* Balance Card */}
        <div className="px-4 pb-8 pt-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-2">
              <p className="text-white/80 text-sm">Solde disponible</p>
              <button
                onClick={() => setShowBalance(!showBalance)}
                className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
              >
                {showBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-3xl font-bold mb-1">
              {showBalance ? formatCurrency(walletData.balance) : '••••••'}
            </p>
            <p className="text-white/70 text-sm">
              {user?.name}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 -mt-4 mb-6">
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <div className="grid grid-cols-3 gap-4">
            <button
              onClick={() => navigate('/wallet/deposit')}
              className="flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <ArrowDownToLine className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-sm font-medium">Dépôt</span>
            </button>

            <button
              onClick={() => navigate('/wallet/withdraw')}
              className="flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <ArrowUpFromLine className="w-6 h-6 text-red-600" />
              </div>
              <span className="text-sm font-medium">Retrait</span>
            </button>

            <button
              onClick={() => navigate('/wallet/transfer')}
              className="flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <ArrowRightLeft className="w-6 h-6 text-yellow-600" />
              </div>
              <span className="text-sm font-medium">Transfert</span>
            </button>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="px-4">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b">
            <h2 className="font-semibold">Transactions récentes</h2>
            <button
              onClick={() => navigate('/wallet/history')}
              className="text-sm text-yellow-600 hover:text-yellow-700 font-medium flex items-center gap-1"
            >
              <History className="w-4 h-4" />
              Tout voir
            </button>
          </div>

          {recentTransactions.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <History className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500">Aucune transaction</p>
            </div>
          ) : (
            <div className="divide-y">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="px-4 py-3 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                      {getTransactionIcon(transaction.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{transaction.description}</p>
                      <p className="text-xs text-gray-500">{formatDate(transaction.date)}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className={`font-semibold ${getTransactionColor(transaction.type)}`}>
                        {getTransactionSign(transaction.type)}{formatCurrency(transaction.amount)}
                      </p>
                      <p className="text-xs text-gray-500 capitalize">{transaction.status}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Info Card */}
      <div className="px-4 mt-6">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-900">
            <span className="font-medium">Transferts gratuits</span> entre utilisateurs Allô Dakar. 
            Commission de 5% sur les paiements de courses.
          </p>
        </div>
      </div>
    </div>
  );
}
