import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Welcome() {
  const [counts, setCounts] = useState({
    industries: 0,
    reports: 0,
    services: 0,
    members: 0,
  });

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);

      setCounts({
        industries: Math.floor(easeOutQuart * 20),
        reports: Math.floor(easeOutQuart * 4000),
        services: Math.floor(easeOutQuart * 50),
        members: Math.floor(easeOutQuart * 1), // 1M
      });

      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-full flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden bg-gradient-to-br from-et-navy via-et-deep to-et-rich">
      {/* Animated Background Mesh/Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-et-rich/20 rounded-full blur-[100px] mix-blend-screen animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-et-red/10 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight text-et-white leading-tight">
            Your Personal <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-et-red to-et-warm-red">
              ET Concierge
            </span>
          </h1>
          <p className="text-lg md:text-xl text-et-gray max-w-2xl mx-auto font-light">
            Discover 100% of what The Economic Times ecosystem can do for you — powered by AI.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <NavLink
            to="/profiling"
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-et-red hover:bg-et-warm-red text-white font-semibold rounded-full text-lg transition-all duration-300 shadow-[0_0_40px_rgba(230,57,70,0.3)] hover:shadow-[0_0_60px_rgba(230,57,70,0.5)] hover:-translate-y-1"
          >
            <span>Start My Personalized Journey</span>
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 rounded-full border border-white/20 scale-105 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"></div>
          </NavLink>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 pt-12 border-t border-et-glass-border/50"
        >
          <div className="space-y-2">
            <div className="text-4xl md:text-5xl font-serif font-bold text-et-white">{counts.industries}+</div>
            <div className="text-sm text-et-gray uppercase tracking-wider font-medium">Industries Covered</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl md:text-5xl font-serif font-bold text-et-white">{counts.reports.toLocaleString()}+</div>
            <div className="text-sm text-et-gray uppercase tracking-wider font-medium">Stock Reports</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl md:text-5xl font-serif font-bold text-et-white">{counts.services}+</div>
            <div className="text-sm text-et-gray uppercase tracking-wider font-medium">Partner Services</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl md:text-5xl font-serif font-bold text-et-white">{counts.members}M+</div>
            <div className="text-sm text-et-gray uppercase tracking-wider font-medium">Premium Members</div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 flex items-center gap-2 text-et-gray/60 text-sm font-medium"
      >
        <Sparkles size={16} className="text-et-gold" />
        Powered by Gemini AI
      </motion.div>
    </div>
  );
}
