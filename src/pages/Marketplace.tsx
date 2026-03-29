import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useProfile } from '../context/ProfileContext';
import { CreditCard, Landmark, Shield, Wallet, FileText, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Marketplace() {
  const { profile } = useProfile();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');

  const categories = [
    { id: 'All', label: 'All Services', icon: null },
    { id: 'Credit Cards', label: 'Credit Cards', icon: CreditCard },
    { id: 'Loans', label: 'Loans', icon: Landmark },
    { id: 'Insurance', label: 'Insurance', icon: Shield },
    { id: 'Wealth Management', label: 'Wealth Management', icon: Wallet },
    { id: 'Tax Services', label: 'Tax Services', icon: FileText },
  ];

  const services = [
    {
      id: 1,
      category: 'Credit Cards',
      partner: 'HDFC',
      name: 'HDFC Platinum Credit Card',
      description: 'Premium lifestyle benefits with complimentary lounge access and 5X reward points on dining.',
      highlights: ['0% Processing Fee', 'Lounge Access', '5X Rewards'],
      matchScore: 94,
      color: '#1E3A8A'
    },
    {
      id: 2,
      category: 'Loans',
      partner: 'SBI',
      name: 'SBI Home Loan',
      description: 'Fulfill your dream of owning a home with India\'s most trusted bank. Lowest interest rates guaranteed.',
      highlights: ['Lowest EMI', 'Zero Prepayment', 'Tax Saver'],
      matchScore: 88,
      color: '#0284C7'
    },
    {
      id: 3,
      category: 'Insurance',
      partner: 'ICICI',
      name: 'ICICI Pru iProtect Smart',
      description: 'Comprehensive term life insurance plan that provides financial protection to your family.',
      highlights: ['Critical Illness Cover', 'Tax Benefits', 'Flexible Payouts'],
      matchScore: 91,
      color: '#B91C1C'
    },
    {
      id: 4,
      category: 'Wealth Management',
      partner: 'Zerodha',
      name: 'Zerodha Coin',
      description: 'Invest in direct mutual funds with zero commission. Track your entire portfolio in one place.',
      highlights: ['Zero Commission', 'Direct Mutual Funds', 'SIPs'],
      matchScore: 98,
      color: '#047857'
    },
    {
      id: 5,
      category: 'Tax Services',
      partner: 'Clear',
      name: 'ClearTax Premium Filing',
      description: 'Expert-assisted tax filing for salaried individuals with capital gains and multiple income sources.',
      highlights: ['Expert Assisted', 'Capital Gains', 'Maximum Refund'],
      matchScore: 85,
      color: '#4338CA'
    },
    {
      id: 6,
      category: 'Credit Cards',
      partner: 'AMEX',
      name: 'American Express Platinum',
      description: 'The ultimate travel and lifestyle card with exclusive concierge services and global access.',
      highlights: ['Global Concierge', 'Taj Epicure', 'Marriott Bonvoy'],
      matchScore: 76,
      color: '#0F172A'
    },
    {
      id: 7,
      category: 'Wealth Management',
      partner: 'Smallcase',
      name: 'Smallcase Portfolios',
      description: 'Invest in ideas, themes, and strategies with professionally managed stock portfolios.',
      highlights: ['Thematic Investing', 'Expert Managed', 'Low Minimum'],
      matchScore: 92,
      color: '#059669'
    },
    {
      id: 8,
      category: 'Loans',
      partner: 'Bajaj',
      name: 'Bajaj Finserv Personal Loan',
      description: 'Instant personal loans up to ₹40 Lakhs with minimal documentation and quick disbursal.',
      highlights: ['Instant Approval', 'No Collateral', 'Flexible Tenure'],
      matchScore: 82,
      color: '#0284C7'
    }
  ];

  const filteredServices = activeTab === 'All' 
    ? services 
    : services.filter(s => s.category === activeTab);

  const handleAskAI = (serviceName: string) => {
    // In a real app, we would pass this context to the chat
    navigate('/navigator');
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-et-white">ET Services Marketplace</h1>
          <p className="text-et-gray mt-1">Curated financial products matched to your profile</p>
        </div>
        
        {/* Profile Match Banner */}
        <div className="glass-card px-4 py-3 flex items-center gap-3 border-et-green/30 bg-et-green/5">
          <div className="w-8 h-8 rounded-full bg-et-green/20 flex items-center justify-center text-et-green">
            <CheckCircle2 size={18} />
          </div>
          <div>
            <p className="text-xs text-et-gray font-medium">Profile Match Active</p>
            <p className="text-sm font-bold text-et-white">Showing personalized recommendations</p>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex overflow-x-auto pb-2 scrollbar-hide gap-2 border-b border-et-glass-border">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            className={`flex items-center gap-2 px-4 py-3 whitespace-nowrap border-b-2 transition-colors ${
              activeTab === cat.id 
                ? 'border-et-red text-et-white font-bold' 
                : 'border-transparent text-et-gray hover:text-et-white hover:border-et-gray/50'
            }`}
          >
            {cat.icon && <cat.icon size={16} />}
            {cat.label}
          </button>
        ))}
      </div>

      {/* Service Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredServices.map((service, i) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              key={service.id}
              className="glass-card p-6 flex flex-col group hover:border-et-red/30 transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-inner"
                    style={{ backgroundColor: service.color }}
                  >
                    {service.partner.substring(0, 1)}
                  </div>
                  <div>
                    <p className="text-xs text-et-gray uppercase tracking-wider font-bold">{service.partner}</p>
                    <h3 className="font-serif font-bold text-et-white text-lg leading-tight group-hover:text-et-red transition-colors">{service.name}</h3>
                  </div>
                </div>
              </div>

              <p className="text-sm text-et-gray mb-6 flex-1 line-clamp-2">{service.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {service.highlights.map((highlight, idx) => (
                  <span key={idx} className="px-2 py-1 bg-et-deep text-et-white text-[10px] uppercase tracking-wider font-bold rounded border border-et-glass-border">
                    {highlight}
                  </span>
                ))}
              </div>

              {/* Match Score */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-et-gray font-medium">AI Match Score</span>
                  <span className="font-bold text-et-green">{service.matchScore}% Match</span>
                </div>
                <div className="w-full bg-et-deep rounded-full h-1.5 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${service.matchScore}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="bg-gradient-to-r from-et-green/50 to-et-green h-full rounded-full"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-et-glass-border">
                <button className="flex-1 py-2.5 bg-et-red hover:bg-et-warm-red text-white text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2">
                  Apply Now <ArrowRight size={16} />
                </button>
                <button 
                  onClick={() => handleAskAI(service.name)}
                  className="p-2.5 bg-et-deep hover:bg-et-rich text-et-gray hover:text-et-white border border-et-glass-border rounded-lg transition-colors group-hover:border-et-gray/50"
                  title="Ask AI about this"
                >
                  <MessageSquare size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
}
