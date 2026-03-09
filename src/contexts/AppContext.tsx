import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, WalletData, Transaction, Booking, walletApi, bookingsApi, ridesApi } from '../lib/api';

// Active booking/ride state
interface ActiveBooking {
  id: string;
  type: 'voyage' | 'colis';
  status: 'waiting' | 'accepted' | 'in_progress';
  data?: any;
}

interface AppContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (user: User) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  // Client booking management
  activeBooking: Booking | null;
  setActiveBooking: (booking: Booking | null) => void;
  refreshActiveBooking: () => Promise<void>;
  // Driver ride management
  activeRide: Booking | null;
  setActiveRide: (ride: Booking | null) => void;
  refreshActiveRide: () => Promise<void>;
  // Wallet management
  walletData: WalletData;
  refreshWallet: () => Promise<void>;
  updateWalletBalance: (amount: number) => void;
  setPinCode: (pin: string) => Promise<boolean>;
  verifyPinCode: (pin: string) => Promise<boolean>;
  transactions: Transaction[];
  refreshTransactions: () => Promise<void>;
  addTransaction: (transaction: Transaction) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    // Load user from localStorage
    const savedUser = localStorage.getItem('allo_dakar_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [isLoggedIn, setIsLoggedIn] = useState(!!user);
  const [activeBooking, setActiveBooking] = useState<Booking | null>(null);
  const [activeRide, setActiveRide] = useState<Booking | null>(null);
  const [walletData, setWalletData] = useState<WalletData>({
    balance: 0,
    hasPinCode: false,
    userId: user?.id || '',
  });
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Load wallet data when user changes
  useEffect(() => {
    if (user) {
      refreshWallet();
      refreshTransactions();
      refreshActiveBooking();
      if (user.type === 'driver') {
        refreshActiveRide();
      }
    }
  }, [user?.id]);

  const login = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('allo_dakar_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setActiveBooking(null);
    setActiveRide(null);
    setWalletData({ balance: 0, hasPinCode: false, userId: '' });
    setTransactions([]);
    localStorage.removeItem('allo_dakar_user');
  };

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('allo_dakar_user', JSON.stringify(updatedUser));
    }
  };

  const refreshWallet = async () => {
    if (!user) return;
    
    const { data, error } = await walletApi.getWallet(user.id);
    if (data && !error) {
      setWalletData(data.wallet);
    } else {
      console.error('Error fetching wallet:', error);
    }
  };

  const refreshTransactions = async () => {
    if (!user) return;
    
    const { data, error } = await walletApi.getTransactions(user.id);
    if (data && !error) {
      setTransactions(data.transactions);
    } else {
      console.error('Error fetching transactions:', error);
    }
  };

  const refreshActiveBooking = async () => {
    if (!user) return;
    
    const { data, error } = await bookingsApi.getActive(user.id);
    if (data && !error) {
      setActiveBooking(data.booking);
    } else {
      console.error('Error fetching active booking:', error);
    }
  };

  const refreshActiveRide = async () => {
    if (!user) return;
    
    const { data, error } = await ridesApi.getActive(user.id);
    if (data && !error) {
      setActiveRide(data.ride);
    } else {
      console.error('Error fetching active ride:', error);
    }
  };

  const updateWalletBalance = (amount: number) => {
    setWalletData(prev => ({
      ...prev,
      balance: prev.balance + amount
    }));
  };

  const setPinCode = async (pin: string): Promise<boolean> => {
    if (!user) return false;
    
    const { data, error } = await walletApi.setupPin(user.id, pin);
    if (data && !error) {
      setWalletData(prev => ({
        ...prev,
        hasPinCode: true,
      }));
      return true;
    }
    
    console.error('Error setting PIN:', error);
    return false;
  };

  const verifyPinCode = async (pin: string): Promise<boolean> => {
    if (!user) return false;
    
    const { data, error } = await walletApi.verifyPin(user.id, pin);
    if (data && !error) {
      return data.valid;
    }
    
    console.error('Error verifying PIN:', error);
    return false;
  };

  const addTransaction = (transaction: Transaction) => {
    setTransactions(prev => [transaction, ...prev]);
  };

  return (
    <AppContext.Provider value={{ 
      user, 
      isLoggedIn, 
      login, 
      logout, 
      updateUser,
      activeBooking,
      setActiveBooking,
      refreshActiveBooking,
      activeRide,
      setActiveRide,
      refreshActiveRide,
      walletData,
      refreshWallet,
      updateWalletBalance,
      setPinCode,
      verifyPinCode,
      transactions,
      refreshTransactions,
      addTransaction
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
