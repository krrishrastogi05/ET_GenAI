import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Calculator, PieChart, Shield, TrendingUp, FileText, X } from 'lucide-react';
import { GoogleGenAI, Type } from '@google/genai';
import Markdown from 'react-markdown';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
}

export default function FinancialNavigator() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'ai',
      content: "Welcome to your Financial Life Navigator. I'm here to provide deep, personalized financial guidance. What would you like to explore today?",
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<any>(null);

  const starters = [
    "Analyze my portfolio gaps",
    "Help me plan for retirement",
    "What insurance do I need?",
    "Compare mutual funds for me",
    "Tax-saving strategies for FY2026"
  ];

  const tools = [
    { id: 'sip', icon: Calculator, label: 'SIP Calculator' },
    { id: 'emi', icon: PieChart, label: 'EMI Calculator' },
    { id: 'tax', icon: FileText, label: 'Tax Calculator' },
    { id: 'goal', icon: TrendingUp, label: 'Goal Planner' },
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const openCalculatorTool = {
      name: 'openCalculator',
      description: 'Opens a financial calculator for the user based on their query context.',
      parameters: {
        type: Type.OBJECT,
        properties: {
          type: {
            type: Type.STRING,
            description: 'The type of calculator to open. Options: sip, emi, tax, goal',
          }
        },
        required: ['type']
      }
    };

    chatSessionRef.current = ai.chats.create({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: `You are a highly knowledgeable, premium financial advisor for The Economic Times.
        Provide deep, accurate, and actionable financial guidance.
        Format your responses beautifully using Markdown (bullet points, bold text for emphasis).
        Keep responses concise but highly informative.
        If a user asks to calculate something (like an EMI, SIP projection, taxes, or a financial goal), ALWAYS use the openCalculator tool to open the relevant calculator for them in the UI. Make sure you also provide a short conversational response acknowledging that you're opening it.
        If asked about specific Indian tax laws or mutual funds, provide realistic, up-to-date context as of 2025/2026.`,
        tools: [{ functionDeclarations: [openCalculatorTool] }]
      }
    });
  }, []);

  const handleSend = async (text: string = input) => {
    if (!text.trim() || isTyping) return;

    setInput('');
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: text }]);
    setIsTyping(true);

    try {
      const response = await chatSessionRef.current.sendMessage({ message: text });
      
      if (response.functionCalls && response.functionCalls.length > 0) {
        let aiTextResponse = response.text || '';
        let toolResponses = [];
        
        for (const call of response.functionCalls) {
          if (call.name === 'openCalculator') {
            const type = call.args.type;
            setActiveTool(type);
            toolResponses.push({
              functionResponse: {
                name: 'openCalculator',
                response: { success: true, message: `Opened calculator type: ${type}` }
              }
            });
            if (!aiTextResponse) {
              aiTextResponse = `I'll open the ${type.toUpperCase()} calculator for you right away.`;
            }
          }
        }
        
        setMessages(prev => [...prev, { id: Date.now().toString(), role: 'ai', content: aiTextResponse }]);
        
        // Let the model know the tool call succeeded
        if (toolResponses.length > 0) {
          await chatSessionRef.current.sendMessage(toolResponses);
        }
      } else {
        setMessages(prev => [...prev, { id: Date.now().toString(), role: 'ai', content: response.text || "I'm here to help with your financial planning." }]);
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'ai', content: "I encountered an error processing your financial query. Please try again." }]);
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

  return (
    <div className="flex flex-col h-full w-full max-w-5xl mx-auto p-4 md:p-8 relative">
      
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-serif text-3xl font-bold text-et-white">Financial Life Navigator</h1>
        <p className="text-et-gray mt-1">Deep financial guidance powered by Gemini AI</p>
      </div>

      {/* Chat Area */}
      <div className="flex-1 glass-card flex flex-col overflow-hidden mb-6 relative">
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] md:max-w-[75%] p-5 rounded-2xl ${
                    msg.role === 'user'
                      ? 'bg-et-rich/50 border border-et-red/50 text-et-white rounded-tr-sm'
                      : 'bg-et-deep border border-et-glass-border text-et-white rounded-tl-sm shadow-xl'
                  }`}
                >
                  <div className="prose prose-invert prose-sm max-w-none">
                    <Markdown>{msg.content}</Markdown>
                  </div>
                </div>
              </motion.div>
            ))}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="bg-et-deep p-5 rounded-2xl rounded-tl-sm flex gap-1 items-center h-14 border border-et-glass-border">
                  <div className="w-2 h-2 bg-et-gray rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-et-gray rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-et-gray rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Starters */}
        {messages.length === 1 && (
          <div className="px-4 md:px-8 pb-4 flex flex-wrap gap-2">
            {starters.map((starter, i) => (
              <button
                key={i}
                onClick={() => handleSend(starter)}
                className="px-4 py-2 rounded-full bg-et-glass border border-et-glass-border text-sm text-et-gray hover:text-et-white hover:border-et-red hover:bg-et-red/10 transition-all"
              >
                {starter}
              </button>
            ))}
          </div>
        )}

        {/* Input Area */}
        <div className="p-4 bg-et-navy/50 border-t border-et-glass-border">
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about investments, taxes, retirement..."
              className="w-full bg-et-deep border border-et-glass-border rounded-xl py-4 pl-6 pr-16 text-et-white focus:outline-none focus:border-et-red transition-colors shadow-inner"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || isTyping}
              className="absolute right-2 p-2.5 bg-et-red hover:bg-et-warm-red disabled:bg-et-gray/50 text-white rounded-lg transition-colors"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Tools Toolbar */}
      <div className="glass-card p-4 flex items-center justify-between overflow-x-auto gap-4 scrollbar-hide">
        <div className="text-sm font-serif font-bold text-et-gray whitespace-nowrap pl-2">
          Financial Tools
        </div>
        <div className="flex items-center gap-3">
          {tools.map(tool => (
            <button
              key={tool.id}
              onClick={() => setActiveTool(tool.id)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-et-deep hover:bg-et-rich border border-et-glass-border transition-colors whitespace-nowrap"
            >
              <tool.icon size={16} className="text-et-gold" />
              <span className="text-sm font-medium">{tool.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Simple Modal for Tools */}
      <AnimatePresence>
        {activeTool && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-et-navy border border-et-glass-border rounded-2xl p-6 w-full max-w-md shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif text-xl font-bold flex items-center gap-2">
                  <Calculator className="text-et-gold" /> 
                  {tools.find(t => t.id === activeTool)?.label}
                </h3>
                <button onClick={() => setActiveTool(null)} className="text-et-gray hover:text-et-white">
                  <X size={20} />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-et-gray mb-1">Investment Amount (₹)</label>
                  <input type="number" placeholder="10000" className="w-full bg-et-deep border border-et-glass-border rounded-lg p-3 text-et-white focus:border-et-red outline-none" />
                </div>
                <div>
                  <label className="block text-xs text-et-gray mb-1">Expected Return (%)</label>
                  <input type="number" placeholder="12" className="w-full bg-et-deep border border-et-glass-border rounded-lg p-3 text-et-white focus:border-et-red outline-none" />
                </div>
                <div>
                  <label className="block text-xs text-et-gray mb-1">Time Period (Years)</label>
                  <input type="number" placeholder="10" className="w-full bg-et-deep border border-et-glass-border rounded-lg p-3 text-et-white focus:border-et-red outline-none" />
                </div>
                
                <button className="w-full py-3 mt-4 bg-et-red hover:bg-et-warm-red text-white font-bold rounded-lg transition-colors">
                  Calculate
                </button>
                
                <div className="mt-4 p-4 bg-et-deep rounded-lg border border-et-glass-border text-center">
                  <p className="text-xs text-et-gray mb-1">Estimated Wealth</p>
                  <p className="font-serif text-2xl font-bold text-et-green">₹23,23,391</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
