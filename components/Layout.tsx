import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Github, Twitter, Linkedin, ArrowRight, MapPin, Mail } from 'lucide-react';
import { NavItem } from '../types';
import ExitIntentModal from './ExitIntentModal';

const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'MarkAssist', path: '/markassist' },
  { label: 'AutoDev', path: '/autodev' },
];

const Logo = () => (
  <div className="flex items-center gap-3 select-none group">
    {/* TF Icon */}
    <div className="relative w-10 h-10 flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
       <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full filter drop-shadow-sm">
         <defs>
           <linearGradient id="brandGradient" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
             <stop offset="0%" stopColor="#3B82F6" />   {/* Blue 500 */}
             <stop offset="100%" stopColor="#172554" /> {/* Blue 950 */}
           </linearGradient>
           <linearGradient id="accentGradient" x1="100" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
             <stop offset="0%" stopColor="#60A5FA" />   {/* Blue 400 */}
             <stop offset="100%" stopColor="#2563EB" /> {/* Blue 600 */}
           </linearGradient>
         </defs>
         
         {/* T Shape */}
         <path 
           d="M10 15 H 55 L 50 30 H 40 V 90 H 22 V 30 H 10 V 15 Z" 
           fill="url(#brandGradient)" 
         />
         
         {/* F Shape */}
         <path 
           d="M58 15 H 95 L 90 30 H 70 V 45 H 85 L 80 60 H 70 V 90 H 52 V 30 L 58 15 Z" 
           fill="url(#accentGradient)"
         />
       </svg>
    </div>
    
    {/* Text */}
    <div className="flex flex-col justify-center">
      <div className="text-xl font-extrabold tracking-tight text-slate-700 leading-none">
        TASKFORGE
      </div>
      <div className="text-[0.6rem] font-bold text-slate-500 tracking-[0.1em] uppercase mt-0.5">
        AI LABS PVT LTD
      </div>
    </div>
  </div>
);

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <ExitIntentModal />
      
      {/* Navigation */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 border-b ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-slate-200 py-3' 
            : 'bg-white/50 backdrop-blur-sm border-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <Link to="/">
              <Logo />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-semibold transition-colors hover:text-brand-600 ${
                    location.pathname === item.path ? 'text-brand-600' : 'text-slate-600'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/#contact"
                className="bg-gradient-to-r from-brand-500 to-brand-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-brand-500/30 transition-all transform hover:-translate-y-0.5 border border-brand-400/20"
              >
                Contact Sales
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-600 hover:text-brand-900 transition-colors"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 absolute w-full shadow-xl z-50">
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block px-3 py-3 rounded-lg text-base font-medium ${
                    location.pathname === item.path 
                      ? 'bg-brand-50 text-brand-600' 
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                  to="/#contact"
                  className="block px-3 py-3 rounded-lg text-base font-medium text-slate-600 hover:bg-slate-50"
                >
                  Contact Sales
                </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
            <div className="lg:col-span-4 space-y-6">
              <Link to="/">
                <Logo />
              </Link>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs pt-2">
                Pioneering the future of business automation. We build the intelligent infrastructure that powers the next generation of enterprises.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start space-x-3 text-sm text-slate-500">
                  <MapPin className="h-5 w-5 text-brand-500 flex-shrink-0 mt-0.5" />
                  <span>
                    Hari Om Apartment, 63 Southend Park,<br/>
                    Sarat Bose Road, Kolkata,<br/>
                    West Bengal, India, 700029
                  </span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-slate-500">
                  <Mail className="h-5 w-5 text-brand-500 flex-shrink-0" />
                  <a href="mailto:support@taskforge.digital" className="hover:text-brand-600 transition-colors">
                    support@taskforge.digital
                  </a>
                </div>
              </div>

              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-all"><Twitter className="h-5 w-5" /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-all"><Github className="h-5 w-5" /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-all"><Linkedin className="h-5 w-5" /></a>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <h3 className="text-brand-900 font-bold">Solutions</h3>
              <ul className="space-y-4">
                <li><Link to="/markassist" className="text-slate-500 hover:text-brand-600 text-sm transition-colors flex items-center group"><span className="w-0 group-hover:w-2 h-0.5 bg-brand-500 mr-0 group-hover:mr-2 transition-all"></span>MarkAssist</Link></li>
                <li><Link to="/autodev" className="text-slate-500 hover:text-brand-600 text-sm transition-colors flex items-center group"><span className="w-0 group-hover:w-2 h-0.5 bg-brand-500 mr-0 group-hover:mr-2 transition-all"></span>AutoDev</Link></li>
                <li><span className="text-slate-400 text-sm cursor-not-allowed">Enterprise Core</span></li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <h3 className="text-brand-900 font-bold">Company</h3>
              <ul className="space-y-4">
                <li><Link to="#" className="text-slate-500 hover:text-brand-600 text-sm transition-colors">About Us</Link></li>
                <li><Link to="#" className="text-slate-500 hover:text-brand-600 text-sm transition-colors">Careers</Link></li>
                <li><Link to="#" className="text-slate-500 hover:text-brand-600 text-sm transition-colors">Blog</Link></li>
                <li><Link to="#" className="text-slate-500 hover:text-brand-600 text-sm transition-colors">Privacy</Link></li>
              </ul>
            </div>

            <div id="contact" className="lg:col-span-4 bg-brand-50 rounded-2xl p-6 border border-brand-100">
              <h3 className="text-brand-900 font-bold mb-4">Get in touch</h3>
              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <input type="email" placeholder="Enter your email" className="w-full px-4 py-2 rounded-lg border border-brand-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm" />
                </div>
                <div>
                  <textarea placeholder="How can we help?" rows={2} className="w-full px-4 py-2 rounded-lg border border-brand-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm resize-none"></textarea>
                </div>
                <button type="submit" className="w-full bg-brand-600 hover:bg-brand-700 text-white font-medium py-2 rounded-lg text-sm transition-colors flex items-center justify-center">
                  Send Message <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
          
          <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-xs">© {new Date().getFullYear()} TASKFORGE AI LABS PVT LTD. All rights reserved.</p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
               <span className="flex items-center text-slate-400 text-xs gap-2">
                 <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                 System Status: Operational
               </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;