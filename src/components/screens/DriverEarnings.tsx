import { useNavigate } from 'react-router';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { MapPin, DollarSign, User, TrendingUp, Calendar } from 'lucide-react';

export default function DriverEarnings() {
  const navigate = useNavigate();

  const earningsHistory = [
    { date: '10 Nov 2025', trips: 3, amount: '27 500 F' },
    { date: '9 Nov 2025', trips: 5, amount: '42 000 F' },
    { date: '8 Nov 2025', trips: 2, amount: '18 500 F' },
    { date: '7 Nov 2025', trips: 4, amount: '35 000 F' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gray-900 text-white p-6 shadow-lg">
        <h1 className="text-2xl mb-6">Mes Gains</h1>
        
        {/* Balance Card */}
        <Card className="bg-gradient-to-br from-yellow-400 to-yellow-500 border-0 p-6 rounded-2xl shadow-xl">
          <p className="text-gray-900 text-sm mb-2">Solde actuel</p>
          <p className="text-4xl text-gray-900 mb-6">123 000 F</p>
          <div className="flex gap-3">
            <Button className="flex-1 bg-gray-900 text-white hover:bg-gray-800 rounded-xl">
              Retirer
            </Button>
            <Button className="flex-1 bg-white text-gray-900 hover:bg-gray-100 rounded-xl">
              Déposer
            </Button>
          </div>
        </Card>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6 pb-24">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card className="p-4 rounded-xl shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-yellow-600" />
              <p className="text-sm text-gray-600">Aujourd'hui</p>
            </div>
            <p className="text-2xl text-gray-900">27 500 F</p>
            <p className="text-xs text-gray-500 mt-1">3 courses</p>
          </Card>

          <Card className="p-4 rounded-xl shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <p className="text-sm text-gray-600">Cette semaine</p>
            </div>
            <p className="text-2xl text-gray-900">123 000 F</p>
            <p className="text-xs text-gray-500 mt-1">14 courses</p>
          </Card>
        </div>

        {/* Earnings History */}
        <div className="space-y-3">
          <h2 className="text-lg text-gray-900">Historique</h2>
          
          {earningsHistory.map((day, index) => (
            <Card key={index} className="p-4 rounded-xl shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-900">{day.date}</p>
                  <p className="text-sm text-gray-600">{day.trips} course{day.trips > 1 ? 's' : ''}</p>
                </div>
                <p className="text-xl text-gray-900">{day.amount}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Monthly Summary */}
        <Card className="mt-6 p-5 rounded-xl shadow-sm bg-gradient-to-br from-gray-900 to-gray-800 text-white">
          <h3 className="text-lg mb-4">Résumé du mois</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">Total des courses</span>
              <span>42 courses</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Distance parcourue</span>
              <span>2 450 km</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Note moyenne</span>
              <span>4.8 ⭐</span>
            </div>
            <div className="border-t border-gray-700 pt-3 mt-3">
              <div className="flex justify-between">
                <span className="text-yellow-400">Total gagné</span>
                <span className="text-2xl text-yellow-400">456 000 F</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="flex items-center justify-around h-16">
          <button 
            onClick={() => navigate('/driver/dashboard')}
            className="flex flex-col items-center gap-1 p-2 text-gray-500 hover:text-gray-700"
          >
            <MapPin className="w-6 h-6" />
            <span className="text-xs">Courses</span>
          </button>
          <button 
            onClick={() => navigate('/driver/earnings')}
            className="flex flex-col items-center gap-1 p-2 text-yellow-600"
          >
            <DollarSign className="w-6 h-6" />
            <span className="text-xs">Gains</span>
          </button>
          <button 
            onClick={() => navigate('/profile')}
            className="flex flex-col items-center gap-1 p-2 text-gray-500 hover:text-gray-700"
          >
            <User className="w-6 h-6" />
            <span className="text-xs">Profil</span>
          </button>
        </div>
      </div>
    </div>
  );
}