import { useNavigate } from 'react-router';
import { MapPin, Package, ChevronRight, Clock } from 'lucide-react';
import { Button } from '../ui/button';

interface ActiveBookingBannerProps {
  type: 'voyage' | 'colis';
  status: 'waiting' | 'accepted' | 'in_progress';
}

export default function ActiveBookingBanner({ type, status }: ActiveBookingBannerProps) {
  const navigate = useNavigate();

  const handleViewStatus = () => {
    if (status === 'waiting') {
      navigate('/client/waiting');
    } else {
      navigate('/client/tracking');
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'waiting':
        return 'En attente de confirmation';
      case 'accepted':
        return 'Course acceptée';
      case 'in_progress':
        return 'En cours';
      default:
        return '';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'waiting':
        return 'bg-yellow-50 border-yellow-200';
      case 'accepted':
      case 'in_progress':
        return 'bg-green-50 border-green-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div 
      className={`rounded-xl border-2 p-4 mb-6 shadow-sm transition-all ${getStatusColor()}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1">
          <div className="w-10 h-10 bg-[#facc15] rounded-lg flex items-center justify-center flex-shrink-0">
            {type === 'voyage' ? (
              <MapPin className="w-5 h-5 text-[#1f2937]" />
            ) : (
              <Package className="w-5 h-5 text-[#1f2937]" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-600 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {getStatusText()}
            </p>
            <p className="text-gray-900 truncate">
              {type === 'voyage' ? 'Voyage' : 'Colis Yobanté'}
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