import { useNavigate, useLocation } from 'react-router';
import { Home, User, Info, DollarSign, Map, Wallet } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
  action?: () => void;
}

interface BottomNavProps {
  userType: 'client' | 'driver';
}

export default function BottomNav({ userType }: BottomNavProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { walletData } = useApp();

  const handleWalletClick = () => {
    if (walletData.hasPinCode) {
      navigate('/wallet/verify-pin', { state: { from: '/wallet' } });
    } else {
      navigate('/wallet/setup-pin');
    }
  };

  const clientNavItems: NavItem[] = [
    { icon: Home, label: 'Accueil', path: '/client/dashboard' },
    { icon: Wallet, label: 'Wallet', path: '/wallet', action: handleWalletClick },
    { icon: Info, label: 'Info', path: '/info' },
    { icon: User, label: 'Profil', path: '/profile' }
  ];

  const driverNavItems: NavItem[] = [
    { icon: Home, label: 'Courses', path: '/driver/dashboard' },
    { icon: Wallet, label: 'Wallet', path: '/wallet', action: handleWalletClick },
    { icon: DollarSign, label: 'Gains', path: '/driver/earnings' },
    { icon: User, label: 'Profil', path: '/profile' }
  ];

  const navItems = userType === 'client' ? clientNavItems : driverNavItems;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
      <div className="flex justify-around items-center h-16 max-w-screen-xl mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || 
                          (item.path === '/wallet' && location.pathname.startsWith('/wallet'));
          
          return (
            <button
              key={item.path}
              onClick={() => item.action ? item.action() : navigate(item.path)}
              className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors ${
                isActive ? 'text-[#facc15]' : 'text-gray-500'
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}