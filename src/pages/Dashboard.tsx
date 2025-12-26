import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { Calendar, Users, DollarSign, Clock, Settings, Bell, MapPin, Briefcase, ChevronRight, Heart, TrendingUp, ShieldAlert, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { TourCard } from '../components/tours/TourCard';
import { MOCK_TOURS, MOCK_USERS } from '../data/mockData';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { wishlist } = useWishlist();
  const [activeTab, setActiveTab] = useState<'overview' | 'saved'>('overview');

  if (!user) return null;

  const isGuide = user.role === 'GUIDE';
  const isAdmin = user.role === 'ADMIN';
  
  // Get full tour objects for wishlist
  const savedTours = MOCK_TOURS.filter(tour => wishlist.includes(tour.id));

  // --- ADMIN DASHBOARD ---
  if (isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-950 py-8 pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Console</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Platform overview and management.</p>
          </div>

          {/* Admin Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {[
              { title: "Total Users", value: "2,543", icon: Users, color: "blue" },
              { title: "Active Tours", value: "142", icon: MapPin, color: "teal" },
              { title: "Total Revenue", value: "$45,230", icon: DollarSign, color: "green" },
              { title: "Pending Approvals", value: "12", icon: ShieldAlert, color: "orange" },
            ].map((stat, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{stat.title}</p>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</h3>
                  </div>
                  <div className={`p-2 bg-${stat.color}-50 dark:bg-${stat.color}-900/20 text-${stat.color}-600 rounded-lg`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="w-3 h-3 mr-1" /> +12% this month
                </div>
              </div>
            ))}
          </div>

          {/* Recent Users Table */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 overflow-hidden mb-8">
            <div className="px-6 py-5 border-b border-gray-100 dark:border-slate-800">
              <h3 className="font-bold text-gray-900 dark:text-white">Recent Registrations</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 dark:bg-slate-800/50 text-gray-500 dark:text-gray-400">
                  <tr>
                    <th className="px-6 py-3">User</th>
                    <th className="px-6 py-3">Role</th>
                    <th className="px-6 py-3">Location</th>
                    <th className="px-6 py-3">Joined</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                  {MOCK_USERS.map((u) => (
                    <tr key={u.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/30">
                      <td className="px-6 py-4 font-medium text-gray-900 dark:text-white flex items-center gap-3">
                        <img src={u.avatar} className="w-8 h-8 rounded-full" alt="" />
                        {u.name}
                      </td>
                      <td className="px-6 py-4"><Badge variant="outline">{u.role}</Badge></td>
                      <td className="px-6 py-4 text-gray-500">{u.location || 'N/A'}</td>
                      <td className="px-6 py-4 text-gray-500">{u.joinedDate}</td>
                      <td className="px-6 py-4"><Badge variant="success">Active</Badge></td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-rose-600 hover:text-rose-700 font-medium text-xs">Manage</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- GUIDE / TOURIST DASHBOARD ---
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 py-8 pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {isGuide ? 'Guide Dashboard' : 'My Trips'}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Welcome back, {user.name}!</p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <Link to="/settings">
              <Button variant="outline" size="sm" className="gap-2 dark:border-slate-700 dark:text-gray-300">
                <Settings className="w-4 h-4" /> Settings
              </Button>
            </Link>
            {isGuide && (
              <Link to="/create-tour">
                <Button size="sm" className="gap-2 shadow-lg shadow-rose-500/20 bg-rose-600 hover:bg-rose-700">
                  <Briefcase className="w-4 h-4" /> Create New Tour
                </Button>
              </Link>
            )}
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-gray-200 dark:bg-slate-800 p-1 rounded-xl w-fit mb-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'overview' 
                ? 'bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow-sm' 
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === 'saved' 
                ? 'bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow-sm' 
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900'
            }`}
          >
            Saved Tours <Badge className="ml-1 px-1.5 py-0.5 text-[10px]">{wishlist.length}</Badge>
          </button>
        </div>

        {activeTab === 'overview' ? (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[
                { 
                  title: isGuide ? "Upcoming Bookings" : "Upcoming Trips", 
                  value: "3", 
                  change: "+1 this week", 
                  icon: Calendar, 
                  color: "rose" 
                },
                { 
                  title: isGuide ? 'Total Guests' : 'Places Visited', 
                  value: isGuide ? '128' : '5', 
                  change: isGuide ? "+12% from last month" : "New record!", 
                  icon: isGuide ? Users : MapPin, 
                  color: "teal" 
                },
                { 
                  title: isGuide ? 'Total Earnings' : 'Travel Budget', 
                  value: isGuide ? "$1,450.00" : "$850.00", 
                  change: "Last 30 days", 
                  icon: DollarSign, 
                  color: "orange" 
                }
              ].map((stat, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">{stat.title}</h3>
                    <div className={`p-2 bg-${stat.color}-50 dark:bg-${stat.color}-900/20 text-${stat.color}-600 dark:text-${stat.color}-400 rounded-xl`}>
                      <stat.icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-1 flex items-center">
                    {stat.change}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Content Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main List */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 overflow-hidden"
              >
                <div className="px-6 py-5 border-b border-gray-50 dark:border-slate-800 flex justify-between items-center">
                  <h2 className="font-bold text-gray-900 dark:text-white">
                    {isGuide ? 'Recent Booking Requests' : 'Your Itinerary'}
                  </h2>
                  <a href="#" className="text-sm text-rose-600 dark:text-rose-400 hover:text-rose-700 font-medium flex items-center">
                    View all <ChevronRight className="w-4 h-4 ml-1" />
                  </a>
                </div>
                <div className="divide-y divide-gray-50 dark:divide-slate-800">
                  {[
                    { title: "Tokyo Street Food Safari", date: "Oct 24 • 6:00 PM", loc: "Shinjuku, Tokyo", img: "https://images.unsplash.com/photo-1580442151529-343f2f6e0e27?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" },
                    { title: "Hidden Jazz Bars of Rome", date: "Nov 02 • 8:00 PM", loc: "Rome, Italy", img: "https://images.unsplash.com/photo-1514525253440-b393452e8d26?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" },
                    { title: "Kyoto Zen Garden Meditation", date: "Nov 15 • 9:00 AM", loc: "Kyoto, Japan", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" }
                  ].map((item, i) => (
                    <div key={i} className="p-6 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-16 h-16 bg-gray-200 dark:bg-slate-800 rounded-xl overflow-hidden">
                          <img src={item.img} alt="Tour" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-bold text-gray-900 dark:text-white text-lg group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">{item.title}</h4>
                              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 flex items-center">
                                <Clock className="w-3 h-3 mr-1" /> {item.date}
                              </p>
                            </div>
                            <Badge variant="success">Confirmed</Badge>
                          </div>
                          <div className="mt-3 flex items-center text-sm text-gray-500 dark:text-gray-400">
                            <MapPin className="w-4 h-4 mr-1 text-rose-500" /> {item.loc}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Sidebar */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="space-y-6"
              >
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 p-6">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Bell className="w-4 h-4 mr-2" /> Notifications
                  </h3>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-rose-500 rounded-full mt-2 shrink-0"></div>
                      <div>
                        <p className="text-sm text-gray-800 dark:text-gray-200">Your booking for <span className="font-medium text-rose-600 dark:text-rose-400">Tokyo Safari</span> was confirmed!</p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-gray-300 dark:bg-slate-600 rounded-full mt-2 shrink-0"></div>
                      <div>
                        <p className="text-sm text-gray-800 dark:text-gray-200">New review received from <span className="font-medium text-rose-600 dark:text-rose-400">Sarah</span>.</p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">1 day ago</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-rose-600 to-orange-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                  <h3 className="font-bold text-lg mb-2 relative z-10">Travel Tip</h3>
                  <p className="text-rose-100 text-sm mb-4 relative z-10 leading-relaxed">
                    {isGuide 
                      ? "Add more photos to your listing to increase booking rates by 40%. High quality images matter!" 
                      : "Message your guide before the trip to customize your itinerary and get local packing tips."}
                  </p>
                  <Link to={isGuide ? "/create-tour" : "/explore"}>
                    <Button size="sm" variant="secondary" className="w-full bg-white text-rose-600 hover:bg-rose-50 border-none relative z-10">
                      {isGuide ? "Edit Listings" : "Browse Tours"}
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {savedTours.length > 0 ? (
              savedTours.map(tour => (
                <TourCard key={tour.id} tour={tour} />
              ))
            ) : (
              <div className="col-span-full text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-gray-200 dark:border-slate-800">
                <div className="mx-auto w-16 h-16 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                  <Heart className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">No saved tours yet</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-1">Heart items while exploring to save them here.</p>
                <Link to="/explore">
                  <Button variant="secondary" className="mt-4">Start Exploring</Button>
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};
