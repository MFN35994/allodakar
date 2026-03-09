import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// ============= AUTHENTICATION =============

// Register user
app.post("/make-server-8075c05b/auth/register", async (c) => {
  try {
    const { name, email, phone, password, type } = await c.req.json();
    
    // Check if user exists
    const existingUser = await kv.get(`user:email:${email}`);
    if (existingUser) {
      return c.json({ error: "Cet email est déjà utilisé" }, 400);
    }

    // Create user
    const userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const user = {
      id: userId,
      name,
      email,
      phone,
      type,
      createdAt: new Date().toISOString(),
    };

    // Store user data
    await kv.set(`user:${userId}`, user);
    await kv.set(`user:email:${email}`, userId);
    await kv.set(`user:phone:${phone}`, userId);
    // In production, hash the password
    await kv.set(`user:password:${userId}`, password);

    // Initialize wallet
    await kv.set(`wallet:${userId}`, {
      balance: 0,
      hasPinCode: false,
      userId,
    });

    // Initialize empty transactions list
    await kv.set(`transactions:${userId}`, []);

    return c.json({ user, message: "Inscription réussie" });
  } catch (error) {
    console.error("Registration error:", error);
    return c.json({ error: "Erreur lors de l'inscription" }, 500);
  }
});

// Login user
app.post("/make-server-8075c05b/auth/login", async (c) => {
  try {
    const { email, password } = await c.req.json();

    // Get user ID from email
    const userId = await kv.get(`user:email:${email}`);
    if (!userId) {
      return c.json({ error: "Email ou mot de passe incorrect" }, 401);
    }

    // Verify password
    const storedPassword = await kv.get(`user:password:${userId}`);
    if (storedPassword !== password) {
      return c.json({ error: "Email ou mot de passe incorrect" }, 401);
    }

    // Get user data
    const user = await kv.get(`user:${userId}`);
    
    return c.json({ user, message: "Connexion réussie" });
  } catch (error) {
    console.error("Login error:", error);
    return c.json({ error: "Erreur lors de la connexion" }, 500);
  }
});

// ============= WALLET =============

// Get wallet data
app.get("/make-server-8075c05b/wallet/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const wallet = await kv.get(`wallet:${userId}`);
    
    if (!wallet) {
      return c.json({ error: "Wallet non trouvé" }, 404);
    }

    return c.json({ wallet });
  } catch (error) {
    console.error("Get wallet error:", error);
    return c.json({ error: "Erreur lors de la récupération du wallet" }, 500);
  }
});

// Setup PIN code
app.post("/make-server-8075c05b/wallet/setup-pin", async (c) => {
  try {
    const { userId, pinCode } = await c.req.json();
    
    const wallet = await kv.get(`wallet:${userId}`);
    if (!wallet) {
      return c.json({ error: "Wallet non trouvé" }, 404);
    }

    // In production, hash the PIN
    await kv.set(`wallet:${userId}`, {
      ...wallet,
      hasPinCode: true,
      pinCode,
    });

    return c.json({ message: "Code PIN créé avec succès" });
  } catch (error) {
    console.error("Setup PIN error:", error);
    return c.json({ error: "Erreur lors de la création du PIN" }, 500);
  }
});

// Verify PIN code
app.post("/make-server-8075c05b/wallet/verify-pin", async (c) => {
  try {
    const { userId, pinCode } = await c.req.json();
    
    const wallet = await kv.get(`wallet:${userId}`);
    if (!wallet) {
      return c.json({ error: "Wallet non trouvé" }, 404);
    }

    const isValid = wallet.pinCode === pinCode;
    
    if (!isValid) {
      return c.json({ error: "Code PIN incorrect" }, 401);
    }

    return c.json({ valid: true, message: "Code PIN vérifié" });
  } catch (error) {
    console.error("Verify PIN error:", error);
    return c.json({ error: "Erreur lors de la vérification du PIN" }, 500);
  }
});

// Deposit money
app.post("/make-server-8075c05b/wallet/deposit", async (c) => {
  try {
    const { userId, amount, method, phoneNumber } = await c.req.json();
    
    if (amount <= 0) {
      return c.json({ error: "Le montant doit être positif" }, 400);
    }

    const wallet = await kv.get(`wallet:${userId}`);
    if (!wallet) {
      return c.json({ error: "Wallet non trouvé" }, 404);
    }

    // Update balance
    const newBalance = (wallet.balance || 0) + amount;
    await kv.set(`wallet:${userId}`, {
      ...wallet,
      balance: newBalance,
    });

    // Create transaction
    const transaction = {
      id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: 'deposit',
      amount,
      date: new Date().toISOString(),
      status: 'completed',
      description: `Dépôt via ${method}`,
      method,
      reference: `${method.toUpperCase()}-${Date.now()}`,
      phoneNumber,
    };

    // Add to transactions
    const transactions = await kv.get(`transactions:${userId}`) || [];
    transactions.unshift(transaction);
    await kv.set(`transactions:${userId}`, transactions);

    return c.json({ 
      message: "Dépôt effectué avec succès", 
      balance: newBalance,
      transaction 
    });
  } catch (error) {
    console.error("Deposit error:", error);
    return c.json({ error: "Erreur lors du dépôt" }, 500);
  }
});

