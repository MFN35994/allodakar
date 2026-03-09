import { useNavigate } from 'react-router';
import { Button } from '../ui/button';
import BottomNav from '../common/BottomNav';
import RideCard from '../common/RideCard';
import StatsCard from '../common/StatsCard';
import ActiveRideBanner from '../common/ActiveRideBanner';
import { useApp } from '../../contexts/AppContext';
import type { RideRequest } from '../../lib/types';

export default function DriverDashboard() {
  const navigate = useNavigate();
  const { activeRide, setActiveRide } = useApp();

  const rideRequests: RideRequest[] = [
    {
      id: 1,
      type: 'voyage',
      from: 'Dakar, Plateau',
      to: 'Saint-Louis, Centre-ville',
      price: '15 000 F',
      customer: 'Amadou Diallo',
      date: '10 Nov 2025',
      time: '14:00',
      seats: 2
    },
    {
      id: 2,
      type: 'colis',
      from: 'Thiès',
      to: 'Kaolack',
      price: '8 500 F',
      customer: 'Fatou Seck',
      date: '10 Nov 2025',
      weight: '5 kg'
    },
    {
      id: 3,
      type: 'voyage',
      from: 'Mbour',
      to: 'Ziguinchor',
      price: '22 000 F',
      customer: 'Ibrahima Fall',
      date: '11 Nov 2025',
      time: '08:00',
      seats: 3
    }
  ];

  const handleAcceptRide = (id: number) => {
    const acceptedRide = rideRequests.find(r => r.id === id);
    if (acceptedRide) {
      // Create active ride
      setActiveRide({
        id: acceptedRide.id.toString(),
        type: acceptedRide.type,
        status: 'accepted',
        data: acceptedRide
      });
    }
    navigate('/driver/navigation');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#1f2937] text-white p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-[#facc15] rounded-xl flex items-center justify-center">
            <span className="text-2xl text-[#1f2937]">AD</span>
          </div>
          <div>
            <h1 className="text-xl">Mode Chauffeur</h1>
            <p className="text-sm text-gray-400">Bienvenue, Moussa</p>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          <StatsCard label="Courses du jour" value="3" variant="dark" />
          <StatsCard label="Gains du jour" value="27 500 F" variant="dark" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6 pb-24">
        {/* Active Ride Banner - shown above ride requests */}
        {activeRide && (
          <ActiveRideBanner 
            type={activeRide.type}
            status={activeRide.status}
          />
        )}

        <h2 className="text-xl text-gray-900 mb-4">Demandes de courses</h2>
        
        <div className="space-y-4">
          {rideRequests.map((request) => (
            <RideCard 
              key={request.id} 
              request={request} 
              onAccept={handleAcceptRide}
            />
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav userType="driver" />
    </div>
  );
}