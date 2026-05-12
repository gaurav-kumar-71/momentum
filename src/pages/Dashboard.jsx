import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Target, Flame, ListTodo, Activity, Send } from 'lucide-react';
import useStore from '../store/useStore';
import { useHabits } from '../hooks/useHabits';
import ProgressRing from '../components/ui/ProgressRing';
import StatCard from '../components/ui/StatCard';
import HabitList from '../components/habits/HabitList';
import MiniHeatmap from '../components/charts/MiniHeatmap';
import { getTodayStr } from '../utils/dateUtils';
import { askGemini } from '../utils/geminiAI';

const QUOTES = [
  "Small daily improvements are the key to staggering long-term results.",
  "Success is the product of daily habits—not once-in-a-lifetime transformations.",
  "You do not rise to the level of your goals. You fall to the level of your systems.",
  "Every action you take is a vote for the type of person you wish to become.",
  "Motivation is what gets you started. Habit is what keeps you going.",
  "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
  "The secret of your future is hidden in your daily routine."
];

export default function Dashboard() {
  const { settings } = useStore();
  const { todayHabits, todayProgress, totalHabits, habits } = useHabits();
  const [quote] = useState(() => QUOTES[new Date().getDay()]);
  
  const [aiMessage, setAiMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatHistory, setChatHistory] = useState([
    { role: 'ai', content: `Hey ${settings.userName || 'there'}! Ready to build some momentum today?` }
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isTyping]);

  const bestStreak = Math.max(0, ...habits.map(h => h.streak));
  const avgCompletion = habits.length > 0 
    ? Math.round(habits.reduce((acc, h) => acc + h.completionRate, 0) / habits.length)
    : 0;

  const handleAskAI = async (e) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;
    
    const userMsg = input;
    setInput('');
    setChatHistory(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    const context = {
      todayProgress,
      bestStreak,
      totalHabits,
      userName: settings.userName
    };

    const reply = await askGemini(userMsg, context, settings.geminiApiKey);
    
    setIsTyping(false);
    setChatHistory(prev => [...prev, { role: 'ai', content: reply }]);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="space-y-6 md:space-y-8"
    >
      <header className="mb-6">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-white mb-2">
          Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}, {settings.userName || 'Champion'} ⚡
        </h1>
        <p className="text-warm-200 text-sm md:text-base italic">"{quote}"</p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <StatCard label="Today" value={todayProgress} subtext="Completion" color="#ff6b35" icon={Target} />
        <StatCard label="Best Streak" value={bestStreak} subtext="Days in a row" color="#fbbf24" icon={Flame} />
        <StatCard label="Total Habits" value={totalHabits} subtext="Active routines" color="#c084fc" icon={ListTodo} />
        <StatCard label="30D Average" value={avgCompletion} subtext="Overall rate" color="#4ade80" icon={Activity} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="glass-card p-6 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <ProgressRing percentage={todayProgress} size={140} strokeWidth={10} color="#ff6b35" />
            </div>
            <div className="flex-1 w-full text-center md:text-left">
              <h3 className="text-xl font-heading font-bold text-white mb-2">Today's Focus</h3>
              <p className="text-warm-200 mb-4 text-sm">
                You have {todayHabits.length} habits scheduled for today. 
                Keep the momentum going!
              </p>
              <MiniHeatmap />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-heading font-bold text-white mb-4">Up Next</h3>
            <HabitList habits={todayHabits} dateStr={getTodayStr()} emptyMessage="No habits scheduled for today. Time to relax!" />
          </div>
        </div>

        <div className="md:col-span-1">
          <div className="glass-card flex flex-col h-[500px] border-accent-orchid/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-orchid to-accent-primary" />
            
            <div className="p-4 border-b border-white/5 flex items-center gap-2">
              <div className="relative">
                <Sparkles className="text-accent-orchid" size={20} />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent-primary rounded-full animate-pulse" />
              </div>
              <h3 className="font-heading font-bold text-white">AI Coach</h3>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto custom-scrollbar flex flex-col gap-4">
              {chatHistory.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl p-3 text-sm ${
                    msg.role === 'user' 
                      ? 'bg-accent-primary text-white rounded-br-sm' 
                      : 'bg-white/5 text-warm-100 rounded-bl-sm border border-white/5'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 text-warm-100 rounded-2xl rounded-bl-sm p-3 border border-white/5 flex gap-1">
                    <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1.5 h-1.5 bg-warm-300 rounded-full" />
                    <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-warm-300 rounded-full" />
                    <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-warm-300 rounded-full" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleAskAI} className="p-3 border-t border-white/5 bg-black/20">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={settings.geminiApiKey ? "Ask for advice..." : "Add API key in settings..."}
                  disabled={!settings.geminiApiKey || isTyping}
                  className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-4 pr-10 text-sm text-white focus:outline-none focus:border-accent-orchid disabled:opacity-50"
                />
                <button 
                  type="submit" 
                  disabled={!settings.geminiApiKey || isTyping || !input.trim()}
                  className="absolute right-1 w-8 h-8 rounded-full bg-accent-orchid text-white flex items-center justify-center disabled:opacity-50 hover:bg-[#a855f7] transition-colors"
                >
                  <Send size={14} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
