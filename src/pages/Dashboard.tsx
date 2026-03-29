import React from 'react';
import { motion } from 'motion/react';
import { useProfile } from '../context/ProfileContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp, TrendingDown, BookOpen, Calendar, GraduationCap, ArrowRight, Calculator, Shield, Landmark, Wallet, Activity, FileText, Terminal, Globe, Zap, BarChart2, Briefcase } from 'lucide-react';

export default function Dashboard() {
  const { profile } = useProfile();

  const indices = [
    { name: 'NIFTY 50', value: '22,453.20', change: '+124.50', pct: '+0.56%', isUp: true },
    { name: 'SENSEX', value: '73,892.15', change: '+384.10', pct: '+0.52%', isUp: true },
    { name: 'BANKNIFTY', value: '47,920.45', change: '-112.30', pct: '-0.23%', isUp: false },
    { name: 'NASDAQ', value: '16,340.80', change: '+210.40', pct: '+1.30%', isUp: true },
  ];

  const liveNews = [
    { time: '13:42', source: 'ET NOW', headline: 'RBI keeps repo rate unchanged at 6.5% for 7th consecutive time', impact: 'HIGH' },
    { time: '13:38', source: 'REUTERS', headline: 'Oil prices surge past $85/bbl amid Middle East tensions', impact: 'HIGH' },
    { time: '13:15', source: 'BLOOMBERG', headline: 'Tech stocks rally as AI chip demand forecasts beat estimates', impact: 'MED' },
    { time: '12:50', source: 'ET MARKETS', headline: 'FIIs net buyers of ₹2,450 Cr in Indian equities today', impact: 'MED' },
    { time: '12:30', source: 'PTI', headline: 'India GDP growth projected at 7.2% for FY25 by World Bank', impact: 'HIGH' },
    { time: '12:10', source: 'DOW JONES', headline: 'US Inflation data prints slightly hotter than expected', impact: 'HIGH' },
  ];

  const portfolioStocks = profile.portfolio?.stocks?.length > 0 ? profile.portfolio.stocks : [
    { symbol: 'RELIANCE', shares: 100, avgPrice: 2400, currentPrice: 2950 },
    { symbol: 'HDFCBANK', shares: 250, avgPrice: 1500, currentPrice: 1450 },
    { symbol: 'TCS', shares: 50, avgPrice: 3200, currentPrice: 4100 },
  ];

  const portfolioMutualFunds = profile.portfolio?.mutualFunds || [];
  const portfolioCash = profile.portfolio?.cash || 0;

  const totalStocksValue = portfolioStocks.reduce((acc, stock) => acc + (stock.shares * stock.currentPrice), 0);
  const totalStocksInvested = portfolioStocks.reduce((acc, stock) => acc + (stock.shares * stock.avgPrice), 0);
  
  const totalMutualFundsValue = portfolioMutualFunds.reduce((acc, fund) => acc + (fund.units * fund.nav), 0);
  const totalMutualFundsInvested = portfolioMutualFunds.reduce((acc, fund) => acc + (fund.units * fund.nav), 0); // Assuming NAV is current, need avg NAV for true P&L, using current for now

  const totalPortfolioValue = totalStocksValue + totalMutualFundsValue + portfolioCash;
  const totalInvested = totalStocksInvested + totalMutualFundsInvested + portfolioCash;
  const totalPnl = totalPortfolioValue - totalInvested;
  const pnlPct = totalInvested > 0 ? (totalPnl / totalInvested) * 100 : 0;

  return (
    <div className="p-2 md:p-4 max-w-[1600px] mx-auto space-y-4 font-mono text-sm">
      {/* Terminal Header */}
      <div className="flex items-center justify-between border-b border-et-glass-border pb-2 bg-et-navy/80 p-3 rounded-t-lg">
        <div className="flex items-center gap-3">
          <Terminal className="text-et-red" size={20} />
          <h1 className="font-bold text-et-white tracking-widest uppercase">ET AI Terminal <span className="text-et-gray text-xs ml-2">v2.4.1</span></h1>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2 text-et-green">
            <span className="w-2 h-2 rounded-full bg-et-green animate-pulse"></span>
            <span>MARKET OPEN</span>
          </div>
          <span className="text-et-gray hidden sm:inline">{new Date().toUTCString()}</span>
        </div>
      </div>

      {/* Indices Ticker */}
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {indices.map((idx, i) => (
          <div key={i} className="flex-shrink-0 flex items-center gap-3 bg-et-deep px-4 py-2 rounded border border-et-glass-border">
            <span className="font-bold text-et-white">{idx.name}</span>
            <span className="text-et-gray">{idx.value}</span>
            <span className={`flex items-center gap-1 ${idx.isUp ? 'text-et-green' : 'text-et-signal'}`}>
              {idx.isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              {idx.change} ({idx.pct})
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* Left Column: Portfolio & Analytics (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Portfolio Overview */}
          <div className="bg-[#0a0f16] border border-et-glass-border rounded p-4">
            <div className="flex justify-between items-center mb-4 border-b border-et-glass-border pb-2">
              <h2 className="text-et-gold font-bold uppercase flex items-center gap-2"><Briefcase size={16}/> Portfolio Overview</h2>
              <span className="text-et-gray text-xs">ID: {profile.role || 'GUEST_USER'}</span>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              <div>
                <p className="text-et-gray text-xs mb-1">NET ASSET VALUE</p>
                <p className="text-xl text-et-white font-bold">₹{totalPortfolioValue.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-et-gray text-xs mb-1">INVESTED</p>
                <p className="text-lg text-et-white">₹{totalInvested.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-et-gray text-xs mb-1">TOTAL P&L</p>
                <p className={`text-lg font-bold ${totalPnl >= 0 ? 'text-et-green' : 'text-et-signal'}`}>
                  {totalPnl >= 0 ? '+' : ''}₹{totalPnl.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-et-gray text-xs mb-1">P&L %</p>
                <p className={`text-lg font-bold ${pnlPct >= 0 ? 'text-et-green' : 'text-et-signal'}`}>
                  {pnlPct >= 0 ? '+' : ''}{pnlPct.toFixed(2)}%
                </p>
              </div>
            </div>

            <table className="w-full text-left text-xs mb-6">
              <thead>
                <tr className="text-et-gray border-b border-et-glass-border">
                  <th className="pb-2 font-normal">SYMBOL</th>
                  <th className="pb-2 font-normal text-right">SHARES</th>
                  <th className="pb-2 font-normal text-right">AVG PRICE</th>
                  <th className="pb-2 font-normal text-right">LTP</th>
                  <th className="pb-2 font-normal text-right">VALUE</th>
                  <th className="pb-2 font-normal text-right">P&L</th>
                </tr>
              </thead>
              <tbody>
                {portfolioStocks.map((stock, i) => {
                  const value = stock.shares * stock.currentPrice;
                  const pnl = value - (stock.shares * stock.avgPrice);
                  const isPositive = pnl >= 0;
                  return (
                    <tr key={i} className="border-b border-et-glass-border/50 hover:bg-et-rich/50 transition-colors">
                      <td className="py-3 text-et-white font-bold">{stock.symbol}</td>
                      <td className="py-3 text-right text-et-gray">{stock.shares}</td>
                      <td className="py-3 text-right text-et-gray">₹{stock.avgPrice.toLocaleString()}</td>
                      <td className="py-3 text-right text-et-white">₹{stock.currentPrice.toLocaleString()}</td>
                      <td className="py-3 text-right text-et-white">₹{value.toLocaleString()}</td>
                      <td className={`py-3 text-right font-bold ${isPositive ? 'text-et-green' : 'text-et-signal'}`}>
                        {isPositive ? '+' : ''}₹{pnl.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {profile.portfolio?.mutualFunds?.length > 0 && (
              <>
                <h3 className="text-et-gray text-xs font-bold mb-2 uppercase">Mutual Funds</h3>
                <table className="w-full text-left text-xs mb-6">
                  <thead>
                    <tr className="text-et-gray border-b border-et-glass-border">
                      <th className="pb-2 font-normal">FUND NAME</th>
                      <th className="pb-2 font-normal text-right">UNITS</th>
                      <th className="pb-2 font-normal text-right">NAV</th>
                      <th className="pb-2 font-normal text-right">VALUE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {profile.portfolio.mutualFunds.map((fund, i) => {
                      const value = fund.units * fund.nav;
                      return (
                        <tr key={i} className="border-b border-et-glass-border/50 hover:bg-et-rich/50 transition-colors">
                          <td className="py-3 text-et-white font-bold">{fund.name}</td>
                          <td className="py-3 text-right text-et-gray">{fund.units.toLocaleString()}</td>
                          <td className="py-3 text-right text-et-white">₹{fund.nav.toLocaleString()}</td>
                          <td className="py-3 text-right text-et-white">₹{value.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </>
            )}

            {profile.portfolio?.cash !== undefined && (
              <div className="flex justify-between items-center pt-4 border-t border-et-glass-border">
                <span className="text-et-gray text-xs font-bold uppercase">Available Cash</span>
                <span className="text-et-white font-bold text-sm">₹{profile.portfolio.cash.toLocaleString()}</span>
              </div>
            )}
          </div>

          {/* AI Analysis Module */}
          <div className="bg-[#0a0f16] border border-et-glass-border rounded p-4">
            <div className="flex justify-between items-center mb-4 border-b border-et-glass-border pb-2">
              <h2 className="text-et-red font-bold uppercase flex items-center gap-2"><Zap size={16}/> AI Portfolio Analysis</h2>
            </div>
            <div className="space-y-3 text-sm text-et-gray">
              <p><span className="text-et-white font-bold">Risk Assessment:</span> {profile.riskTolerance || 'Moderate'}. Portfolio beta is currently 1.12, slightly above market average driven by Tech exposure.</p>
              <p><span className="text-et-white font-bold">Sector Allocation:</span> Heavy concentration in Technology (45%) and Financials (35%). Consider diversifying into FMCG or Pharma to hedge against rate hikes.</p>
              <p><span className="text-et-white font-bold">Actionable Insight:</span> HDFCBANK is currently trading near its 52-week low support zone. Based on your 'Wealth Preservation' goal, accumulating here offers a favorable risk-reward ratio.</p>
            </div>
          </div>

        </div>

        {/* Right Column: Live News & Terminal Feed (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Live News Feed */}
          <div className="bg-[#0a0f16] border border-et-glass-border rounded p-4 h-full flex flex-col">
            <div className="flex justify-between items-center mb-4 border-b border-et-glass-border pb-2">
              <h2 className="text-et-white font-bold uppercase flex items-center gap-2"><Globe size={16}/> Live Global Feed</h2>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-et-red/20 text-et-red text-[10px] rounded">ALL</span>
                <span className="px-2 py-1 bg-et-deep text-et-gray text-[10px] rounded cursor-pointer hover:text-et-white">PORTFOLIO</span>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-0">
              {liveNews.map((news, i) => (
                <div key={i} className="py-3 border-b border-et-glass-border/50 hover:bg-et-rich/30 cursor-pointer group">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-et-gold text-xs">{news.time}</span>
                    <span className="text-et-gray text-[10px] bg-et-deep px-1 rounded">{news.source}</span>
                    {news.impact === 'HIGH' && <span className="text-et-red text-[10px] border border-et-red px-1 rounded animate-pulse">HIGH IMPACT</span>}
                  </div>
                  <p className="text-et-white group-hover:text-et-red transition-colors text-sm leading-snug">{news.headline}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-4 pt-4 border-t border-et-glass-border">
              <div className="flex items-center gap-2 text-et-gray text-xs">
                <Terminal size={14} />
                <input 
                  type="text" 
                  placeholder="Query news database (e.g., /search HDFCBANK)" 
                  className="bg-transparent border-none outline-none w-full text-et-white placeholder-et-gray/50"
                  readOnly
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