// Withdraw money
app.post("/make-server-8075c05b/wallet/withdraw", async (c) => {
  try {
    const { userId, amount, method, phoneNumber } = await c.req.json();
    
    if (amount <= 0) {
      return c.json({ error: "Le montant doit être positif" }, 400);
    }

    const wallet = await kv.get(`wallet:${userId}`);
    if (!wallet) {
      return c.json({ error: "Wallet non trouvé" }, 404);
    }

    if (wallet.balance < amount) {
      return c.json({ error: "Solde insuffisant" }, 400);
    }

    // Update balance
    const newBalance = wallet.balance - amount;
    await kv.set(`wallet:${userId}`, {
      ...wallet,
      balance: newBalance,
    });

    // Create transaction
    const transaction = {
      id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: 'withdraw',
      amount,
      date: new Date().toISOString(),
      status: 'completed',
      description: `Retrait vers ${method}`,
      method,
      reference: `${method.toUpperCase()}-${Date.now()}`,
      phoneNumber,
    };

    // Add to transactions
    const transactions = await kv.get(`transactions:${userId}`) || [];
    transactions.unshift(transaction);
    await kv.set(`transactions:${userId}`, transactions);

    return c.json({ 
      message: "Retrait effectué avec succès", 
      balance: newBalance,
      transaction 
    });
  } catch (error) {
    console.error("Withdraw error:", error);
    return c.json({ error: "Erreur lors du retrait" }, 500);
  }
});

// Transfer money
app.post("/make-server-8075c05b/wallet/transfer", async (c) => {
  try {
    const { fromUserId, toPhone, amount } = await c.req.json();
    
    if (amount <= 0) {
      return c.json({ error: "Le montant doit être positif" }, 400);
    }

    // Get sender wallet
    const senderWallet = await kv.get(`wallet:${fromUserId}`);
    if (!senderWallet) {
      return c.json({ error: "Wallet non trouvé" }, 404);
    }

    if (senderWallet.balance < amount) {
      return c.json({ error: "Solde insuffisant" }, 400);
    }

    // Get receiver user ID
    const receiverId = await kv.get(`user:phone:${toPhone}`);
    if (!receiverId) {
      return c.json({ error: "Utilisateur destinataire non trouvé" }, 404);
    }

    const receiverWallet = await kv.get(`wallet:${receiverId}`);
    const receiverUser = await kv.get(`user:${receiverId}`);

    // Update sender balance
    const newSenderBalance = senderWallet.balance - amount;
    await kv.set(`wallet:${fromUserId}`, {
      ...senderWallet,
      balance: newSenderBalance,
    });

    // Update receiver balance
    const newReceiverBalance = (receiverWallet?.balance || 0) + amount;
    await kv.set(`wallet:${receiverId}`, {
      ...receiverWallet,
      balance: newReceiverBalance,
    });

    // Create sender transaction
    const senderTransaction = {
      id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: 'transfer_out',
      amount,
      date: new Date().toISOString(),
      status: 'completed',
      description: `Transfert vers ${receiverUser.name}`,
      method: 'wallet',
      to: toPhone,
    };

    // Create receiver transaction
    const receiverTransaction = {
      id: `txn_${Date.now() + 1}_${Math.random().toString(36).substr(2, 9)}`,
      type: 'transfer_in',
      amount,
      date: new Date().toISOString(),
      status: 'completed',
      description: `Transfert reçu`,
      method: 'wallet',
      from: fromUserId,
    };

    // Add to sender transactions
    const senderTransactions = await kv.get(`transactions:${fromUserId}`) || [];
    senderTransactions.unshift(senderTransaction);
    await kv.set(`transactions:${fromUserId}`, senderTransactions);

    // Add to receiver transactions
    const receiverTransactions = await kv.get(`transactions:${receiverId}`) || [];
    receiverTransactions.unshift(receiverTransaction);
    await kv.set(`transactions:${receiverId}`, receiverTransactions);

    return c.json({ 
      message: "Transfert effectué avec succès", 
      balance: newSenderBalance,
      transaction: senderTransaction,
      receiver: receiverUser.name
    });
  } catch (error) {
    console.error("Transfer error:", error);
    return c.json({ error: "Erreur lors du transfert" }, 500);
  }
});

