import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Clock, Share2, Heart, Shield, ArrowLeft, Users, CheckCircle, Globe, Star } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Tour } from '../types';
import { formatCurrency } from '../lib/utils';
import { motion } from 'framer-motion';
import { useToast } from '../context/ToastContext';
import { useWishlist } from '../context/WishlistContext';
import { cn } from '../lib/utils';
import api from '../lib/api';
import { PaymentModal } from '../components/booking/PaymentModal';

export const TourDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [tour, setTour] = useState<Tour | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState('');
  const [guests, setGuests] = useState(1);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const { addToast } = useToast();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();

  useEffect(() => {
    const fetchTour = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/tours/${id}`);
        const tourData = response.data.data;
        if (tourData) {
          const transformedTour = {
            ...tourData,
            guideName: tourData.guide?.name || 'Local Guide',
            guideAvatar: tourData.guide?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
          };
          setTour(transformedTour);
        }
      } catch (error) {
        console.error('Failed to fetch tour:', error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchTour();
  }, [id]);

  const handleBookingClick = () => {
    if (!selectedDate) {
      addToast('Please select a date first', 'error');
      return;
    }
    setIsPaymentOpen(true);
  };

  const isWishlisted = tour ? isInWishlist(tour.id) : false;

  const toggleWishlist = () => {
    if (!tour) return;
    if (isWishlisted) {
      removeFromWishlist(tour.id);
    } else {
      addToWishlist(tour.id);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-950">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-rose-600"></div>
      </div>
    );
  }

  if (!tour) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-slate-950">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Tour not found</h2>
        <Link to="/explore">
          <Button>Back to Explore</Button>
        </Link>
      </div>
    );
  }

  const totalAmount = tour.price * guests * 1.1; // Including fees

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pb-20">
      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        tourTitle={tour.title}
        totalAmount={totalAmount}
        guests={guests}
        date={selectedDate}
      />

      {/* Hero Image */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-10 opacity-80"></div>
        <img
          src={tour.images[0]}
          alt={tour.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-24 left-4 sm:left-8 z-20">
          <Link to="/explore">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 backdrop-blur-md">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </Button>
          </Link>
        </div>
        <div className="absolute bottom-0 left-0 w-full p-4 sm:p-8 z-20 max-w-7xl mx-auto">
          <Badge className="mb-4 bg-rose-600 text-white border-none">{tour.category}</Badge>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight"
          >
            {tour.title}
          </motion.h1>
          <div className="flex flex-wrap items-center gap-6 text-gray-200 text-sm md:text-base">
            <div className="flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-rose-400" />
              {tour.city}, {tour.country}
            </div>
            <div className="flex items-center">
              <Clock className="w-5 h-5 mr-2 text-rose-400" />
              {tour.duration}
            </div>
            <div className="flex items-center">
              <Globe className="w-5 h-5 mr-2 text-rose-400" />
              {tour.languages.join(', ')}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-slate-800"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">About this experience</h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line text-lg">
                {tour.description}
              </p>

              <div className="mt-8 pt-8 border-t border-gray-100 dark:border-slate-800">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Itinerary</h3>
                <div className="bg-gray-50 dark:bg-slate-800/50 p-4 rounded-xl text-gray-700 dark:text-gray-300">
                  {tour.itinerary}
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-100 dark:border-slate-800">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">What's included</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {['Local Expert Guide', 'Insider Tips', 'Small Group', 'Flexible Cancellation'].map((item, i) => (
                    <li key={i} className="flex items-center text-gray-600 dark:text-gray-400">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Location / Map Placeholder */}
              <div className="mt-8 pt-8 border-t border-gray-100 dark:border-slate-800">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Location</h3>
                <div className="relative h-64 w-full rounded-2xl overflow-hidden bg-gray-100 dark:bg-slate-800 group">
                  <img
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                    alt="Map Location"
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Button variant="secondary" className="shadow-lg">
                      <MapPin className="w-4 h-4 mr-2" /> View on Map
                    </Button>
                  </div>
                </div>
                <p className="mt-2 text-sm text-gray-500 flex items-center">
                  <MapPin className="w-4 h-4 mr-1" /> Meeting Point: {tour.meetingPoint}
                </p>
              </div>
            </motion.div>

            {/* Host Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-slate-800 flex flex-col sm:flex-row gap-6 items-start"
            >
              <img
                src={tour.guideAvatar}
                alt={tour.guideName}
                className="w-20 h-20 rounded-full object-cover border-4 border-gray-50 dark:border-slate-800"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Hosted by {tour.guideName}</h3>
                  <Badge variant="outline" className="gap-1">
                    <Shield className="w-3 h-3" /> Verified Guide
                  </Badge>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  "I love sharing my city's hidden gems with travelers from around the world."
                </p>
                <Button variant="outline" size="sm">Contact Guide</Button>
              </div>
            </motion.div>

            {/* Reviews Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-slate-800"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                  <Star className="w-5 h-5 text-yellow-500 mr-2 fill-current" />
                  {tour.rating} ({tour.reviewCount} reviews)
                </h3>
              </div>

              <div className="space-y-6 mb-8">
                {[1, 2].map((_, i) => (
                  <div key={i} className="pb-6 border-b border-gray-50 dark:border-slate-800 last:border-0">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-gray-200 dark:bg-slate-800 rounded-full"></div>
                      <div>
                        <p className="font-bold text-sm text-gray-900 dark:text-white">Traveler Name</p>
                        <p className="text-xs text-gray-500">October 2023</p>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      Absolutely amazing experience! The guide was so knowledgeable and friendly. Highly recommended.
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 dark:text-white mb-4">Write a Review</h4>
                <div className="space-y-4">
                  <Textarea placeholder="Share your experience..." className="bg-white dark:bg-slate-900" />
                  <Button size="sm" onClick={() => addToast('Review submitted for moderation', 'info')}>
                    Submit Review
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Booking Widget */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="sticky top-24 bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl shadow-rose-500/10 border border-gray-100 dark:border-slate-800"
            >
              <div className="flex justify-between items-center mb-6">
                <div>
                  <span className="text-3xl font-bold text-gray-900 dark:text-white">
                    {formatCurrency(tour.price)}
                  </span>
                  <span className="text-gray-500 text-sm ml-1">/ person</span>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-gray-500">
                    <Share2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={toggleWishlist}
                    className={cn(
                      "p-2 rounded-full transition-colors",
                      isWishlisted ? "text-rose-500 bg-rose-50 dark:bg-rose-900/20" : "text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800"
                    )}
                  >
                    <Heart className={cn("w-5 h-5", isWishlisted && "fill-current")} />
                  </button>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Select Date</label>
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Guests</label>
                  <div className="flex items-center border border-gray-200 dark:border-slate-800 rounded-xl px-4 py-2">
                    <Users className="w-4 h-4 text-gray-400 mr-3" />
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full bg-transparent focus:outline-none dark:text-white"
                    >
                      {[1, 2, 3, 4, 5, 6].map(num => (
                        <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-slate-800 rounded-xl p-4 space-y-2 mt-4">
                  <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                    <span>{formatCurrency(tour.price)} x {guests} guests</span>
                    <span>{formatCurrency(tour.price * guests)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                    <span>Service fee</span>
                    <span>{formatCurrency(tour.price * guests * 0.1)}</span>
                  </div>
                  <div className="border-t border-gray-200 dark:border-slate-700 pt-2 flex justify-between font-bold text-gray-900 dark:text-white">
                    <span>Total</span>
                    <span>{formatCurrency(totalAmount)}</span>
                  </div>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full text-lg h-14 shadow-lg shadow-rose-600/20 bg-rose-600 hover:bg-rose-700"
                onClick={handleBookingClick}
              >
                Request to Book
              </Button>

              <p className="text-xs text-center text-gray-400 mt-4">
                You won't be charged yet. Free cancellation up to 24h before.
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
};
