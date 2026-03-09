import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { ChevronLeft, Upload, Loader2 } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { authApi } from '../../lib/api';
import { toast } from 'sonner@2.0.3';

interface DriverRegistrationProps {
  setUserType: (type: 'driver') => void;
  setIsLoggedIn: (value: boolean) => void;
}

export default function DriverRegistration({ setUserType, setIsLoggedIn }: DriverRegistrationProps) {
  const navigate = useNavigate();
  const { login } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    acceptTerms: false
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.password) {
      toast.error('Veuillez remplir tous les champs');
      return;
    }

    if (!formData.acceptTerms) {
      toast.error('Veuillez accepter les conditions d\'utilisation');
      return;
    }

    setIsLoading(true);
    
    const { data, error } = await authApi.register({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      type: 'driver'
    });
    
    setIsLoading(false);
    
    if (error) {
      toast.error(error);
      return;
    }
    
    if (data?.user) {
      login(data.user);
      setUserType('driver');
      setIsLoggedIn(true);
      toast.success('Inscription réussie ! Bienvenue comme chauffeur');
      navigate('/driver/dashboard');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white p-6 pb-24 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-xl" disabled={isLoading}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="text-2xl text-gray-900">Inscription Chauffeur</h2>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex-1 max-w-md w-full mx-auto space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name">Prénom & Nom</Label>
          <Input 
            id="name" 
            type="text" 
            placeholder="Moussa Ba"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="h-12 rounded-xl"
            disabled={isLoading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input 
            id="email" 
            type="email" 
            placeholder="moussa@example.com"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="h-12 rounded-xl"
            disabled={isLoading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Numéro de téléphone</Label>
          <Input 
            id="phone" 
            type="tel" 
            placeholder="+221 77 123 45 67"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="h-12 rounded-xl"
            disabled={isLoading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Mot de passe</Label>
          <Input 
            id="password" 
            type="password" 
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            className="h-12 rounded-xl"
            disabled={isLoading}
          />
        </div>

        {/* Note: Les champs pour permis, carte grise, etc. peuvent être ajoutés plus tard */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            📋 Les documents (permis, carte grise, assurance) seront à fournir lors de la validation de votre compte.
          </p>
        </div>

        <div className="flex items-start space-x-2">
          <Checkbox 
            id="terms" 
            checked={formData.acceptTerms}
            onCheckedChange={(checked) => setFormData({...formData, acceptTerms: checked as boolean})}
            disabled={isLoading}
          />
          <Label htmlFor="terms" className="text-sm leading-5 cursor-pointer">
            J'accepte les conditions d'utilisation et la politique de confidentialité d'Allô Dakar
          </Label>
        </div>

        <Button 
          type="submit"
          className="w-full bg-yellow-400 text-gray-900 hover:bg-yellow-500 h-14 rounded-xl shadow-md mt-8"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Inscription...
            </>
          ) : (
            'S\'inscrire comme Chauffeur'
          )}
        </Button>
      </form>
    </div>
  );
}