
import React, { useState, useEffect } from 'react';
import { Menu, X, Brain } from 'lucide-react';

interface NavbarProps {
  onLoginClick: () => void;
  onSignupClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLoginClick, onSignupClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-3 shadow-sm' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-xl">
              <Brain className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Lumina<span className="text-indigo-600">AI</span></span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">How it Works</a>
            <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Pricing</a>
            <div className="flex items-center gap-4 ml-4">
              <button 
                onClick={onLoginClick}
                className="text-sm font-semibold text-slate-700 hover:text-indigo-600 transition-colors"
              >
                Log in
              </button>
              <button 
                onClick={onSignupClick}
                className="px-5 py-2.5 bg-indigo-600 text-white rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
              >
                Sign up free
              </button>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass absolute top-full left-0 right-0 border-t border-slate-200 p-4 space-y-4 shadow-xl">
          <a href="#features" className="block text-lg font-medium text-slate-700 px-4 py-2">Features</a>
          <a href="#how-it-works" className="block text-lg font-medium text-slate-700 px-4 py-2">How it Works</a>
          <a href="#pricing" className="block text-lg font-medium text-slate-700 px-4 py-2">Pricing</a>
          <div className="pt-4 flex flex-col gap-3">
            <button 
              onClick={() => { onLoginClick(); setIsMobileMenuOpen(false); }}
              className="w-full py-3 text-slate-700 font-semibold border border-slate-200 rounded-xl"
            >
              Log in
            </button>
            <button 
              onClick={() => { onSignupClick(); setIsMobileMenuOpen(false); }}
              className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-xl"
            >
              Sign up free
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
