import { useNavigate } from 'react-router';
import { Card } from '../ui/card';
import { ChevronLeft, Mail, Phone, MapPin } from 'lucide-react';

export default function InfoScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)} 
            className="p-2 hover:bg-gray-100 rounded-xl"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl text-gray-900">À Propos</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Logo Section */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 bg-yellow-400 rounded-3xl flex items-center justify-center shadow-xl mb-4">
            <span className="text-5xl text-gray-900">AD</span>
          </div>
          <h2 className="text-3xl text-gray-900">Allô Dakar</h2>
          <p className="text-gray-600 text-center mt-2">
            Votre partenaire de voyage interurbain
          </p>
          <p className="text-sm text-gray-500 mt-1">Version 1.0.0</p>
        </div>

        {/* About Card */}
        <Card className="p-6 rounded-2xl shadow-sm mb-6">
          <h3 className="text-lg text-gray-900 mb-3">À propos d'Allô Dakar</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            Allô Dakar est une plateforme innovante qui révolutionne le transport interurbain au Sénégal. 
            Nous connectons les passagers avec des chauffeurs vérifiés pour des trajets sûrs et confortables 
            entre les différentes villes du pays.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Notre service Yobanté permet également l'envoi rapide et sécurisé de colis à travers tout le Sénégal.
          </p>
        </Card>

        {/* Features Card */}
        <Card className="p-6 rounded-2xl shadow-sm mb-6">
          <h3 className="text-lg text-gray-900 mb-4">Nos Services</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
              <div>
                <p className="text-gray-900">Transport de passagers</p>
                <p className="text-sm text-gray-600">Voyagez en toute sécurité entre les villes</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
              <div>
                <p className="text-gray-900">Livraison de colis (Yobanté)</p>
                <p className="text-sm text-gray-600">Envoyez vos colis rapidement et en toute sécurité</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
              <div>
                <p className="text-gray-900">Chauffeurs vérifiés</p>
                <p className="text-sm text-gray-600">Tous nos chauffeurs sont vérifiés et notés</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
              <div>
                <p className="text-gray-900">Paiement mobile</p>
                <p className="text-sm text-gray-600">Wave, Orange Money, Yass disponibles</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Contact Card */}
        <Card className="p-6 rounded-2xl shadow-sm">
          <h3 className="text-lg text-gray-900 mb-4">Contactez-nous</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                <Phone className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Téléphone</p>
                <p className="text-gray-900">+221 33 123 45 67</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                <Mail className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="text-gray-900">contact@allodakar.sn</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                <MapPin className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Adresse</p>
                <p className="text-gray-900">Dakar, Sénégal</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 pb-8">
          <p className="text-sm text-gray-500">
            © 2025 Allô Dakar. Tous droits réservés.
          </p>
        </div>
      </div>
    </div>
  );
}