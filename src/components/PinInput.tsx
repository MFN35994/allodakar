import { useState, useRef, useEffect, useCallback } from 'react';
import { cn } from './ui/utils';

interface PinInputProps {
  length?: number;
  onComplete: (pin: string) => void;
  error?: boolean;
  disabled?: boolean;
}

export function PinInput({ length = 4, onComplete, error = false, disabled = false }: PinInputProps) {
  const [pin, setPin] = useState<string[]>(Array(length).fill(''));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const hasCompletedRef = useRef(false);

  useEffect(() => {
    if (pin.every(digit => digit !== '') && !hasCompletedRef.current) {
      hasCompletedRef.current = true;
      onComplete(pin.join(''));
    } else if (pin.some(digit => digit === '')) {
      hasCompletedRef.current = false;
    }
  }, [pin, onComplete]);

  const handleChange = (index: number, value: string) => {
    if (disabled) return;
    
    // Only allow digits
    if (value && !/^\d$/.test(value)) return;

    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);

    // Auto-focus next input
    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;

    if (e.key === 'Backspace' && !pin[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    if (disabled) return;

    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, length);
    
    if (!/^\d+$/.test(pastedData)) return;

    const newPin = Array(length).fill('');
    pastedData.split('').forEach((digit, index) => {
      if (index < length) {
        newPin[index] = digit;
      }
    });
    
    setPin(newPin);
    
    const lastFilledIndex = Math.min(pastedData.length - 1, length - 1);
    inputRefs.current[lastFilledIndex]?.focus();
  };

  return (
    <div className="flex gap-3 justify-center">
      {pin.map((digit, index) => (
        <input
          key={index}
          ref={el => inputRefs.current[index] = el}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={e => handleChange(index, e.target.value)}
          onKeyDown={e => handleKeyDown(index, e)}
          onPaste={handlePaste}
          disabled={disabled}
          className={cn(
            "w-14 h-14 text-center text-2xl rounded-xl border-2 transition-all",
            "focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400",
            error 
              ? "border-red-500 bg-red-50" 
              : digit 
                ? "border-yellow-400 bg-yellow-50" 
                : "border-gray-300 bg-white",
            disabled && "opacity-50 cursor-not-allowed"
          )}
          autoFocus={index === 0}
        />
      ))}
    </div>
  );
}