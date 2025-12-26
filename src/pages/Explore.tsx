import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, SlidersHorizontal, MapPin, List } from 'lucide-react';
import { TourCard } from '../components/tours/TourCard';
import { ToursMap } from '../components/tours/ToursMap';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { CATEGORIES } from '../data/mockData';
import { cn } from '../lib/utils';
import api from '../lib/api';
import { Tour } from '../types';

export const Explore: React.FC = () => {
  const [tours, setTours] = useState<Tour[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const response = await api.get('/tours');
        const transformedTours = response.data.data.map((tour: any) => ({
          ...tour,
          guideName: tour.guide?.name || 'Local Guide',
          guideAvatar: tour.guide?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
        }));
        setTours(transformedTours);
      } catch (error) {
        console.error('Failed to fetch tours:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTours();
  }, []);

  const filteredTours = useMemo(() => {
    return tours.filter(tour => {
      const matchesSearch = tour.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tour.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tour.country.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || tour.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory, tours]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Explore Tours</h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg">Find unique experiences in {filteredTours.length} destinations.</p>
          </div>

          {/* View Toggle */}
          <div className="flex bg-white dark:bg-slate-900 p-1 rounded-xl border border-gray-200 dark:border-slate-800">
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                "flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all",
                viewMode === 'list'
                  ? "bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400"
                  : "text-gray-500 hover:text-gray-900 dark:hover:text-white"
              )}
            >
              <List className="w-4 h-4 mr-2" /> List
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={cn(
                "flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all",
                viewMode === 'map'
                  ? "bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400"
                  : "text-gray-500 hover:text-gray-900 dark:hover:text-white"
              )}
            >
              <MapPin className="w-4 h-4 mr-2" /> Map
            </button>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 sticky top-20 z-30 bg-gray-50/95 dark:bg-slate-950/95 backdrop-blur-sm py-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search by city, activity, or guide..."
              className="pl-10 h-12 bg-white dark:bg-slate-900 shadow-sm border-gray-200 dark:border-slate-800"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            <Button
              variant="outline"
              className="md:hidden"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="w-4 h-4 mr-2" /> Filters
            </Button>
            {CATEGORIES.slice(0, 5).map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                  selectedCategory === cat
                    ? "bg-rose-600 text-white shadow-md shadow-rose-500/20"
                    : "bg-white dark:bg-slate-900 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-slate-800 hover:bg-gray-100 dark:hover:bg-slate-800"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Sidebar Filters (Desktop) */}
          <div className="hidden lg:block space-y-8">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 sticky top-40">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-gray-900 dark:text-white flex items-center">
                  <SlidersHorizontal className="w-4 h-4 mr-2" /> Filters
                </h3>
                <button
                  onClick={() => setSelectedCategory('All')}
                  className="text-xs text-rose-600 dark:text-rose-400 hover:underline"
                >
                  Reset
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 block">Categories</label>
                  <div className="space-y-2">
                    {CATEGORIES.map(cat => (
                      <label key={cat} className="flex items-center space-x-2 cursor-pointer group">
                        <div className={cn(
                          "w-4 h-4 rounded-full border flex items-center justify-center transition-colors",
                          selectedCategory === cat
                            ? "border-rose-600 bg-rose-600"
                            : "border-gray-300 dark:border-slate-600 group-hover:border-rose-400"
                        )}>
                          {selectedCategory === cat && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                        </div>
                        <span className={cn(
                          "text-sm transition-colors",
                          selectedCategory === cat ? "text-rose-600 font-medium" : "text-gray-600 dark:text-gray-400"
                        )}>
                          {cat}
                        </span>
                        <input
                          type="radio"
                          name="category"
                          className="hidden"
                          checked={selectedCategory === cat}
                          onChange={() => setSelectedCategory(cat)}
                        />
                      </label>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-100 dark:border-slate-800 pt-6">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 block">Price Range</label>
                  <div className="flex items-center gap-2">
                    <Input placeholder="Min" type="number" className="h-9 text-sm" />
                    <span className="text-gray-400">-</span>
                    <Input placeholder="Max" type="number" className="h-9 text-sm" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Results Area */}
          <div className="lg:col-span-3">
            {isLoading ? (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-600"></div>
              </div>
            ) : viewMode === 'map' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <ToursMap tours={filteredTours} />
              </motion.div>
            ) : (
              <>
                {filteredTours.length > 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6"
                  >
                    {filteredTours.map((tour, idx) => (
                      <motion.div
                        key={tour.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                      >
                        <TourCard tour={tour} />
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-gray-200 dark:border-slate-800">
                    <div className="mx-auto w-16 h-16 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                      <MapPin className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">No tours found</h3>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">Try searching for a different city or category.</p>
                    <Button
                      variant="secondary"
                      className="mt-4"
                      onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                    >
                      Clear Filters
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
