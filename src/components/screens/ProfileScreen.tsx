import { useNavigate } from 'react-router';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { ChevronLeft, ChevronRight, User, Phone, History, HelpCircle, LogOut } from 'lucide-react';

interface ProfileScreenProps {
  userType: 'client' | 'driver' | null;
  setIsLoggedIn: (value: boolean) => void;
}

export default function ProfileScreen({ userType, setIsLoggedIn }: ProfileScreenProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('/login');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)} 
            className="p-2 hover:bg-gray-100 rounded-xl"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl text-gray-900">Mon Profil</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6 pb-24">
        {/* Profile Info Card */}
        <Card className="p-6 rounded-2xl shadow-sm mb-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-3xl text-gray-900">
                {userType === 'driver' ? 'MN' : 'AD'}
              </span>
            </div>
            <div className="flex-1">
              <h2 className="text-xl text-gray-900">
                {userType === 'driver' ? 'Moussa Ndiaye' : 'Amadou Diallo'}
              </h2>
              <p className="text-gray-600 flex items-center gap-2 mt-1">
                <Phone className="w-4 h-4" />
                +221 77 123 45 67
              </p>
              {userType === 'driver' && (
                <div className="flex items-center gap-2 mt-2">
                  <div className="px-3 py-1 bg-green-100 rounded-lg">
                    <span className="text-sm text-green-700">Vérifié ✓</span>
                  </div>
                  <div className="px-3 py-1 bg-yellow-100 rounded-lg">
                    <span className="text-sm text-yellow-700">⭐ 4.8</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Menu Items */}
        <div className="space-y-3">
          <button 
            onClick={() => {}}
            className="w-full bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <User className="w-5 h-5 text-gray-600" />
                </div>
                <span className="text-gray-900">Modifier le profil</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>

          <button 
            onClick={() => {}}
            className="w-full bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <History className="w-5 h-5 text-gray-600" />
                </div>
                <span className="text-gray-900">Historique des courses</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>

          <button 
            onClick={() => navigate('/info')}
            className="w-full bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <HelpCircle className="w-5 h-5 text-gray-600" />
                </div>
                <span className="text-gray-900">Aide & Support</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>
        </div>

        {/* Driver Specific Stats */}
        {userType === 'driver' && (
          <Card className="mt-6 p-5 rounded-2xl shadow-sm bg-gradient-to-br from-gray-900 to-gray-800 text-white">
            <h3 className="text-lg mb-4">Vos Statistiques</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Total des courses</span>
                <span>142 courses</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Note moyenne</span>
                <span>4.8 ⭐</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Membre depuis</span>
                <span>Janvier 2024</span>
              </div>
            </div>
          </Card>
        )}

        {/* Logout Button */}
        <Button 
          onClick={handleLogout}
          variant="destructive"
          className="w-full mt-8 h-14 rounded-xl bg-red-600 hover:bg-red-700"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Se déconnecter
        </Button>
      </div>
    </div>
  );
}