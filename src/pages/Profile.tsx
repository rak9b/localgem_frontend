import React from 'react';
import { useAuth } from '../context/AuthContext';
import { MapPin, Calendar, Mail, Edit2, Award } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { TourCard } from '../components/tours/TourCard';
import { MOCK_TOURS } from '../data/mockData';
import { motion } from 'framer-motion';

export const Profile: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  // Mock data for profile
  const joinedTours = MOCK_TOURS.slice(0, 2);
  const listedTours = user.role === 'GUIDE' ? MOCK_TOURS.slice(2, 4) : [];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pt-24 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-800 overflow-hidden mb-8"
        >
          <div className="h-48 bg-gradient-to-r from-indigo-500 to-violet-600 relative">
            <Button variant="ghost" size="sm" className="absolute top-4 right-4 text-white hover:bg-white/20">
              <Edit2 className="w-4 h-4 mr-2" /> Edit Cover
            </Button>
          </div>
          <div className="px-8 pb-8">
            <div className="relative flex justify-between items-end -mt-16 mb-6">
              <div className="relative">
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="w-32 h-32 rounded-full border-4 border-white dark:border-slate-900 object-cover shadow-lg"
                />
                <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 border-4 border-white dark:border-slate-900 rounded-full"></div>
              </div>
              <Button variant="outline" className="mb-2">Edit Profile</Button>
            </div>
            
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  {user.name}
                  {user.role === 'GUIDE' && <Badge variant="success" className="text-xs">Guide</Badge>}
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2 max-w-xl">{user.bio}</p>
                
                <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" /> {user.location || 'San Francisco, CA'}
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 mr-1" /> {user.email}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" /> Joined {user.joinedDate || 'Sept 2023'}
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                 <div className="text-center p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl min-w-[100px]">
                   <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">12</div>
                   <div className="text-xs text-gray-500">Tours Booked</div>
                 </div>
                 <div className="text-center p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl min-w-[100px]">
                   <div className="text-2xl font-bold text-teal-600 dark:text-teal-400">4.9</div>
                   <div className="text-xs text-gray-500">Rating</div>
                 </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs / Content */}
        <div className="space-y-8">
          {user.role === 'GUIDE' && (
            <section>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-indigo-500" /> My Listings
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {listedTours.map(tour => (
                  <TourCard key={tour.id} tour={tour} />
                ))}
                {listedTours.length === 0 && <p className="text-gray-500">No tours listed yet.</p>}
              </div>
            </section>
          )}

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-teal-500" /> Upcoming Trips
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {joinedTours.map(tour => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
