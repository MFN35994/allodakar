import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { useApp } from '../contexts/AppContext';

interface WalletProtectedProps {
  children: React.ReactNode;
}

export function WalletProtected({ children }: WalletProtectedProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { walletData } = useApp();

  useEffect(() => {
    // If no PIN is set, redirect to PIN setup
    if (!walletData.hasPinCode) {
      navigate('/wallet/setup-pin', { state: { from: location.pathname } });
    }
  }, [walletData.hasPinCode, navigate, location.pathname]);

  // If PIN is set, show children (wallet screens)
  if (walletData.hasPinCode) {
    return <>{children}</>;
  }

  return null;
}
