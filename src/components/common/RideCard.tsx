import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { MapPin, Package, User, Calendar, Clock } from 'lucide-react';
import type { RideRequest } from '../../lib/types';

interface RideCardProps {
  request: RideRequest;
  onAccept: (id: number) => void;
  showAcceptButton?: boolean;
}

export default function RideCard({ request, onAccept, showAcceptButton = true }: RideCardProps) {
  return (
    <Card className="p-5 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          {request.type === 'voyage' ? (
            <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
              <MapPin className="w-5 h-5 text-yellow-600" />
            </div>
          ) : (
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
          )}
          <div>
            <span className="text-sm text-gray-600">
              {request.type === 'voyage' ? 'Voyage' : 'Colis'}
            </span>
            <p className="text-lg text-[#1f2937]">{request.price}</p>
          </div>
        </div>
      </div>

      {/* Route Information */}
      <div className="space-y-3 mb-4">
        <div className="flex items-start gap-3">
          <div className="w-3 h-3 bg-green-500 rounded-full mt-1.5"></div>
          <div className="flex-1">
            <p className="text-sm text-gray-600">Départ</p>
            <p className="text-[#1f2937]">{request.from}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="w-3 h-3 bg-red-500 rounded-full mt-1.5"></div>
          <div className="flex-1">
            <p className="text-sm text-gray-600">Arrivée</p>
            <p className="text-[#1f2937]">{request.to}</p>
          </div>
        </div>
      </div>

      {/* Customer and Date Info */}
      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
        <div className="flex items-center gap-1">
          <User className="w-4 h-4" />
          <span>{request.customer}</span>
        </div>
        <div className="flex items-center gap-1">
          <Calendar className="w-4 h-4" />
          <span>{request.date}</span>
        </div>
        {request.time && (
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{request.time}</span>
          </div>
        )}
      </div>

      {/* Additional Details */}
      <div className="space-y-1 mb-4">
        {request.seats && (
          <p className="text-sm text-gray-600">
            {request.seats} place{request.seats > 1 ? 's' : ''}
          </p>
        )}
        {request.weight && (
          <p className="text-sm text-gray-600">
            Poids: {request.weight}
          </p>
        )}
      </div>

      {/* Accept Button */}
      {showAcceptButton && (
        <Button 
          onClick={() => onAccept(request.id)}
          className="w-full bg-[#facc15] text-[#1f2937] hover:bg-[#fcd34d] h-12 rounded-xl"
        >
          Accepter la course
        </Button>
      )}
    </Card>
  );
}
