import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { useApp } from '../../contexts/AppContext';
import { authApi } from '../../lib/api';
import { toast } from 'sonner@2.0.3';
import { Loader2 } from 'lucide-react';

interface LoginScreenProps {
  setUserType: (type: 'client' | 'driver') => void;
  setIsLoggedIn: (value: boolean) => void;
}

export default function LoginScreen({ setUserType, setIsLoggedIn }: LoginScreenProps) {
  const navigate = useNavigate();
  const { login } = useApp();
  const [role, setRole] = useState<'client' | 'driver'>('client');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Veuillez remplir tous les champs');
      return;
    }

    setIsLoading(true);
    
    const { data, error } = await authApi.login({ email, password });
    
    setIsLoading(false);
    
    if (error) {
      toast.error(error);
      return;
    }
    
    if (data?.user) {
      // Check if user type matches selected role
      if (data.user.type !== role) {
        toast.error(`Ce compte est enregistré comme ${data.user.type === 'client' ? 'Client' : 'Chauffeur'}`);
        return;
      }
      
      login(data.user);
      setUserType(data.user.type);
      setIsLoggedIn(true);
      toast.success('Connexion réussie !');
      navigate(data.user.type === 'client' ? '/client/dashboard' : '/driver/dashboard');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white p-6">
      {/* Logo */}
      <div className="flex justify-center mt-8 mb-12">
        <div className="w-20 h-20 bg-yellow-400 rounded-2xl flex items-center justify-center shadow-lg">
          <span className="text-4xl text-gray-900">AD</span>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 max-w-md w-full mx-auto">
        <h2 className="text-3xl text-gray-900 mb-8">Connexion</h2>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="exemple@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 rounded-xl"
              disabled={isLoading}
            />
          </div>

          <div className="space-y-3">
            <Label>Je suis</Label>
            <RadioGroup value={role} onValueChange={(value) => setRole(value as 'client' | 'driver')} disabled={isLoading}>
              <div className="flex items-center space-x-2 p-4 rounded-xl border border-gray-200 hover:border-yellow-400 transition-colors">
                <RadioGroupItem value="client" id="client" />
                <Label htmlFor="client" className="cursor-pointer flex-1">Client</Label>
              </div>
              <div className="flex items-center space-x-2 p-4 rounded-xl border border-gray-200 hover:border-yellow-400 transition-colors">
                <RadioGroupItem value="driver" id="driver" />
                <Label htmlFor="driver" className="cursor-pointer flex-1">Chauffeur</Label>
              </div>
            </RadioGroup>
          </div>

          <Button 
            type="submit"
            className="w-full bg-yellow-400 text-gray-900 hover:bg-yellow-500 h-14 rounded-xl shadow-md mt-8"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Connexion...
              </>
            ) : (
              'Se connecter'
            )}
          </Button>

          <div className="text-center mt-6">
            <button 
              type="button"
              onClick={() => navigate('/selection')}
              className="text-yellow-600 hover:text-yellow-700"
              disabled={isLoading}
            >
              Pas encore de compte ? S'inscrire
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}