import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Mic, User, Target, Briefcase, BookOpen, TrendingUp, Sparkles, Download, DollarSign, PieChart } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { GoogleGenAI } from '@google/genai';
import Markdown from 'react-markdown';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
}

export default function SmartProfiling() {
  const { profile, updateProfile } = useProfile();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'ai',
      content: "Hello! I'm your ET Concierge. To personalize your Economic Times experience, I'd love to ask you a few quick questions. First, what best describes your professional role? (e.g., entrepreneur, salaried professional, student, investor)",
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<any>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    // Initialize chat session
    chatSessionRef.current = ai.chats.create({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: `You are the ET Concierge, a premium AI financial advisor for The Economic Times. 
        Your goal is to profile the user through a natural, 3-minute conversation.
        Ask ONE question at a time. Be conversational, professional, and encouraging.
        
        Profile fields to gather:
        1. Professional role (entrepreneur, salaried, student, investor, etc.)
        2. Primary financial interests (markets/stocks, mutual funds, real estate, insurance, wealth management, business news)
        3. Experience level (beginner, intermediate, expert)
        4. Financial goals (wealth creation, tax planning, retirement, education fund, business growth)
        5. Preferred content consumption (articles, videos, podcasts, live events, masterclasses)
        
        If the user answers a question, acknowledge it briefly and ask the next missing piece of information.
        If you have gathered all 5 pieces of information, summarize their profile beautifully and tell them to check their personalized dashboard.
        
        CRITICAL: At the end of every message, if you extracted new profile information from the user's last message, output a JSON block wrapped in \`\`\`json ... \`\`\` containing the updated fields. 
        Example:
        \`\`\`json
        { "role": "Entrepreneur", "interests": ["Markets", "Business News"] }
        \`\`\`
        Only include fields you are confident about. Use arrays for interests, goals, and contentPreference.`,
      }
    });
  }, []);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const response = await chatSessionRef.current.sendMessage({ message: userMsg });
      const text = response.text || '';
      
      // Extract JSON if present
      const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/);
      let cleanText = text;
      
      if (jsonMatch && jsonMatch[1]) {
        try {
          const extractedProfile = JSON.parse(jsonMatch[1]);
          updateProfile(extractedProfile);
          cleanText = text.replace(/```json\n[\s\S]*?\n```/, '').trim();
        } catch (e) {
          console.error("Failed to parse profile JSON", e);
        }
      }

      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'ai', content: cleanText }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'ai', content: "I'm sorry, I encountered an issue connecting to my knowledge base. Could we try that again?" }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleImportPortfolio = () => {
    const mockData = {
      role: 'HNI Investor',
      interests: ['Equities', 'Tech Sector', 'AI', 'Renewable Energy'],
      experienceLevel: 'Expert',
      goals: ['Wealth Preservation', 'Aggressive Growth in Tech'],
      contentPreference: ['Terminal Data', 'Live Feeds', 'Deep Dives'],
      netWorth: '$5.2M',
      riskTolerance: 'High',
      portfolio: {
        stocks: [
          { symbol: 'RELIANCE', shares: 1500, avgPrice: 2400, currentPrice: 2950 },
          { symbol: 'TCS', shares: 800, avgPrice: 3200, currentPrice: 4100 },
          { symbol: 'HDFCBANK', shares: 2500, avgPrice: 1500, currentPrice: 1450 },
        ],
        mutualFunds: [
          { name: 'Parag Parikh Flexi Cap', units: 12500, nav: 65.4 },
          { name: 'Quant Small Cap', units: 8400, nav: 185.2 },
        ],
        cash: 450000,
      },
      preferredSectors: ['Technology', 'Financials', 'Energy'],
      investmentHorizon: '10+ Years',
    };
    
    updateProfile(mockData);
    setMessages(prev => [...prev, { 
      id: Date.now().toString(), 
      role: 'ai', 
      content: "I see you've imported your portfolio from your broker. Your profile has been updated with your holdings, risk tolerance, and net worth. I now have full context of your investments. How can I assist you with your portfolio today?" 
    }]);
  };

  return (
    <div className="flex flex-col md:flex-row h-full w-full p-4 md:p-8 gap-6 max-w-7xl mx-auto">
      {/* Chat Area */}
      <div className="flex-1 flex flex-col gap-4 h-full">
        {/* Import Button */}
        <div className="flex justify-between items-center glass-card p-4">
          <div>
            <h3 className="font-serif font-bold text-et-white">Fast-track your setup</h3>
            <p className="text-sm text-et-gray">Connect your broker to instantly sync your portfolio and profile.</p>
          </div>
          <button 
            onClick={handleImportPortfolio}
            className="flex items-center gap-2 px-4 py-2 bg-et-red hover:bg-et-warm-red text-white rounded-md transition-colors text-sm font-medium"
          >
            <Download size={16} />
            Import from Zerodha/Groww
          </button>
        </div>

        <div className="flex-1 flex flex-col glass-card overflow-hidden">
          <div className="p-4 border-b border-et-glass-border bg-et-navy/50 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-et-red flex items-center justify-center text-white">
              <Sparkles size={20} />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg">ET Concierge</h2>
              <p className="text-xs text-et-green flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-et-green animate-pulse"></span>
                Online
              </p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] md:max-w-[70%] p-4 rounded-2xl ${
                      msg.role === 'user'
                        ? 'bg-transparent border border-et-red text-et-white rounded-tr-sm'
                        : 'bg-et-deep text-et-white rounded-tl-sm shadow-lg'
                    }`}
                  >
                    <div className="prose prose-invert prose-sm max-w-none">
                      <Markdown>{msg.content}</Markdown>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="bg-et-deep p-4 rounded-2xl rounded-tl-sm flex gap-1 items-center h-12">
                  <div className="w-2 h-2 bg-et-gray rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-et-gray rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-et-gray rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

        <div className="p-4 border-t border-et-glass-border bg-et-navy/30">
          <div className="relative flex items-center">
            <button className="absolute left-4 text-et-gray hover:text-et-white transition-colors">
              <Mic size={20} />
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your response..."
              className="w-full bg-et-deep border border-et-glass-border rounded-full py-4 pl-12 pr-16 text-et-white focus:outline-none focus:border-et-red transition-colors"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="absolute right-2 p-2 bg-et-red hover:bg-et-warm-red disabled:bg-et-gray/50 text-white rounded-full transition-colors"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
        </div>
      </div>

      {/* Live Profile Card */}
      <div className="w-full md:w-80 lg:w-96 flex flex-col gap-6">
        <div className="glass-card p-6 flex-1 flex flex-col">
          <h3 className="font-serif text-xl font-bold mb-6 flex items-center gap-2 border-b border-et-glass-border pb-4">
            <User className="text-et-red" /> Live Profile
          </h3>

          <div className="flex items-center gap-4 mb-8">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-et-rich border-2 border-et-red flex items-center justify-center text-2xl font-bold">
                {profile.role ? profile.role.substring(0, 1).toUpperCase() : 'U'}
              </div>
              <div className="absolute -bottom-2 -right-2 bg-et-navy rounded-full p-1">
                <div className="w-6 h-6 rounded-full bg-et-green flex items-center justify-center text-[10px] font-bold">
                  {profile.completeness}%
                </div>
              </div>
            </div>
            <div>
              <p className="text-sm text-et-gray uppercase tracking-wider font-semibold">Status</p>
              <p className="font-medium text-lg">{profile.completeness === 100 ? 'Profile Complete' : 'Building Profile...'}</p>
            </div>
          </div>

          <div className="space-y-6 flex-1 overflow-y-auto pr-2">
            {/* Net Worth (If available) */}
            {profile.netWorth && (
              <div className="space-y-2">
                <p className="text-sm text-et-gray flex items-center gap-2"><DollarSign size={14}/> Net Worth</p>
                <p className="font-mono text-et-green font-bold">{profile.netWorth}</p>
              </div>
            )}

            {/* Portfolio Overview (If available) */}
            {profile.portfolio?.stocks?.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm text-et-gray flex items-center gap-2"><PieChart size={14}/> Portfolio Overview</p>
                <div className="bg-et-deep p-3 rounded-md border border-et-glass-border space-y-2">
                  <div className="flex justify-between text-xs text-et-gray border-b border-et-glass-border pb-1">
                    <span>Asset</span>
                    <span>Value</span>
                  </div>
                  {profile.portfolio.stocks.slice(0, 3).map((stock, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="font-mono text-et-white">{stock.symbol}</span>
                      <span className="font-mono text-et-green">₹{(stock.shares * stock.currentPrice).toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="pt-2 text-xs text-et-red text-center cursor-pointer hover:underline">
                    View Full Portfolio
                  </div>
                </div>
              </div>
            )}

            {/* Role */}
            <div className="space-y-2">
              <p className="text-sm text-et-gray flex items-center gap-2"><Briefcase size={14}/> Professional Role</p>
              {profile.role ? (
                <span className="inline-block px-3 py-1 bg-et-rich text-et-white rounded-md text-sm border border-et-glass-border">
                  {profile.role}
                </span>
              ) : (
                <p className="text-sm text-et-gray/50 italic">Waiting for input...</p>
              )}
            </div>

            {/* Interests */}
            <div className="space-y-2">
              <p className="text-sm text-et-gray flex items-center gap-2"><TrendingUp size={14}/> Interests</p>
              <div className="flex flex-wrap gap-2">
                {profile.interests.length > 0 ? (
                  profile.interests.map((interest, i) => (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      key={i}
                      className="px-3 py-1 bg-et-red/20 text-et-red rounded-full text-xs font-medium border border-et-red/30"
                    >
                      {interest}
                    </motion.span>
                  ))
                ) : (
                  <p className="text-sm text-et-gray/50 italic">Waiting for input...</p>
                )}
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-2">
              <p className="text-sm text-et-gray flex items-center gap-2"><Target size={14}/> Experience Level</p>
              {profile.experienceLevel ? (
                <div className="w-full bg-et-deep rounded-full h-2.5 border border-et-glass-border overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: profile.experienceLevel.toLowerCase() === 'expert' ? '100%' : profile.experienceLevel.toLowerCase() === 'intermediate' ? '66%' : '33%' }}
                    className="bg-et-gold h-2.5 rounded-full"
                  ></motion.div>
                </div>
              ) : (
                <p className="text-sm text-et-gray/50 italic">Waiting for input...</p>
              )}
              {profile.experienceLevel && <p className="text-xs text-right text-et-gold font-medium mt-1 capitalize">{profile.experienceLevel}</p>}
            </div>

            {/* Goals */}
            <div className="space-y-2">
              <p className="text-sm text-et-gray flex items-center gap-2"><Target size={14}/> Financial Goals</p>
              <ul className="space-y-1">
                {profile.goals.length > 0 ? (
                  profile.goals.map((goal, i) => (
                    <motion.li 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      key={i} 
                      className="text-sm flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-et-green"></span>
                      {goal}
                    </motion.li>
                  ))
                ) : (
                  <p className="text-sm text-et-gray/50 italic">Waiting for input...</p>
                )}
              </ul>
            </div>
            
            {/* Content Preferences */}
            <div className="space-y-2">
              <p className="text-sm text-et-gray flex items-center gap-2"><BookOpen size={14}/> Content Preferences</p>
              <div className="flex flex-wrap gap-2">
                {profile.contentPreference.length > 0 ? (
                  profile.contentPreference.map((pref, i) => (
                    <span key={i} className="px-2 py-1 bg-et-deep text-et-white rounded text-xs border border-et-glass-border">
                      {pref}
                    </span>
                  ))
                ) : (
                  <p className="text-sm text-et-gray/50 italic">Waiting for input...</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
