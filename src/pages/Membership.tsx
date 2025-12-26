import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Shield, Zap, Crown } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useCurrency } from '../context/CurrencyContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const Membership: React.FC = () => {
  const { formatPrice } = useCurrency();
  const { addToast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSubscribe = (planName: string) => {
    if (!user) {
      navigate('/login');
      return;
    }
    addToast(`Subscribed to ${planName}! Welcome to the club.`, 'success');
  };

  const plans = [
    {
      name: "Explorer",
      price: 0,
      description: "Perfect for casual travelers.",
      features: [
        "Access to all public tours",
        "Basic support",
        "Pay per booking",
        "Standard cancellation policy"
      ],
      color: "gray",
      popular: false,
      icon: Star
    },
    {
      name: "Traveler Pro",
      price: 9.99,
      description: "For frequent adventurers.",
      features: [
        "5% off every booking",
        "Priority support",
        "Free cancellation up to 12h",
        "Exclusive 'Pro' badge",
        "Early access to new tours"
      ],
      color: "rose",
      popular: true,
      icon: Zap
    },
    {
      name: "Elite Global",
      price: 24.99,
      description: "The ultimate VIP experience.",
      features: [
        "15% off every booking",
        "Dedicated travel concierge",
        "Free cancellation anytime",
        "Exclusive 'Elite' badge",
        "Access to VIP-only events",
        "Free travel insurance included"
      ],
      color: "amber",
      popular: false,
      icon: Crown
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">Upgrade Your Journey</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Unlock exclusive discounts, priority support, and VIP perks with a LocalGems membership.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`relative bg-white dark:bg-slate-900 rounded-3xl p-8 border-2 flex flex-col ${
                plan.popular 
                  ? 'border-rose-500 shadow-2xl shadow-rose-500/10 scale-105 z-10' 
                  : 'border-gray-100 dark:border-slate-800 shadow-lg'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-rose-600 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                  Most Popular
                </div>
              )}

              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                plan.color === 'amber' ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' :
                plan.color === 'rose' ? 'bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400' :
                'bg-gray-100 text-gray-600 dark:bg-slate-800 dark:text-gray-400'
              }`}>
                <plan.icon className="w-7 h-7" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">{plan.description}</p>
              
              <div className="mb-8">
                <span className="text-4xl font-bold text-gray-900 dark:text-white">
                  {plan.price === 0 ? 'Free' : formatPrice(plan.price)}
                </span>
                {plan.price > 0 && <span className="text-gray-500 dark:text-gray-400">/month</span>}
              </div>

              <div className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
                    <Check className={`w-5 h-5 shrink-0 ${
                      plan.popular ? 'text-rose-500' : 'text-green-500'
                    }`} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                onClick={() => handleSubscribe(plan.name)}
                variant={plan.popular ? 'primary' : 'outline'}
                className={`w-full h-12 rounded-xl font-bold ${
                  plan.popular ? 'bg-rose-600 hover:bg-rose-700 shadow-lg shadow-rose-500/20' : ''
                }`}
              >
                {plan.price === 0 ? 'Current Plan' : 'Subscribe Now'}
              </Button>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
            Trusted by over 50,000 travelers worldwide. Secure payment via Stripe.
          </p>
          <div className="flex justify-center gap-6 opacity-50 grayscale">
             {/* Mock Logos */}
             <div className="font-bold text-xl text-gray-400">VISA</div>
             <div className="font-bold text-xl text-gray-400">Mastercard</div>
             <div className="font-bold text-xl text-gray-400">PayPal</div>
          </div>
        </div>

      </div>
    </div>
  );
};
