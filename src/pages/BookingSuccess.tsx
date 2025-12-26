import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Calendar, MapPin, ArrowRight, Download } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const BookingSuccess: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-slate-800 overflow-hidden"
      >
        <div className="bg-green-500 p-8 text-center">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.2 }}
            className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
          >
            <CheckCircle className="w-10 h-10 text-green-500" />
          </motion.div>
          <h1 className="text-2xl font-bold text-white mb-1">Booking Confirmed!</h1>
          <p className="text-green-100">Your adventure awaits.</p>
        </div>

        <div className="p-8">
          <div className="space-y-6 mb-8">
            <div className="flex items-start gap-4 pb-6 border-b border-gray-100 dark:border-slate-800">
              <img 
                src="https://images.unsplash.com/photo-1514525253440-b393452e8d26?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" 
                alt="Tour" 
                className="w-16 h-16 rounded-xl object-cover"
              />
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">Hidden Jazz Bars of Rome</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Hosted by Elena Rossi</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center text-gray-600 dark:text-gray-300">
                <Calendar className="w-5 h-5 mr-3 text-rose-500" />
                <span>Oct 24, 2025 • 8:00 PM</span>
              </div>
              <div className="flex items-center text-gray-600 dark:text-gray-300">
                <MapPin className="w-5 h-5 mr-3 text-rose-500" />
                <span>Piazza Trilussa, Rome</span>
              </div>
              <div className="flex items-center text-gray-600 dark:text-gray-300">
                <Download className="w-5 h-5 mr-3 text-rose-500" />
                <span className="underline cursor-pointer hover:text-rose-600">Download Ticket (PDF)</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Link to="/dashboard">
              <Button className="w-full bg-rose-600 hover:bg-rose-700 h-12">
                Go to My Trips
              </Button>
            </Link>
            <Link to="/explore">
              <Button variant="outline" className="w-full h-12">
                Explore More Tours <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
