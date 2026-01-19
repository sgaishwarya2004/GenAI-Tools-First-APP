
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ChatDemo from './components/ChatDemo';
import Features from './components/Features';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';

const App: React.FC = () => {
  const [authModal, setAuthModal] = useState<{isOpen: boolean, type: 'login' | 'signup'}>({
    isOpen: false,
    type: 'login'
  });

  const openAuth = (type: 'login' | 'signup') => {
    setAuthModal({ isOpen: true, type });
  };

  const closeAuth = () => {
    setAuthModal(prev => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar 
        onLoginClick={() => openAuth('login')} 
        onSignupClick={() => openAuth('signup')} 
      />
      
      <main className="flex-grow">
        <Hero />
        
        {/* Statistics Section */}
        <section className="bg-indigo-600 py-12">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-extrabold text-white mb-1">98%</div>
              <div className="text-indigo-100 text-sm font-medium">Accuracy Rate</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-white mb-1">1M+</div>
              <div className="text-indigo-100 text-sm font-medium">Questions Solved</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-white mb-1">50+</div>
              <div className="text-indigo-100 text-sm font-medium">Subjects Covered</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-white mb-1">24/7</div>
              <div className="text-indigo-100 text-sm font-medium">Always Available</div>
            </div>
          </div>
        </section>

        <Features />
        
        <ChatDemo />

        {/* CTA Section */}
        <section className="py-24 bg-indigo-50 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-200/40 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="max-w-5xl mx-auto px-4 text-center space-y-8 relative">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
              Ready to accelerate your learning?
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Join thousands of students who are already using Lumina to master their coursework and achieve their goals.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => openAuth('signup')}
                className="w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200"
              >
                Sign Up for Free
              </button>
              <button className="w-full sm:w-auto px-10 py-5 bg-white text-indigo-600 border-2 border-indigo-600 rounded-2xl font-bold text-lg hover:bg-indigo-50 transition-all">
                Talk to Sales
              </button>
            </div>
            <p className="text-slate-400 text-sm font-medium">No credit card required. Cancel anytime.</p>
          </div>
        </section>
      </main>

      <Footer />

      <AuthModal 
        isOpen={authModal.isOpen} 
        type={authModal.type} 
        onClose={closeAuth} 
      />
    </div>
  );
};

export default App;
