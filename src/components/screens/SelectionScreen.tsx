import { useNavigate } from 'react-router';
import { Button } from '../ui/button';
import { User, Car } from 'lucide-react';

export default function SelectionScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-6">
      <div className="max-w-md w-full space-y-8">
        {/* Logo */}
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-yellow-400 rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-4xl text-gray-900">AD</span>
          </div>
        </div>

        <h2 className="text-3xl text-center text-gray-900">Rejoignez-nous !</h2>
        
        <div className="space-y-4 mt-12">
          <button
            onClick={() => navigate('/register/client')}
            className="w-full p-6 bg-white border-2 border-gray-200 rounded-2xl hover:border-yellow-400 hover:shadow-lg transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-yellow-400 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <User className="w-7 h-7 text-gray-900" />
              </div>
              <div className="text-left flex-1">
                <h3 className="text-xl text-gray-900">Je suis Client</h3>
                <p className="text-gray-600">Réserver un voyage ou envoyer un colis</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => navigate('/register/driver')}
            className="w-full p-6 bg-white border-2 border-gray-200 rounded-2xl hover:border-yellow-400 hover:shadow-lg transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gray-900 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Car className="w-7 h-7 text-yellow-400" />
              </div>
              <div className="text-left flex-1">
                <h3 className="text-xl text-gray-900">Je suis Chauffeur</h3>
                <p className="text-gray-600">Gagner de l'argent en conduisant</p>
              </div>
            </div>
          </button>
        </div>

        <div className="text-center mt-8">
          <button 
            onClick={() => navigate('/login')}
            className="text-yellow-600 hover:text-yellow-700"
          >
            Déjà inscrit ? Se connecter
          </button>
        </div>
      </div>
    </div>
  );
}