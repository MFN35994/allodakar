import { useNavigate } from 'react-router';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Phone, Star, ChevronLeft, X } from 'lucide-react';
import { Alert, AlertDescription } from '../ui/alert';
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

export default function RideTracking() {
  const navigate = useNavigate();
  const { setActiveBooking } = useApp();

  const handleCompleteRide = () => {
    // Clear active booking
    setActiveBooking(null);
    navigate('/client/dashboard');
  };

  const handleCancelRide = () => {
    // Clear active booking
    setActiveBooking(null);
    navigate('/client/dashboard');
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Map Area */}
      <div className="relative h-2/3 bg-gradient-to-br from-green-100 to-blue-100">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/client/dashboard')}
          className="absolute top-6 left-6 z-10 p-3 bg-white rounded-xl shadow-lg hover:bg-gray-50"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Map Placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-yellow-400 rounded-full mx-auto flex items-center justify-center shadow-lg">
              <svg className="w-8 h-8 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-gray-600">Carte Google Maps</p>
          </div>
        </div>

        {/* Status Banner */}
        <div className="absolute top-20 left-6 right-6">
          <Alert className="border-green-500 bg-green-50 shadow-lg">
            <AlertDescription className="text-green-800 text-center">
              🚗 Chauffeur en route ! Arrivée estimée dans <strong>5 min</strong>
            </AlertDescription>
          </Alert>
        </div>
      </div>

      {/* Driver Info Card */}
      <div className="flex-1 bg-white rounded-t-3xl -mt-8 shadow-2xl p-6">
        <Card className="p-6 rounded-2xl shadow-sm border-gray-200">
          <div className="flex items-start gap-4">
            {/* Driver Avatar */}
            <div className="w-16 h-16 bg-gray-900 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-2xl text-white">MN</span>
            </div>

            {/* Driver Details */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-lg text-gray-900">Moussa Ndiaye</h3>
                  <p className="text-gray-600">Toyota Corolla • DK-1234-AB</p>
                </div>
                <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm">4.8</span>
                </div>
              </div>

              <div className="flex gap-3 mt-4">
                <Button className="flex-1 bg-yellow-400 text-gray-900 hover:bg-yellow-500 rounded-xl">
                  <Phone className="w-4 h-4 mr-2" />
                  Appeler
                </Button>
                <Button variant="outline" className="flex-1 rounded-xl">
                  Message
                </Button>
              </div>
            </div>
          </div>

          {/* Trip Details */}
          <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full mt-1.5"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Point de départ</p>
                <p className="text-gray-900">Dakar, Plateau</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-3 h-3 bg-red-500 rounded-full mt-1.5"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Destination</p>
                <p className="text-gray-900">Saint-Louis, Centre-ville</p>
              </div>
            </div>
          </div>
        </Card>

        <div className="mt-6 space-y-3">
          <Button 
            onClick={handleCompleteRide}
            className="w-full h-12 rounded-xl bg-[#facc15] text-[#1f2937] hover:bg-[#fcd34d]"
          >
            Terminer la course
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button 
                variant="outline"
                className="w-full h-12 rounded-xl border-red-200 text-red-600 hover:bg-red-50"
              >
                <X className="w-4 h-4 mr-2" />
                Annuler la course
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Annuler la course ?</AlertDialogTitle>
                <AlertDialogDescription>
                  Êtes-vous sûr de vouloir annuler cette course ? Des frais d'annulation peuvent s'appliquer.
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
      </div>
    </div>
  );
}