// Get transactions
app.get("/make-server-8075c05b/transactions/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const transactions = await kv.get(`transactions:${userId}`) || [];
    
    return c.json({ transactions });
  } catch (error) {
    console.error("Get transactions error:", error);
    return c.json({ error: "Erreur lors de la récupération des transactions" }, 500);
  }
});

// ============= RIDES/BOOKINGS =============

// Create booking (client)
app.post("/make-server-8075c05b/bookings/create", async (c) => {
  try {
    const { userId, type, pickup, destination, details } = await c.req.json();
    
    const bookingId = `booking_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const booking = {
      id: bookingId,
      userId,
      type,
      pickup,
      destination,
      details,
      status: 'waiting',
      createdAt: new Date().toISOString(),
    };

    // Store booking
    await kv.set(`booking:${bookingId}`, booking);
    
    // Add to user's active booking
    await kv.set(`active_booking:${userId}`, bookingId);

    // Add to pending bookings list
    const pendingBookings = await kv.get('pending_bookings') || [];
    pendingBookings.unshift(bookingId);
    await kv.set('pending_bookings', pendingBookings);

    return c.json({ booking, message: "Réservation créée avec succès" });
  } catch (error) {
    console.error("Create booking error:", error);
    return c.json({ error: "Erreur lors de la création de la réservation" }, 500);
  }
});

// Get active booking
app.get("/make-server-8075c05b/bookings/active/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const bookingId = await kv.get(`active_booking:${userId}`);
    
    if (!bookingId) {
      return c.json({ booking: null });
    }

    const booking = await kv.get(`booking:${bookingId}`);
    return c.json({ booking });
  } catch (error) {
    console.error("Get active booking error:", error);
    return c.json({ error: "Erreur lors de la récupération de la réservation" }, 500);
  }
});

// Get pending bookings (for drivers)
app.get("/make-server-8075c05b/bookings/pending", async (c) => {
  try {
    const pendingBookingIds = await kv.get('pending_bookings') || [];
    const bookings = [];

    for (const bookingId of pendingBookingIds) {
      const booking = await kv.get(`booking:${bookingId}`);
      if (booking && booking.status === 'waiting') {
        bookings.push(booking);
      }
    }

    return c.json({ bookings });
  } catch (error) {
    console.error("Get pending bookings error:", error);
    return c.json({ error: "Erreur lors de la récupération des réservations" }, 500);
  }
});

// Accept booking (driver)
app.post("/make-server-8075c05b/bookings/accept", async (c) => {
  try {
    const { bookingId, driverId } = await c.req.json();
    
    const booking = await kv.get(`booking:${bookingId}`);
    if (!booking) {
      return c.json({ error: "Réservation non trouvée" }, 404);
    }

    if (booking.status !== 'waiting') {
      return c.json({ error: "Cette réservation n'est plus disponible" }, 400);
    }

    // Update booking
    const updatedBooking = {
      ...booking,
      driverId,
      status: 'accepted',
      acceptedAt: new Date().toISOString(),
    };
    await kv.set(`booking:${bookingId}`, updatedBooking);

    // Set as driver's active ride
    await kv.set(`active_ride:${driverId}`, bookingId);

    // Remove from pending bookings
    const pendingBookings = await kv.get('pending_bookings') || [];
    const filteredBookings = pendingBookings.filter((id: string) => id !== bookingId);
    await kv.set('pending_bookings', filteredBookings);

    return c.json({ booking: updatedBooking, message: "Réservation acceptée" });
  } catch (error) {
    console.error("Accept booking error:", error);
    return c.json({ error: "Erreur lors de l'acceptation de la réservation" }, 500);
  }
});

// Start ride (driver)
app.post("/make-server-8075c05b/bookings/start", async (c) => {
  try {
    const { bookingId } = await c.req.json();
    
    const booking = await kv.get(`booking:${bookingId}`);
    if (!booking) {
      return c.json({ error: "Réservation non trouvée" }, 404);
    }

    const updatedBooking = {
      ...booking,
      status: 'in_progress',
      startedAt: new Date().toISOString(),
    };
    await kv.set(`booking:${bookingId}`, updatedBooking);

    return c.json({ booking: updatedBooking, message: "Course démarrée" });
  } catch (error) {
    console.error("Start ride error:", error);
    return c.json({ error: "Erreur lors du démarrage de la course" }, 500);
  }
});

// Complete ride (driver)
app.post("/make-server-8075c05b/bookings/complete", async (c) => {
  try {
    const { bookingId, fare } = await c.req.json();
    
    const booking = await kv.get(`booking:${bookingId}`);
    if (!booking) {
      return c.json({ error: "Réservation non trouvée" }, 404);
    }

    // Calculate commission (5%)
    const commission = Math.round(fare * 0.05);
    const driverEarning = fare - commission;

    const updatedBooking = {
      ...booking,
      status: 'completed',
      completedAt: new Date().toISOString(),
      fare,
      commission,
      driverEarning,
    };
    await kv.set(`booking:${bookingId}`, updatedBooking);

    // Process payment from client wallet
    const clientWallet = await kv.get(`wallet:${booking.userId}`);
    if (clientWallet.balance < fare) {
      return c.json({ error: "Solde client insuffisant" }, 400);
    }

    // Deduct from client
    await kv.set(`wallet:${booking.userId}`, {
      ...clientWallet,
      balance: clientWallet.balance - fare,
    });

    // Add to driver
    const driverWallet = await kv.get(`wallet:${booking.driverId}`) || { balance: 0 };
    await kv.set(`wallet:${booking.driverId}`, {
      ...driverWallet,
      balance: (driverWallet.balance || 0) + driverEarning,
    });

    // Create client transaction
    const clientTransaction = {
      id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: 'payment',
      amount: fare,
      date: new Date().toISOString(),
      status: 'completed',
      description: `Paiement course ${booking.type}`,
      method: 'wallet',
      reference: bookingId,
    };

    const clientTransactions = await kv.get(`transactions:${booking.userId}`) || [];
    clientTransactions.unshift(clientTransaction);
    await kv.set(`transactions:${booking.userId}`, clientTransactions);

    // Create driver transaction
    const driverTransaction = {
      id: `txn_${Date.now() + 1}_${Math.random().toString(36).substr(2, 9)}`,
      type: 'earning',
      amount: driverEarning,
      date: new Date().toISOString(),
      status: 'completed',
      description: `Gain course ${booking.type}`,
      method: 'wallet',
      reference: bookingId,
    };

    const driverTransactions = await kv.get(`transactions:${booking.driverId}`) || [];
    driverTransactions.unshift(driverTransaction);
    await kv.set(`transactions:${booking.driverId}`, driverTransactions);

    // Clear active booking/ride
    await kv.del(`active_booking:${booking.userId}`);
    await kv.del(`active_ride:${booking.driverId}`);

    return c.json({ 
      booking: updatedBooking, 
      message: "Course terminée avec succès",
      driverEarning,
      commission
    });
  } catch (error) {
    console.error("Complete ride error:", error);
    return c.json({ error: "Erreur lors de la finalisation de la course" }, 500);
  }
});

// Cancel booking
app.post("/make-server-8075c05b/bookings/cancel", async (c) => {
  try {
    const { bookingId, userId } = await c.req.json();
    
    const booking = await kv.get(`booking:${bookingId}`);
    if (!booking) {
      return c.json({ error: "Réservation non trouvée" }, 404);
    }

    const updatedBooking = {
      ...booking,
      status: 'cancelled',
      cancelledAt: new Date().toISOString(),
    };
    await kv.set(`booking:${bookingId}`, updatedBooking);

    // Clear active booking/ride
    await kv.del(`active_booking:${booking.userId}`);
    if (booking.driverId) {
      await kv.del(`active_ride:${booking.driverId}`);
    }

    // Remove from pending if still pending
    const pendingBookings = await kv.get('pending_bookings') || [];
    const filteredBookings = pendingBookings.filter((id: string) => id !== bookingId);
    await kv.set('pending_bookings', filteredBookings);

    return c.json({ message: "Réservation annulée" });
  } catch (error) {
    console.error("Cancel booking error:", error);
    return c.json({ error: "Erreur lors de l'annulation" }, 500);
  }
});

// Get active ride (driver)
app.get("/make-server-8075c05b/rides/active/:driverId", async (c) => {
  try {
    const driverId = c.req.param("driverId");
    const bookingId = await kv.get(`active_ride:${driverId}`);
    
    if (!bookingId) {
      return c.json({ ride: null });
    }

    const ride = await kv.get(`booking:${bookingId}`);
    return c.json({ ride });
  } catch (error) {
    console.error("Get active ride error:", error);
    return c.json({ error: "Erreur lors de la récupération de la course" }, 500);
  }
});

// Health check endpoint
app.get("/make-server-8075c05b/health", (c) => {
  return c.json({ status: "ok", timestamp: new Date().toISOString() });
});

Deno.serve(app.fetch);
