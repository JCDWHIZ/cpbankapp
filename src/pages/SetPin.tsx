import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useSetPin } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Toast } from '@/components/ui/Toast';
import { Key } from 'lucide-react';

export const SetPin = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const { mutate: setPin, isPending } = useSetPin();
  const [pin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (pin !== confirmPin) {
      setToast({ message: 'PINs do not match', type: 'error' });
      return;
    }

    setPin(
      { token, pin },
      {
        onSuccess: (data) => {
          setToast({ message: data.message, type: 'success' });
          setTimeout(() => navigate('/login'), 2000);
        },
        onError: (error: any) => {
          setToast({ message: error.response?.data?.message || 'Failed to set PIN', type: 'error' });
        },
      }
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-accent flex items-center justify-center p-4">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-4">
            <Key className="w-8 h-8 text-accent" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Set New PIN</h1>
          <p className="text-white/80">Create a secure 4-digit PIN</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="New PIN"
              type="password"
              value={pin}
              onChange={(e) => setNewPin(e.target.value)}
              placeholder="Enter 4-digit PIN"
              maxLength={4}
              required
            />
            
            <Input
              label="Confirm PIN"
              type="password"
              value={confirmPin}
              onChange={(e) => setConfirmPin(e.target.value)}
              placeholder="Confirm your PIN"
              maxLength={4}
              required
            />

            <Button type="submit" className="w-full" isLoading={isPending}>
              Set PIN
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};
