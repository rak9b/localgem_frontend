import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Clock, Heart, Users } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Tour } from '../../types';
import { useCurrency } from '../../context/CurrencyContext';
import { motion } from 'framer-motion';
import { useWishlist } from '../../context/WishlistContext';
import { cn } from '../../lib/utils';

interface TourCardProps {
  tour: Tour;
}

export const TourCard: React.FC<TourCardProps> = ({ tour }) => {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { formatPrice } = useCurrency();
  const isWishlisted = isInWishlist(tour.id);

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) {
      removeFromWishlist(tour.id);
    } else {
      addToWishlist(tour.id);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="group relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-rose-500/10 transition-all duration-300 border border-gray-100 dark:border-slate-800 flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
        <img 
          src={tour.images[0]} 
          alt={tour.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Top Actions */}
        <div className="absolute top-4 right-4 z-20 flex gap-2">
          <button 
            onClick={toggleWishlist}
            className={cn(
              "p-2 backdrop-blur-md rounded-full transition-all duration-300 transform active:scale-90",
              isWishlisted 
                ? "bg-rose-500 text-white" 
                : "bg-white/20 text-white hover:bg-white/40"
            )}
          >
            <Heart className={cn("w-4 h-4", isWishlisted && "fill-current")} />
          </button>
        </div>
        
        <div className="absolute top-4 left-4 z-20">
          <Badge className="shadow-lg backdrop-blur-md bg-white/90 dark:bg-slate-900/90 text-rose-600 dark:text-rose-400">
            {tour.category}
          </Badge>
        </div>

        {/* Price Tag */}
        <div className="absolute bottom-4 right-4 z-20">
          <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-full text-sm font-bold text-gray-900 dark:text-white shadow-lg">
            {formatPrice(tour.price)} <span className="text-xs font-normal text-gray-500">/ person</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-3 text-xs font-medium text-gray-500 dark:text-gray-400">
          <div className="flex items-center">
            <MapPin className="w-3.5 h-3.5 mr-1.5 text-rose-500" />
            {tour.city}, {tour.country}
          </div>
          <div className="flex items-center text-yellow-500">
            <Star className="w-3.5 h-3.5 mr-1 fill-current" />
            <span className="text-gray-700 dark:text-gray-300 font-semibold">{tour.rating}</span>
            <span className="text-gray-400 ml-1">({tour.reviewCount})</span>
          </div>
        </div>

        <Link to={`/tours/${tour.id}`} className="block mb-3 group/title">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover/title:text-rose-600 dark:group-hover/title:text-rose-400 transition-colors line-clamp-1">
            {tour.title}
          </h3>
        </Link>
        
        <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6">
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1.5" />
            {tour.duration}
          </div>
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-1.5" />
            Max {tour.maxGroupSize}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-slate-800 mt-auto">
          <div className="flex items-center space-x-3">
             <img src={tour.guideAvatar} alt={tour.guideName} className="w-8 h-8 rounded-full border border-gray-200 dark:border-slate-700 object-cover" />
             <div className="flex flex-col">
               <span className="text-xs text-gray-500 dark:text-gray-400">Guide</span>
               <span className="text-xs font-semibold text-gray-900 dark:text-gray-200">{tour.guideName}</span>
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
