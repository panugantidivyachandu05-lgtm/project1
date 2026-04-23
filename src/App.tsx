import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import Background from './components/Background';
import { Terminal, Shield, Cpu, Wifi } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen text-white font-sans selection:bg-cyan-500 selection:text-black">
      <Background />
      
      {/* Top Navigation Rail */}
      <nav className="fixed top-0 left-0 right-0 h-16 border-b border-white/5 bg-black/20 backdrop-blur-md z-50 flex items-center justify-between px-8">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.4)]">
              <Terminal className="w-5 h-5 text-black" />
            </div>
            <span className="font-black text-xl tracking-tighter uppercase italic">
              Neon<span className="text-cyan-400">Snake</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-1 h-3 bg-cyan-500/30 rounded-full" />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="hidden lg:flex items-center gap-6 text-[10px] uppercase tracking-widest font-bold text-white/40">
            <div className="flex items-center gap-2">
              <Shield className="w-3 h-3 text-green-500" />
              <span>Firewall: Active</span>
            </div>
            <div className="flex items-center gap-2">
              <Cpu className="w-3 h-3 text-cyan-500" />
              <span>Core: Stable</span>
            </div>
            <div className="flex items-center gap-2">
              <Wifi className="w-3 h-3 text-blue-500" />
              <span>Sync: 12ms</span>
            </div>
          </div>
          
          <div className="h-6 w-px bg-white/10" />
          
          <button className="text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all">
            Auth Service
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="container mx-auto pt-32 pb-20 px-4 flex flex-col lg:flex-row items-center justify-center gap-12">
        {/* Left Side: Game System */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex-shrink-0"
        >
          <SnakeGame />
        </motion.div>

        {/* Right Side: Media Control */}
        <div className="flex flex-col gap-8 w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <MusicPlayer />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="p-6 bg-black/40 backdrop-blur-xl rounded-3xl border border-white/10"
          >
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-4">Tactical Log</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-[11px] font-mono">
                <span className="text-cyan-500/80 underline decoration-cyan-500/20 underline-offset-4">CONNECTION_ESTABLISHED</span>
                <span className="text-white/20">02:44:17</span>
              </div>
              <div className="flex justify-between items-center text-[11px] font-mono">
                <span className="text-purple-500/80">NEURAL_DECODER_READY</span>
                <span className="text-white/20">02:44:18</span>
              </div>
              <div className="flex justify-between items-center text-[11px] font-mono">
                <span className="text-pink-500/80">SNAKE_CORE_INITIALIZED</span>
                <span className="text-white/20">02:44:19</span>
              </div>
              <div className="flex justify-between items-center text-[11px] font-mono animate-pulse">
                <span className="text-yellow-500/80 italic">WAITING_FOR_INPUT...</span>
                <span className="text-white/20">NOW</span>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Fixed Sidebar Label */}
      <div className="fixed left-6 bottom-32 hidden xl:block">
        <span className="[writing-mode:vertical-rl] text-[10px] font-black uppercase tracking-[0.5em] text-white/10 select-none">
          NEON GENESIS SYSTEM v1.0.42
        </span>
      </div>

      <div className="fixed right-6 bottom-32 hidden xl:block">
        <span className="[writing-mode:vertical-rl] text-[10px] font-black uppercase tracking-[0.5em] text-white/10 select-none">
          CYBERNETIC_INTERFACE_SECURE
        </span>
      </div>
    </div>
  );
}
