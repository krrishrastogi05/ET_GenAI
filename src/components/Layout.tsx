import React, { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Home, MessageSquare, LayoutDashboard, Compass, Store, Search, Bell, Menu, X, Bot } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { profile } = useProfile();

  const navItems = [
    { path: '/', icon: Home, label: 'Welcome' },
    { path: '/profiling', icon: MessageSquare, label: 'Smart Profiling' },
    { path: '/dashboard', icon: LayoutDashboard, label: 'My Dashboard' },
    { path: '/navigator', icon: Compass, label: 'Financial Navigator' },
    { path: '/marketplace', icon: Store, label: 'Services Marketplace' },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-et-navy text-et-white">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-[#0A1628] border-r border-et-glass-border flex flex-col transition-transform duration-300 ease-in-out md:relative md:translate-x-0",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-6 flex items-center justify-between">
          <div className="font-serif text-2xl font-bold tracking-tight">
            <span className="text-et-white">The</span>
            <span className="text-et-red">E</span>
            <span className="text-et-white">conomic</span>
            <span className="text-et-red">T</span>
            <span className="text-et-white">imes</span>
          </div>
          <button className="md:hidden text-et-gray" onClick={() => setIsMobileMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300",
                  isActive
                    ? "bg-et-rich/30 text-et-white border-l-4 border-et-red shadow-[0_0_15px_rgba(230,57,70,0.15)]"
                    : "text-et-gray hover:text-et-white hover:bg-et-glass"
                )}
              >
                <item.icon size={20} className={isActive ? "text-et-red" : ""} />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-et-glass-border">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-et-glass">
            <div className="w-10 h-10 rounded-full bg-et-rich flex items-center justify-center text-et-white font-bold border border-et-glass-border">
              {profile.role ? profile.role.substring(0, 2).toUpperCase() : 'GU'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate text-et-white">
                {profile.role ? 'Premium Member' : 'Guest User'}
              </p>
              <NavLink to="/profiling" className="text-xs text-et-red hover:underline truncate block">
                {profile.completeness === 100 ? 'View Profile' : 'Complete Profile'}
              </NavLink>
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Topbar */}
        <header className="h-16 border-b border-et-glass-border bg-et-navy/80 backdrop-blur-md flex items-center justify-between px-4 md:px-8 z-10">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-et-gray hover:text-et-white" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
            <div className="md:hidden font-serif text-xl font-bold">
              <span className="text-et-white">E</span><span className="text-et-red">T</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4 md:gap-6">
            <button className="text-et-gray hover:text-et-white transition-colors">
              <Search size={20} />
            </button>
            <button className="text-et-gray hover:text-et-white transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-et-red rounded-full"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-et-rich border border-et-glass-border flex items-center justify-center cursor-pointer">
              <span className="text-xs font-bold">{profile.role ? profile.role.substring(0, 1).toUpperCase() : 'G'}</span>
            </div>
          </div>
        </header>

        {/* Main Scrollable Area */}
        <main className="flex-1 overflow-y-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
        
        {/* Floating Ask AI Button (Text) */}
        {location.pathname !== '/profiling' && location.pathname !== '/navigator' && (
          <NavLink
            to="/profiling"
            className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-et-red hover:bg-et-warm-red text-white px-4 py-3 rounded-full shadow-[0_8px_30px_rgba(230,57,70,0.4)] transition-all hover:scale-105"
          >
            <Bot size={20} />
            <span className="font-medium hidden sm:inline">Ask ET Concierge</span>
          </NavLink>
        )}
      </div>
    </div>
  );
}
