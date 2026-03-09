import { Label } from '../ui/label';
import { PAYMENT_METHODS } from '../../lib/constants';
import type { PaymentMethod } from '../../lib/types';

interface PaymentSelectorProps {
  selected: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
}

export default function PaymentSelector({ selected, onChange }: PaymentSelectorProps) {
  return (
    <div className="space-y-3">
      <Label>Mode de paiement</Label>
      <div className="grid grid-cols-3 gap-3">
        {PAYMENT_METHODS.map((method) => (
          <button
            key={method.id}
            type="button"
            onClick={() => onChange(method.id as PaymentMethod)}
            className={`p-3 rounded-xl border-2 transition-all ${
              selected === method.id
                ? 'border-[#facc15] bg-yellow-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <span className={selected === method.id ? 'text-yellow-700' : 'text-gray-700'}>
              {method.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
