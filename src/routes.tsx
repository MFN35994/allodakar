import { createBrowserRouter } from 'react-router';
import RootLayout from './components/RootLayout';
import SplashScreen from './components/screens/SplashScreen';
import LoginScreen from './components/screens/LoginScreen';
import SelectionScreen from './components/screens/SelectionScreen';
import ClientRegistration from './components/screens/ClientRegistration';
import DriverRegistration from './components/screens/DriverRegistration';
import ClientDashboard from './components/screens/ClientDashboard';
import WaitingScreen from './components/screens/WaitingScreen';
import RideTracking from './components/screens/RideTracking';
import DriverDashboard from './components/screens/DriverDashboard';
import DriverEarnings from './components/screens/DriverEarnings';
import DriverNavigation from './components/screens/DriverNavigation';
import ProfileScreen from './components/screens/ProfileScreen';
import InfoScreen from './components/screens/InfoScreen';
import WalletScreen from './components/screens/WalletScreen';
import PinCodeSetup from './components/screens/PinCodeSetup';
import PinCodeVerification from './components/screens/PinCodeVerification';
import DepositScreen from './components/screens/DepositScreen';
import WithdrawScreen from './components/screens/WithdrawScreen';
import TransferScreen from './components/screens/TransferScreen';
import TransactionHistory from './components/screens/TransactionHistory';

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <SplashScreen />,
      },
      {
        path: "login",
        element: <LoginScreen setUserType={() => {}} setIsLoggedIn={() => {}} />,
      },
      {
        path: "selection",
        element: <SelectionScreen />,
      },
      {
        path: "register/client",
        element: <ClientRegistration setUserType={() => {}} setIsLoggedIn={() => {}} />,
      },
      {
        path: "register/driver",
        element: <DriverRegistration setUserType={() => {}} setIsLoggedIn={() => {}} />,
      },
      {
        path: "client/dashboard",
        element: <ClientDashboard />,
      },
      {
        path: "client/waiting",
        element: <WaitingScreen />,
      },
      {
        path: "client/tracking",
        element: <RideTracking />,
      },
      {
        path: "driver/dashboard",
        element: <DriverDashboard />,
      },
      {
        path: "driver/earnings",
        element: <DriverEarnings />,
      },
      {
        path: "driver/navigation",
        element: <DriverNavigation />,
      },
      {
        path: "profile",
        element: <ProfileScreen userType={null} setIsLoggedIn={() => {}} />,
      },
      {
        path: "info",
        element: <InfoScreen />,
      },
      {
        path: "wallet",
        element: <WalletScreen />,
      },
      {
        path: "wallet/setup-pin",
        element: <PinCodeSetup />,
      },
      {
        path: "wallet/verify-pin",
        element: <PinCodeVerification />,
      },
      {
        path: "wallet/deposit",
        element: <DepositScreen />,
      },
      {
        path: "wallet/withdraw",
        element: <WithdrawScreen />,
      },
      {
        path: "wallet/transfer",
        element: <TransferScreen />,
      },
      {
        path: "wallet/history",
        element: <TransactionHistory />,
      },
    ],
  },
]);