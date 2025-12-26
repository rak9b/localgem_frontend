import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight, Star, Shield, Globe, Users } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { TourCard } from '../components/tours/TourCard';
import { StoryRail } from '../components/home/StoryRail';
import { MOCK_TOURS } from '../data/mockData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-slate-950 overflow-x-hidden">
      
      {/* 1. Hero Section - Travel Theme */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80" 
            alt="Travel Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-white dark:to-slate-950"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md shadow-sm"
          >
            <span className="flex h-2 w-2 rounded-full bg-rose-500 mr-2 animate-pulse"></span>
            <span className="text-sm font-medium text-white">Discover the unseen</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white mb-8 leading-[1.1] drop-shadow-lg"
          >
            Explore Like a <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">
              Local Expert
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-200 max-w-2xl mb-12 leading-relaxed drop-shadow-md"
          >
            Connect with passionate locals who know their city best. 
            From hidden jazz bars to secret street food alleys.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl p-3 shadow-2xl shadow-black/20 border border-white/20 backdrop-blur-xl flex flex-col md:flex-row gap-3"
          >
            <div className="flex-1 flex items-center bg-gray-50 dark:bg-slate-800 rounded-2xl px-5 py-4 transition-colors focus-within:bg-white dark:focus-within:bg-slate-900 focus-within:ring-2 focus-within:ring-rose-500/20">
              <MapPin className="text-gray-400 w-5 h-5 mr-3" />
              <input 
                type="text" 
                placeholder="Where are you going?" 
                className="bg-transparent w-full focus:outline-none text-gray-900 dark:text-white placeholder-gray-400 text-lg" 
              />
            </div>
            <div className="flex-1 flex items-center bg-gray-50 dark:bg-slate-800 rounded-2xl px-5 py-4 transition-colors focus-within:bg-white dark:focus-within:bg-slate-900 focus-within:ring-2 focus-within:ring-rose-500/20">
              <Globe className="text-gray-400 w-5 h-5 mr-3" />
              <select defaultValue="" className="bg-transparent w-full focus:outline-none text-gray-900 dark:text-white text-lg appearance-none cursor-pointer">
                <option value="" disabled>Select Category</option>
                <option value="food">Food & Drink</option>
                <option value="history">History</option>
                <option value="art">Art & Culture</option>
              </select>
            </div>
            <Link to="/explore">
              <Button size="lg" className="w-full md:w-auto h-full py-4 px-8 rounded-2xl text-lg shadow-lg shadow-rose-600/20 bg-rose-600 hover:bg-rose-700 text-white border-none">
                Search
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* NEW: Stories Section */}
      <section className="py-8 bg-white dark:bg-slate-950 border-b border-gray-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Live from Locals</h3>
            <span className="text-xs text-rose-600 font-medium animate-pulse">● Live Updates</span>
          </div>
          <StoryRail />
        </div>
      </section>

      {/* 2. Featured Destinations */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">Popular Destinations</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">Trending cities where our guides are waiting for you.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { city: "Tokyo, Japan", img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80", guides: 120 },
              { city: "Rome, Italy", img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80", guides: 85 },
              { city: "New York, USA", img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80", guides: 200 }
            ].map((dest, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="relative h-96 rounded-3xl overflow-hidden cursor-pointer group"
              >
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors z-10"></div>
                <img src={dest.img} alt={dest.city} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute bottom-8 left-8 z-20 text-white">
                  <h3 className="text-3xl font-bold mb-2">{dest.city}</h3>
                  <p className="flex items-center text-sm font-medium bg-white/20 backdrop-blur-md inline-flex px-3 py-1 rounded-full">
                    <Users className="w-4 h-4 mr-2" /> {dest.guides} Local Guides
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Top Rated Tours */}
      <section className="py-24 bg-gray-50 dark:bg-slate-900/50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Curated Experiences</h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg max-w-xl">Highly rated tours hand-picked for their authenticity.</p>
            </div>
            <Link to="/explore" className="group flex items-center text-rose-600 dark:text-rose-400 font-semibold hover:text-rose-700 dark:hover:text-rose-300 transition-colors">
              View all tours 
              <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {MOCK_TOURS.map((tour) => (
              <motion.div key={tour.id} variants={itemVariants}>
                <TourCard tour={tour} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-32 bg-white dark:bg-slate-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">Not Your Average Tour Agency</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">We democratize travel by empowering locals to share their world.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Verified Guides", desc: "Every guide goes through a strict identity and quality check.", color: "rose" },
              { icon: Users, title: "Small Groups", desc: "Intimate experiences with max 8 people for a personal touch.", color: "orange" },
              { icon: Star, title: "Authentic", desc: "No tourist traps. Go where the locals actually go.", color: "teal" }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="group p-8 rounded-3xl bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 hover:border-rose-500/30 dark:hover:border-rose-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-rose-500/10"
              >
                <div className={`w-16 h-16 rounded-2xl bg-${item.color}-100 dark:bg-${item.color}-900/30 flex items-center justify-center mb-8 text-${item.color}-600 dark:text-${item.color}-400 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Become a Guide CTA */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Share your city,<br/>Earn money.</h2>
            <p className="text-gray-300 mb-8 text-lg leading-relaxed">
              Turn your passion for your hometown into a profession. Create unique tours, set your own schedule, and meet travelers from around the world.
            </p>
            <ul className="space-y-4 mb-10">
              {['Set your own prices', 'Flexible schedule', 'Guaranteed payments', 'Global exposure'].map((item, i) => (
                <li key={i} className="flex items-center text-gray-200">
                  <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center mr-3 text-green-400">✓</div>
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/register">
              <Button size="lg" className="bg-white text-slate-900 hover:bg-gray-100 border-none px-8">Become a Guide</Button>
            </Link>
          </div>
          
          <div className="md:w-1/2 relative">
             <div className="absolute -inset-4 bg-rose-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
             <img 
               src="https://images.unsplash.com/photo-1539635278303-d4002c07eae3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
               alt="Guide" 
               className="relative rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700 border border-white/10"
             />
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white text-center mb-20">Traveler Stories</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "Kenji showed us parts of Tokyo we never would have found on our own. The yakitori alley was the highlight of our trip!",
                author: "Emily Watson",
                role: "Traveled to Japan",
                img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              },
              {
                text: "Elena is a gem! Her knowledge of Roman history is incredible, but she explains it in such a fun way. Highly recommended.",
                author: "James Oliver",
                role: "Traveled to Italy",
                img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              },
              {
                text: "Booking was super easy and secure. I love that I'm supporting local experts directly instead of big tour bus companies.",
                author: "Sarah Kang",
                role: "Solo Traveler",
                img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              }
            ].map((testimonial, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-gray-50 dark:bg-slate-900 p-10 rounded-3xl relative border border-gray-100 dark:border-slate-800"
              >
                <div className="text-rose-200 dark:text-rose-900/50 absolute top-6 left-8 text-8xl font-serif leading-none opacity-50">"</div>
                <p className="text-gray-700 dark:text-gray-300 relative z-10 mb-8 italic text-lg leading-relaxed">{testimonial.text}</p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.img} alt={testimonial.author} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">{testimonial.author}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
