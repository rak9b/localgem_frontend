import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, Lock, Calendar, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Label } from '../ui/Label';
import { formatCurrency } from '../../lib/utils';
import { useNavigate } from 'react-router-dom';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  tourTitle: string;
  totalAmount: number;
  guests: number;
  date: string;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  tourTitle,
  totalAmount,
  guests,
  date
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsLoading(false);
      onClose();
      navigate('/booking-success');
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-gray-100 dark:border-slate-800"
        >
          {/* Header */}
          <div className="bg-gray-50 dark:bg-slate-800/50 p-6 border-b border-gray-100 dark:border-slate-800 flex justify-between items-start">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Confirm & Pay</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {tourTitle}
              </p>
            </div>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6">
            <div className="flex justify-between items-center mb-6 bg-rose-50 dark:bg-rose-900/10 p-4 rounded-xl border border-rose-100 dark:border-rose-900/20">
              <div className="flex items-center gap-3">
                <div className="bg-white dark:bg-slate-900 p-2 rounded-lg">
                   <Calendar className="w-5 h-5 text-rose-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-bold">Total</p>
                  <p className="font-bold text-rose-600 dark:text-rose-400 text-lg">{formatCurrency(totalAmount)}</p>
                </div>
              </div>
              <div className="text-right text-sm text-gray-600 dark:text-gray-300">
                <p>{date}</p>
                <p>{guests} Guest{guests > 1 ? 's' : ''}</p>
              </div>
            </div>

            <form onSubmit={handlePayment} className="space-y-4">
              <div>
                <Label htmlFor="cardName">Cardholder Name</Label>
                <Input id="cardName" placeholder="John Doe" required />
              </div>
              
              <div>
                <Label htmlFor="cardNumber">Card Number</Label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input id="cardNumber" placeholder="0000 0000 0000 0000" className="pl-10" required />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input id="expiry" placeholder="MM/YY" required />
                </div>
                <div>
                  <Label htmlFor="cvc">CVC</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input id="cvc" placeholder="123" className="pl-10" required />
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Button 
                  type="submit" 
                  className="w-full h-12 bg-rose-600 hover:bg-rose-700 shadow-lg shadow-rose-500/20"
                  isLoading={isLoading}
                >
                  Pay {formatCurrency(totalAmount)}
                </Button>
              </div>
            </form>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
              <ShieldCheck className="w-3 h-3" />
              <span>Payments are secure and encrypted</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
