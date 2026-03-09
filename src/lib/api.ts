import { projectId, publicAnonKey } from '../utils/supabase/info';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-8075c05b`;

interface ApiResponse<T = any> {
  data?: T;
  error?: string;
}

async function apiCall<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`,
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return { error: data.error || 'Une erreur est survenue' };
    }

    return { data };
  } catch (error) {
    console.error('API call error:', error);
    return { error: 'Erreur de connexion au serveur' };
  }
}

// ============= AUTH API =============

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: 'client' | 'driver';
}

export const authApi = {
  register: async (userData: {
    name: string;
    email: string;
    phone: string;
    password: string;
    type: 'client' | 'driver';
  }) => {
    return apiCall<{ user: User; message: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  login: async (credentials: { email: string; password: string }) => {
    return apiCall<{ user: User; message: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },
};

// ============= WALLET API =============

export interface WalletData {
  balance: number;
  hasPinCode: boolean;
  userId: string;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdraw' | 'transfer_in' | 'transfer_out' | 'payment' | 'earning';
  amount: number;
  date: string;
  status: 'pending' | 'completed' | 'failed';
  description: string;
  method?: 'wave' | 'orange_money' | 'yass' | 'wallet';
  reference?: string;
  from?: string;
  to?: string;
}

export const walletApi = {
  getWallet: async (userId: string) => {
    return apiCall<{ wallet: WalletData }>(`/wallet/${userId}`);
  },

  setupPin: async (userId: string, pinCode: string) => {
    return apiCall<{ message: string }>('/wallet/setup-pin', {
      method: 'POST',
      body: JSON.stringify({ userId, pinCode }),
    });
  },

  verifyPin: async (userId: string, pinCode: string) => {
    return apiCall<{ valid: boolean; message: string }>('/wallet/verify-pin', {
      method: 'POST',
      body: JSON.stringify({ userId, pinCode }),
    });
  },

  deposit: async (
    userId: string,
    amount: number,
    method: 'wave' | 'orange_money' | 'yass',
    phoneNumber: string
  ) => {
    return apiCall<{ message: string; balance: number; transaction: Transaction }>(
      '/wallet/deposit',
      {
        method: 'POST',
        body: JSON.stringify({ userId, amount, method, phoneNumber }),
      }
    );
  },

  withdraw: async (
    userId: string,
    amount: number,
    method: 'wave' | 'orange_money' | 'yass',
    phoneNumber: string
  ) => {
    return apiCall<{ message: string; balance: number; transaction: Transaction }>(
      '/wallet/withdraw',
      {
        method: 'POST',
        body: JSON.stringify({ userId, amount, method, phoneNumber }),
      }
    );
  },

  transfer: async (fromUserId: string, toPhone: string, amount: number) => {
    return apiCall<{ 
      message: string; 
      balance: number; 
      transaction: Transaction;
      receiver: string;
    }>('/wallet/transfer', {
      method: 'POST',
      body: JSON.stringify({ fromUserId, toPhone, amount }),
    });
  },

  getTransactions: async (userId: string) => {
    return apiCall<{ transactions: Transaction[] }>(`/transactions/${userId}`);
  },
};

// ============= BOOKINGS API =============

export interface Booking {
  id: string;
  userId: string;
  driverId?: string;
  type: 'voyage' | 'colis';
  pickup: string;
  destination: string;
  details?: any;
  status: 'waiting' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
  createdAt: string;
  acceptedAt?: string;
  startedAt?: string;
  completedAt?: string;
  cancelledAt?: string;
  fare?: number;
  commission?: number;
  driverEarning?: number;
}

export const bookingsApi = {
  create: async (
    userId: string,
    type: 'voyage' | 'colis',
    pickup: string,
    destination: string,
    details?: any
  ) => {
    return apiCall<{ booking: Booking; message: string }>('/bookings/create', {
      method: 'POST',
      body: JSON.stringify({ userId, type, pickup, destination, details }),
    });
  },

  getActive: async (userId: string) => {
    return apiCall<{ booking: Booking | null }>(`/bookings/active/${userId}`);
  },

  getPending: async () => {
    return apiCall<{ bookings: Booking[] }>('/bookings/pending');
  },

  accept: async (bookingId: string, driverId: string) => {
    return apiCall<{ booking: Booking; message: string }>('/bookings/accept', {
      method: 'POST',
      body: JSON.stringify({ bookingId, driverId }),
    });
  },

  start: async (bookingId: string) => {
    return apiCall<{ booking: Booking; message: string }>('/bookings/start', {
      method: 'POST',
      body: JSON.stringify({ bookingId }),
    });
  },

  complete: async (bookingId: string, fare: number) => {
    return apiCall<{ 
      booking: Booking; 
      message: string;
      driverEarning: number;
      commission: number;
    }>('/bookings/complete', {
      method: 'POST',
      body: JSON.stringify({ bookingId, fare }),
    });
  },

  cancel: async (bookingId: string, userId: string) => {
    return apiCall<{ message: string }>('/bookings/cancel', {
      method: 'POST',
      body: JSON.stringify({ bookingId, userId }),
    });
  },
};

// ============= RIDES API (for drivers) =============

export const ridesApi = {
  getActive: async (driverId: string) => {
    return apiCall<{ ride: Booking | null }>(`/rides/active/${driverId}`);
  },
};
