import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Card } from '../ui/card';
import { Sparkles } from 'lucide-react';
import AppHeader from '../common/AppHeader';
import BottomNav from '../common/BottomNav';
import ActiveBookingBanner from '../common/ActiveBookingBanner';
import { useApp } from '../../contexts/AppContext';

export default function ClientDashboard() {
  const navigate = useNavigate();
  const { activeBooking, setActiveBooking } = useApp();
  const [activeTab, setActiveTab] = useState('voyager');
  const [voyageForm, setVoyageForm] = useState({
    departure: '',
    arrival: '',
    date: '',
    time: '',
    seats: '1',
    payment: 'wave'
  });
  const [parcelForm, setParcelForm] = useState({
    senderName: '',
    senderPhone: '',
    recipientName: '',
    recipientPhone: '',
    recipientAddress: '',
    parcelDescription: '',
    parcelWeight: '',
    payment: 'wave'
  });

  const handleVoyageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create active booking
    setActiveBooking({
      id: Date.now().toString(),
      type: 'voyage',
      status: 'waiting',
      data: voyageForm
    });
    navigate('/client/waiting');
  };

  const handleParcelSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create active booking
    setActiveBooking({
      id: Date.now().toString(),
      type: 'colis',
      status: 'waiting',
      data: parcelForm
    });
    navigate('/client/waiting');
  };

  const generateSMS = () => {
    const message = `Bonjour ${parcelForm.recipientName}, vous allez recevoir un colis via Allô Dakar. Merci de vous rendre disponible.`;
    alert(`SMS généré:\n\n${message}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <AppHeader />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-20">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
            <TabsList className="w-full h-14 bg-white rounded-none border-b-0">
              <TabsTrigger value="voyager" className="flex-1 h-full data-[state=active]:border-b-2 data-[state=active]:border-[#facc15] rounded-none">
                Voyager
              </TabsTrigger>
              <TabsTrigger value="yobante" className="flex-1 h-full data-[state=active]:border-b-2 data-[state=active]:border-[#facc15] rounded-none">
                Yobanté (Colis)
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="p-6">
            {/* Active Booking Banner - shown above forms */}
            {activeBooking && (
              <ActiveBookingBanner 
                type={activeBooking.type}
                status={activeBooking.status}
              />
            )}

            <TabsContent value="voyager" className="mt-0 space-y-6">
              <form onSubmit={handleVoyageSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="departure">Point de départ</Label>
                  <Input 
                    id="departure" 
                    placeholder="Ex: Dakar"
                    value={voyageForm.departure}
                    onChange={(e) => setVoyageForm({...voyageForm, departure: e.target.value})}
                    className="h-12 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="arrival">Point d'arrivée</Label>
                  <Input 
                    id="arrival" 
                    placeholder="Ex: Saint-Louis"
                    value={voyageForm.arrival}
                    onChange={(e) => setVoyageForm({...voyageForm, arrival: e.target.value})}
                    className="h-12 rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Input 
                      id="date" 
                      type="date"
                      value={voyageForm.date}
                      onChange={(e) => setVoyageForm({...voyageForm, date: e.target.value})}
                      className="h-12 rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="time">Heure</Label>
                    <Input 
                      id="time" 
                      type="time"
                      value={voyageForm.time}
                      onChange={(e) => setVoyageForm({...voyageForm, time: e.target.value})}
                      className="h-12 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="seats">Nombre de places</Label>
                  <Input 
                    id="seats" 
                    type="number" 
                    min="1"
                    max="4"
                    value={voyageForm.seats}
                    onChange={(e) => setVoyageForm({...voyageForm, seats: e.target.value})}
                    className="h-12 rounded-xl"
                  />
                </div>

                <div className="space-y-3">
                  <Label>Mode de paiement</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setVoyageForm({...voyageForm, payment: 'wallet'})}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        voyageForm.payment === 'wallet'
                          ? 'border-[#facc15] bg-yellow-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <span className={voyageForm.payment === 'wallet' ? 'text-yellow-700' : 'text-gray-700'}>
                        💰 Wallet
                      </span>
                    </button>
                    {['Wave', 'OM', 'Yass'].map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setVoyageForm({...voyageForm, payment: method.toLowerCase()})}
                        className={`p-3 rounded-xl border-2 transition-all ${
                          voyageForm.payment === method.toLowerCase()
                            ? 'border-[#facc15] bg-yellow-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <span className={voyageForm.payment === method.toLowerCase() ? 'text-yellow-700' : 'text-gray-700'}>
                          {method}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-[#facc15] text-[#1f2937] hover:bg-[#fcd34d] h-14 rounded-xl shadow-md mt-8"
                >
                  Valider la réservation
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="yobante" className="mt-0 space-y-6">
              <form onSubmit={handleParcelSubmit} className="space-y-6">
                {/* Sender Info */}
                <Card className="p-5 rounded-xl shadow-sm">
                  <h3 className="text-lg mb-4 text-gray-900">Informations Expéditeur</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="senderName">Nom complet</Label>
                      <Input 
                        id="senderName" 
                        placeholder="Votre nom"
                        value={parcelForm.senderName}
                        onChange={(e) => setParcelForm({...parcelForm, senderName: e.target.value})}
                        className="h-12 rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="senderPhone">Téléphone</Label>
                      <Input 
                        id="senderPhone" 
                        type="tel"
                        placeholder="+221 77 123 45 67"
                        value={parcelForm.senderPhone}
                        onChange={(e) => setParcelForm({...parcelForm, senderPhone: e.target.value})}
                        className="h-12 rounded-xl"
                      />
                    </div>
                  </div>
                </Card>

                {/* Recipient Info */}
                <Card className="p-5 rounded-xl shadow-sm">
                  <h3 className="text-lg mb-4 text-gray-900">Informations Destinataire</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="recipientName">Nom complet</Label>
                      <Input 
                        id="recipientName" 
                        placeholder="Nom du destinataire"
                        value={parcelForm.recipientName}
                        onChange={(e) => setParcelForm({...parcelForm, recipientName: e.target.value})}
                        className="h-12 rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="recipientPhone">Téléphone</Label>
                      <Input 
                        id="recipientPhone" 
                        type="tel"
                        placeholder="+221 77 123 45 67"
                        value={parcelForm.recipientPhone}
                        onChange={(e) => setParcelForm({...parcelForm, recipientPhone: e.target.value})}
                        className="h-12 rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="recipientAddress">Adresse de livraison</Label>
                      <Input 
                        id="recipientAddress" 
                        placeholder="Adresse complète"
                        value={parcelForm.recipientAddress}
                        onChange={(e) => setParcelForm({...parcelForm, recipientAddress: e.target.value})}
                        className="h-12 rounded-xl"
                      />
                    </div>
                  </div>
                </Card>

                {/* Parcel Info */}
                <Card className="p-5 rounded-xl shadow-sm">
                  <h3 className="text-lg mb-4 text-gray-900">Informations Colis</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="parcelDescription">Description du colis</Label>
                      <Input 
                        id="parcelDescription" 
                        placeholder="Ex: Vêtements, documents..."
                        value={parcelForm.parcelDescription}
                        onChange={(e) => setParcelForm({...parcelForm, parcelDescription: e.target.value})}
                        className="h-12 rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parcelWeight">Poids (kg)</Label>
                      <Input 
                        id="parcelWeight" 
                        type="number"
                        placeholder="Ex: 2"
                        value={parcelForm.parcelWeight}
                        onChange={(e) => setParcelForm({...parcelForm, parcelWeight: e.target.value})}
                        className="h-12 rounded-xl"
                      />
                    </div>
                  </div>
                </Card>

                {/* AI SMS Generator */}
                <Button 
                  type="button"
                  onClick={generateSMS}
                  variant="outline"
                  className="w-full h-12 rounded-xl border-[#facc15] text-yellow-700 hover:bg-yellow-50"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Générer un SMS pour le destinataire
                </Button>

                <div className="space-y-3">
                  <Label>Mode de paiement</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setParcelForm({...parcelForm, payment: 'wallet'})}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        parcelForm.payment === 'wallet'
                          ? 'border-[#facc15] bg-yellow-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <span className={parcelForm.payment === 'wallet' ? 'text-yellow-700' : 'text-gray-700'}>
                        💰 Wallet
                      </span>
                    </button>
                    {['Wave', 'OM', 'Yass'].map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setParcelForm({...parcelForm, payment: method.toLowerCase()})}
                        className={`p-3 rounded-xl border-2 transition-all ${
                          parcelForm.payment === method.toLowerCase()
                            ? 'border-[#facc15] bg-yellow-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <span className={parcelForm.payment === method.toLowerCase() ? 'text-yellow-700' : 'text-gray-700'}>
                          {method}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-[#facc15] text-[#1f2937] hover:bg-[#fcd34d] h-14 rounded-xl shadow-md mt-8"
                >
                  Envoyer le colis
                </Button>
              </form>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Bottom Navigation */}
      <BottomNav userType="client" />
    </div>
  );
}