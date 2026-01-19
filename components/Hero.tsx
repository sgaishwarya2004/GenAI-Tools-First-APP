
import React from 'react';
import { ChevronRight, Star, Users, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-100 rounded-full blur-3xl opacity-60 -z-10 animate-pulse"></div>
      <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-indigo-100 rounded-full blur-3xl opacity-60 -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider">
              <Zap className="w-3 h-3" />
              Empowering 100,000+ students worldwide
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.1]">
              Master any subject with your <span className="gradient-text">Personal AI Tutor</span>
            </h1>
            
            <p className="text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0">
              Lumina uses advanced AI to understand your learning style, providing 24/7 personalized guidance, instant feedback, and deep explanations.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="px-8 py-4 bg-indigo-600 text-white rounded-full font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 flex items-center justify-center gap-2">
                Start Learning Free <ChevronRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-full font-bold text-lg hover:border-indigo-600 transition-all flex items-center justify-center gap-2">
                Watch Demo
              </button>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-8 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} className="w-10 h-10 rounded-full border-2 border-white" src={`https://picsum.photos/seed/${i + 50}/100/100`} alt="User" />
                ))}
              </div>
              <div className="text-left">
                <div className="flex text-amber-400">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-sm text-slate-500 font-medium">4.9/5 from 10k+ reviews</p>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-indigo-600 rounded-3xl rotate-3 opacity-10 group-hover:rotate-6 transition-transform"></div>
            <div className="relative bg-white p-4 rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
              <img 
                src="https://picsum.photos/seed/learningscene/800/600" 
                alt="AI Tutoring Illustration" 
                className="rounded-2xl w-full h-auto object-cover"
              />
              <div className="absolute bottom-10 left-10 glass p-4 rounded-2xl flex items-center gap-4 shadow-xl max-w-[200px]">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Users className="text-green-600 w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase">Live Session</p>
                  <p className="text-sm font-bold text-slate-900">12.5k Studying Now</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
