import { useNavigate } from 'react-router';
import { Button } from '../ui/button';
import { Loader2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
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

export default function WaitingScreen() {
  const navigate = useNavigate();
  const { activeBooking, setActiveBooking } = useApp();
  const [showApproval, setShowApproval] = useState(false);

  useEffect(() => {
    // Simulate driver approval after 3 seconds
    const timer = setTimeout(() => {
      setShowApproval(true);
      // Update booking status to accepted
      if (activeBooking) {
        setActiveBooking({
          ...activeBooking,
          status: 'accepted'
        });
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleViewRide = () => {
    navigate('/client/tracking');
  };

  const handleCancelBooking = () => {
    // Clear active booking
    setActiveBooking(null);
    navigate('/client/dashboard');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-6">
      <div className="max-w-md w-full text-center space-y-8">
        {!showApproval ? (
          <>
            <Loader2 className="w-20 h-20 text-yellow-400 animate-spin mx-auto" />
            
            <div className="space-y-3">
              <h2 className="text-2xl text-gray-900">Merci de patienter...</h2>
              <p className="text-gray-600">
                Votre demande est en cours de traitement. Un de nos chauffeurs va approuver votre demande.
              </p>
            </div>

            <div className="space-y-3">
              <Button 
                onClick={() => navigate('/client/dashboard')}
                variant="outline"
                className="w-full h-12 rounded-xl"
              >
                Retour à l'accueil
              </Button>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button 
                    variant="destructive"
                    className="w-full h-12 rounded-xl"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Annuler la demande
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Annuler la demande ?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Êtes-vous sûr de vouloir annuler cette demande ? Cette action est irréversible.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Non, continuer</AlertDialogCancel>
                    <AlertDialogAction onClick={handleCancelBooking} className="bg-red-600 hover:bg-red-700">
                      Oui, annuler
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-green-500 space-y-6">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl text-gray-900">Réservation approuvée !</h2>
              <p className="text-gray-600">
                Un chauffeur a accepté votre demande. Vous pouvez maintenant suivre votre course.
              </p>
            </div>

            <Button 
              onClick={handleViewRide}
              className="w-full bg-yellow-400 text-gray-900 hover:bg-yellow-500 h-14 rounded-xl shadow-md"
            >
              Cliquez pour voir
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}