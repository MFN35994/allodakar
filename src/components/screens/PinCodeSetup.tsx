import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { PinInput } from '../PinInput';
import { Button } from '../ui/button';
import { toast } from 'sonner@2.0.3';

export default function PinCodeSetup() {
  const navigate = useNavigate();
  const { setPinCode, refreshWallet } = useApp();
  const [step, setStep] = useState<'create' | 'confirm'>('create');
  const [firstPin, setFirstPin] = useState('');
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleFirstPinComplete = (pin: string) => {
    setFirstPin(pin);
    setError(false);
    setTimeout(() => {
      setStep('confirm');
    }, 300);
  };

  const handleConfirmPinComplete = async (pin: string) => {
    if (pin === firstPin) {
      setIsLoading(true);
      const success = await setPinCode(pin);
      setIsLoading(false);
      
      if (success) {
        await refreshWallet();
        toast.success('Code PIN créé avec succès');
        setTimeout(() => {
          navigate('/wallet');
        }, 500);
      } else {
        toast.error('Erreur lors de la création du PIN');
        setError(true);
      }
    } else {
      setError(true);
      toast.error('Les codes PIN ne correspondent pas');
      setTimeout(() => {
        setError(false);
        setStep('create');
        setFirstPin('');
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="flex items-center gap-4 px-4 py-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-semibold">Sécuriser mon Wallet</h1>
            <p className="text-sm text-gray-500">Créer un code PIN</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-8">
        {/* Security Icon */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center">
            {step === 'create' ? (
              <Lock className="w-10 h-10 text-yellow-600" />
            ) : (
              <ShieldCheck className="w-10 h-10 text-yellow-600" />
            )}
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold mb-2">
            {step === 'create' ? 'Créer un code PIN' : 'Confirmer le code PIN'}
          </h2>
          <p className="text-gray-600">
            {step === 'create' 
              ? 'Choisissez un code à 4 chiffres pour sécuriser votre wallet'
              : 'Saisissez à nouveau votre code PIN'
            }
          </p>
        </div>

        {/* PIN Input */}
        <div className="mb-8">
          <PinInput
            onComplete={step === 'create' ? handleFirstPinComplete : handleConfirmPinComplete}
            error={error}
          />
        </div>

        {/* Security Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex gap-3">
            <ShieldCheck className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-900">
              <p className="font-medium mb-1">Pourquoi un code PIN ?</p>
              <p className="text-blue-700">
                Votre code PIN protège votre wallet. Il sera demandé à chaque accès et transaction pour garantir la sécurité de vos fonds.
              </p>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 space-y-2">
          <p className="text-sm text-gray-600 font-medium">Conseils de sécurité :</p>
          <ul className="text-sm text-gray-600 space-y-1">
            <li className="flex items-start gap-2">
              <span className="text-yellow-500 mt-1">•</span>
              <span>Choisissez un code unique et facile à mémoriser</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-500 mt-1">•</span>
              <span>Ne partagez jamais votre code PIN</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-500 mt-1">•</span>
              <span>Évitez les séquences simples (1234, 0000, etc.)</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}