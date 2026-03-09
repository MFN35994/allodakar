import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { ArrowLeft, Lock } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { PinInput } from '../PinInput';
import { toast } from 'sonner@2.0.3';

export default function PinCodeVerification() {
  const navigate = useNavigate();
  const location = useLocation();
  const { verifyPinCode } = useApp();
  const [error, setError] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const from = location.state?.from || '/wallet';

  const handlePinComplete = async (pin: string) => {
    setIsLoading(true);
    const isValid = await verifyPinCode(pin);
    setIsLoading(false);

    if (isValid) {
      toast.success('Code PIN correct');
      setTimeout(() => {
        navigate(from, { replace: true });
      }, 300);
    } else {
      setError(true);
      setAttempts(prev => prev + 1);
      toast.error('Code PIN incorrect');
      
      if (attempts >= 2) {
        toast.error('Trop de tentatives incorrectes');
        setTimeout(() => {
          navigate('/client/dashboard');
        }, 1500);
      } else {
        setTimeout(() => {
          setError(false);
        }, 1000);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="flex items-center gap-4 px-4 py-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-semibold">Vérification</h1>
            <p className="text-sm text-gray-500">Saisir le code PIN</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-12">
        {/* Lock Icon */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center">
            <Lock className="w-10 h-10 text-yellow-600" />
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold mb-2">
            Entrez votre code PIN
          </h2>
          <p className="text-gray-600">
            Pour accéder à votre wallet
          </p>
          {attempts > 0 && (
            <p className="text-red-600 text-sm mt-2">
              Tentative {attempts}/3
            </p>
          )}
        </div>

        {/* PIN Input */}
        <div className="mb-8">
          <PinInput
            onComplete={handlePinComplete}
            error={error}
            disabled={attempts >= 3}
          />
        </div>

        {/* Forgot PIN */}
        <div className="text-center">
          <button className="text-sm text-yellow-600 hover:text-yellow-700 font-medium">
            Code PIN oublié ?
          </button>
        </div>
      </div>
    </div>
  );
}