import { useNavigate } from 'react-router';
import { Button } from '../ui/button';
import AppLogo from '../common/AppLogo';

export default function SplashScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-[#1f2937] to-gray-800 text-white p-6">
      <div className="flex flex-col items-center gap-8 max-w-md w-full">
        {/* Logo */}
        <AppLogo size="xl" />
        
        {/* App Name */}
        <h1 className="text-5xl text-center">Allô Dakar</h1>
        
        {/* Tagline */}
        <p className="text-center text-gray-300 text-xl">
          Votre partenaire de voyage interurbain
        </p>
        
        {/* CTA Button */}
        <Button 
          onClick={() => navigate('/login')}
          className="w-full mt-12 bg-[#facc15] text-[#1f2937] hover:bg-[#fcd34d] h-14 rounded-xl shadow-lg"
        >
          Commencer
        </Button>
      </div>
    </div>
  );
}