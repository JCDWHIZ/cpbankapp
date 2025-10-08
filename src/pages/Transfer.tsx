import { useState } from 'react';
import { useTransferMoney } from '@/hooks/useTransfer';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Toast } from '@/components/ui/Toast';
import { ArrowRight, CheckCircle } from 'lucide-react';

export const Transfer = () => {
  const { mutate: transfer, isPending } = useTransferMoney();
  const [formData, setFormData] = useState({
    amount: '',
    recipientAccountNumber: '',
    recipientAccountName: '',
  });
  const [result, setResult] = useState<{ message: string; duration?: string } | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    transfer(
      {
        amount: Number(formData.amount),
        recipientAccountNumber: Number(formData.recipientAccountNumber),
        recipientAccountName: formData.recipientAccountName,
      },
      {
        onSuccess: (data) => {
          const durationMatch = data.message.match(/(\d+)s/);
          setResult({
            message: 'Transfer successful!',
            duration: durationMatch ? durationMatch[1] : undefined,
          });
          setToast({ message: data.message, type: 'success' });
          setFormData({ amount: '', recipientAccountNumber: '', recipientAccountName: '' });
        },
        onError: (error: any) => {
          setToast({ message: error.response?.data?.message || 'Transfer failed', type: 'error' });
        },
      }
    );
  };

  if (result) {
    return (
      <div className="p-4 min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center max-w-sm">
          <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{result.message}</h2>
          {result.duration && (
            <p className="text-gray-600 mb-6">Completed in {result.duration} seconds</p>
          )}
          <Button onClick={() => setResult(null)} className="w-full">
            Make Another Transfer
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="pt-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Send Money</h1>
        <p className="text-gray-600">Transfer funds instantly</p>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Recipient Account Number"
            name="recipientAccountNumber"
            type="number"
            value={formData.recipientAccountNumber}
            onChange={handleChange}
            placeholder="Enter account number"
            required
          />
          
          <Input
            label="Recipient Name"
            name="recipientAccountName"
            value={formData.recipientAccountName}
            onChange={handleChange}
            placeholder="Enter recipient name"
            required
          />
          
          <Input
            label="Amount"
            name="amount"
            type="number"
            value={formData.amount}
            onChange={handleChange}
            placeholder="0.00"
            required
          />

          <Button type="submit" className="w-full" isLoading={isPending}>
            <span className="flex items-center justify-center gap-2">
              Send Money <ArrowRight className="w-5 h-5" />
            </span>
          </Button>
        </form>
      </Card>
    </div>
  );
};
