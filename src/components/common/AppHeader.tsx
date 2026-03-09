import { Wallet } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useApp } from '../../contexts/AppContext';
import AppLogo from './AppLogo';

interface AppHeaderProps {
  title?: string;
  subtitle?: string;
  variant?: 'light' | 'dark';
  showWallet?: boolean;
}

export default function AppHeader({ 
  title = 'Allô Dakar', 
  subtitle = 'Bienvenue',
  variant = 'light',
  showWallet = true
}: AppHeaderProps) {
  const navigate = useNavigate();
  const { walletData } = useApp();
  const bgColor = variant === 'dark' ? 'bg-[#1f2937]' : 'bg-white';
  const textColor = variant === 'dark' ? 'text-white' : 'text-[#1f2937]';
  const subtitleColor = variant === 'dark' ? 'text-gray-300' : 'text-gray-600';

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleWalletClick = () => {
    if (walletData.hasPinCode) {
      navigate('/wallet/verify-pin', { state: { from: '/wallet' } });
    } else {
      navigate('/wallet/setup-pin');
    }
  };

  return (
    <div className={`${bgColor} border-b border-gray-200 p-6 shadow-sm`}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <AppLogo size="md" variant={variant === 'dark' ? 'dark' : 'default'} />
          <div>
            <h1 className={`text-xl ${textColor}`}>{title}</h1>
            <p className={`text-sm ${subtitleColor}`}>{subtitle}</p>
          </div>
        </div>
        
        {showWallet && (
          <button
            onClick={handleWalletClick}
            className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-xl transition-colors shadow-sm"
          >
            <Wallet className="w-5 h-5" />
            <div className="text-left">
              <p className="text-xs opacity-90">Wallet</p>
              <p className="text-sm font-semibold">{formatCurrency(walletData.balance)}</p>
            </div>
          </button>
        )}
      </div>
    </div>
  );
}