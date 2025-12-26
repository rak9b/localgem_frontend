import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { WishlistProvider } from './context/WishlistContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { Explore } from './pages/Explore';
import { TourDetails } from './pages/TourDetails';
import { CreateTour } from './pages/CreateTour';
import { Profile } from './pages/Profile';
import { HowItWorks } from './pages/HowItWorks';
import { DeveloperDocs } from './pages/DeveloperDocs';
import { Settings } from './pages/Settings';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { BookingSuccess } from './pages/BookingSuccess';
import { NotFound } from './pages/NotFound';
import { ChatBot } from './components/chat/ChatBot';
import { Blog } from './pages/Blog';
import { FAQ } from './pages/FAQ';
import { Passport } from './pages/Passport';
import { Rewards } from './pages/Rewards';
import { Offers } from './pages/Offers';
import { Membership } from './pages/Membership';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <WishlistProvider>
          <CurrencyProvider>
            <AuthProvider>
              <Router>
                <ScrollToTop />
                <div className="flex flex-col min-h-screen font-sans antialiased bg-white dark:bg-slate-950 text-gray-900 dark:text-gray-100 transition-colors duration-300 relative">
                  <Navbar />
                  <main className="flex-grow">
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/login" element={<Login />} />
                      <Route path="/register" element={<Register />} />
                      <Route path="/explore" element={<Explore />} />
                      <Route path="/tours/:id" element={<TourDetails />} />
                      <Route path="/how-it-works" element={<HowItWorks />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/contact" element={<Contact />} />
                      <Route path="/docs" element={<DeveloperDocs />} />
                      <Route path="/blog" element={<Blog />} />
                      <Route path="/faq" element={<FAQ />} />
                      <Route path="/offers" element={<Offers />} />
                      <Route path="/membership" element={<Membership />} />

                      {/* Protected Routes */}
                      <Route
                        path="/dashboard"
                        element={
                          <ProtectedRoute>
                            <Dashboard />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/create-tour"
                        element={
                          <ProtectedRoute>
                            <CreateTour />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/profile"
                        element={
                          <ProtectedRoute>
                            <Profile />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/settings"
                        element={
                          <ProtectedRoute>
                            <Settings />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/booking-success"
                        element={
                          <ProtectedRoute>
                            <BookingSuccess />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/passport"
                        element={
                          <ProtectedRoute>
                            <Passport />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/rewards"
                        element={
                          <ProtectedRoute>
                            <Rewards />
                          </ProtectedRoute>
                        }
                      />

                      {/* 404 Route */}
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </main>
                  <Footer />
                  <ChatBot />
                </div>
              </Router>
            </AuthProvider>
          </CurrencyProvider>
        </WishlistProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
