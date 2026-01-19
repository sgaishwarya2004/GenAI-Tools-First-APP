
import React from 'react';
import { BookOpen, Clock, Target, Globe, Shield, MessageSquare } from 'lucide-react';

const features = [
  {
    icon: <BookOpen className="w-6 h-6 text-indigo-600" />,
    title: "Multi-Subject Mastery",
    description: "From calculus to creative writing, Lumina is trained on millions of textbooks and resources across all academic disciplines."
  },
  {
    icon: <Clock className="w-6 h-6 text-indigo-600" />,
    title: "24/7 Availability",
    description: "Whether it's 3 PM or 3 AM, get instant support whenever inspiration (or a deadline) strikes."
  },
  {
    icon: <Target className="w-6 h-6 text-indigo-600" />,
    title: "Personalized Learning",
    description: "Lumina adapts its teaching style based on your progress, identifying knowledge gaps and addressing them in real-time."
  },
  {
    icon: <Globe className="w-6 h-6 text-indigo-600" />,
    title: "Language Support",
    description: "Study in over 50+ languages. Perfect for international students or those learning a new language."
  },
  {
    icon: <Shield className="w-6 h-6 text-indigo-600" />,
    title: "Safe & Supportive",
    description: "A secure environment focused solely on education, with strict content guidelines to ensure a productive workspace."
  },
  {
    icon: <MessageSquare className="w-6 h-6 text-indigo-600" />,
    title: "Interactive Dialogue",
    description: "It's not just a search engine. It's a conversation. Ask follow-up questions until you truly understand."
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-indigo-600 font-bold uppercase tracking-wider text-sm mb-3">Why choose Lumina?</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900">Better grades, less stress.</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50 transition-all group">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">{f.title}</h4>
              <p className="text-slate-600 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
