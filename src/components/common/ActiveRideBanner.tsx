import { useNavigate } from 'react-router';
import { Navigation, ChevronRight, Clock } from 'lucide-react';
import { Button } from '../ui/button';

interface ActiveRideBannerProps {
  type: 'voyage' | 'colis';
  status: 'accepted' | 'in_progress';
}

export default function ActiveRideBanner({ type, status }: ActiveRideBannerProps) {
  const navigate = useNavigate();

  const handleViewStatus = () => {
    navigate('/driver/navigation');
  };

  const getStatusText = () => {
    switch (status) {
      case 'accepted':
        return 'Course acceptée - En route';
      case 'in_progress':
        return 'Course en cours';
      default:
        return '';
    }
  };

  return (
    <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4 mb-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1">
          <div className="w-10 h-10 bg-[#facc15] rounded-lg flex items-center justify-center flex-shrink-0">
            <Navigation className="w-5 h-5 text-[#1f2937]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-green-700 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {getStatusText()}
            </p>
            <p className="text-gray-900 truncate">
              {type === 'voyage' ? 'Transport passager' : 'Livraison colis'}
            </p>
          </div>
        </div>
        <Button 
          onClick={handleViewStatus}
          size="sm"
          className="bg-[#facc15] text-[#1f2937] hover:bg-[#fcd34d] h-9 px-4 rounded-lg flex items-center gap-1 flex-shrink-0"
        >
          Voir le statut
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}