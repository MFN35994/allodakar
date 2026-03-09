import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, ArrowDownToLine, ArrowUpFromLine, Plus, Minus, Filter, Search } from 'lucide-react';
import { useApp, Transaction } from '../../contexts/AppContext';
import { Input } from '../ui/input';

export default function TransactionHistory() {
  const navigate = useNavigate();
  const { transactions } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | Transaction['type']>('all');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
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
        return <ArrowDownToLine className="w-5 h-5 text-gray-600" />;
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

  const getTypeLabel = (type: Transaction['type']) => {
    const labels = {
      deposit: 'Dépôt',
      withdraw: 'Retrait',
      transfer_in: 'Transfert reçu',
      transfer_out: 'Transfert envoyé',
      payment: 'Paiement',
      earning: 'Gain',
    };
    return labels[type];
  };

  // Filter transactions
  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'all' || transaction.type === filterType;
    return matchesSearch && matchesFilter;
  });

  // Group transactions by date
  const groupedTransactions = filteredTransactions.reduce((groups, transaction) => {
    const date = new Date(transaction.date).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(transaction);
    return groups;
  }, {} as Record<string, Transaction[]>);

  const filterOptions: { value: 'all' | Transaction['type']; label: string }[] = [
    { value: 'all', label: 'Tout' },
    { value: 'deposit', label: 'Dépôts' },
    { value: 'withdraw', label: 'Retraits' },
    { value: 'transfer_in', label: 'Reçus' },
    { value: 'transfer_out', label: 'Envoyés' },
    { value: 'payment', label: 'Paiements' },
    { value: 'earning', label: 'Gains' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="flex items-center gap-4 px-4 py-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h1 className="font-semibold">Historique</h1>
            <p className="text-sm text-gray-500">{transactions.length} transaction(s)</p>
          </div>
        </div>

        {/* Search */}
        <div className="px-4 pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Rechercher une transaction..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="px-4 pb-4 overflow-x-auto">
          <div className="flex gap-2">
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setFilterType(option.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  filterType === option.value
                    ? 'bg-yellow-400 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="px-4 py-4">
        {Object.keys(groupedTransactions).length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Filter className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500">Aucune transaction trouvée</p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedTransactions).map(([date, dayTransactions]) => (
              <div key={date}>
                <h3 className="text-sm font-medium text-gray-500 mb-3 px-2">{date}</h3>
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden divide-y">
                  {dayTransactions.map((transaction) => (
                    <div key={transaction.id} className="px-4 py-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          {getTransactionIcon(transaction.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <div className="flex-1 min-w-0">
                              <p className="font-medium truncate">{transaction.description}</p>
                              <p className="text-xs text-gray-500">{getTypeLabel(transaction.type)}</p>
                            </div>
                            <p className={`font-semibold text-lg flex-shrink-0 ${getTransactionColor(transaction.type)}`}>
                              {getTransactionSign(transaction.type)}{formatCurrency(transaction.amount)}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <span className="capitalize">{transaction.status}</span>
                            {transaction.reference && (
                              <>
                                <span>•</span>
                                <span>{transaction.reference}</span>
                              </>
                            )}
                            {transaction.method && (
                              <>
                                <span>•</span>
                                <span className="capitalize">{transaction.method.replace('_', ' ')}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
