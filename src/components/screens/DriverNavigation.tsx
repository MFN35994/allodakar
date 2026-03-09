import { useNavigate } from 'react-router';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Navigation, X, Phone, ChevronLeft } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../ui/alert-dialog';

export default function DriverNavigation() {
  const navigate = useNavigate();
  const { activeRide, setActiveRide } = useApp();

  const handleStartRide = () => {
    // Update ride status to in_progress
    if (activeRide) {
      setActiveRide({
        ...activeRide,
        status: 'in_progress'
      });
    }
  };

  const handleCancelRide = () => {
    // Clear active ride
    setActiveRide(null);
    navigate('/driver/dashboard');
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Map Area */}
      <div className="relative flex-1 bg-gradient-to-br from-green-100 to-blue-100">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/driver/dashboard')}
          className="absolute top-6 left-6 z-10 p-3 bg-white rounded-xl shadow-lg hover:bg-gray-50"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Map Placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-3">
            <Navigation className="w-16 h-16 text-yellow-600 mx-auto" />
            <p className="text-gray-600">Navigation Google Maps</p>
            <p className="text-sm text-gray-500">Dakar → Saint-Louis</p>
          </div>
        </div>

        {/* Top Info Banner */}
        <div className="absolute top-6 left-20 right-6">
          <Card className="p-4 rounded-2xl shadow-xl bg-white/95 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Destination</p>
                <p className="text-lg text-gray-900">Saint-Louis, Centre-ville</p>
                <p className="text-sm text-gray-600 mt-1">Client: Amadou Diallo</p>
              </div>
              <div className="text-right">
                <p className="text-2xl text-yellow-600">15 000 F</p>
                <p className="text-sm text-gray-600">2 places</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="bg-white p-6 shadow-2xl rounded-t-3xl">
        <div className="space-y-3">
          <div className="flex gap-3">
            <Button 
              onClick={handleStartRide}
              className="flex-1 bg-green-600 text-white hover:bg-green-700 h-14 rounded-xl"
            >
              <Navigation className="w-5 h-5 mr-2" />
              Démarrer la course
            </Button>
            <Button className="w-14 h-14 bg-yellow-400 text-gray-900 hover:bg-yellow-500 rounded-xl">
              <Phone className="w-5 h-5" />
            </Button>
          </div>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button 
                variant="outline" 
                className="w-full h-12 rounded-xl border-red-300 text-red-600 hover:bg-red-50"
              >
                <X className="w-5 h-5 mr-2" />
                Annuler la course
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Annuler la course ?</AlertDialogTitle>
                <AlertDialogDescription>
                  Êtes-vous sûr de vouloir annuler cette course ? Le client sera notifié de l'annulation.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Non, continuer</AlertDialogCancel>
                <AlertDialogAction onClick={handleCancelRide} className="bg-red-600 hover:bg-red-700">
                  Oui, annuler
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        {/* Trip Details */}
        <Card className="mt-4 p-4 rounded-xl bg-gray-50">
          <h3 className="text-sm text-gray-600 mb-3">Détails du trajet</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Distance</span>
              <span className="text-gray-900">264 km</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Durée estimée</span>
              <span className="text-gray-900">3h 45min</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Paiement</span>
              <span className="text-gray-900">Wave</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}