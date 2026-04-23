import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2, Waves } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PLAYLIST, Song } from '../constants';

export default function MusicPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentSong = PLAYLIST[currentSongIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSongIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextSong = () => {
    setCurrentSongIndex((prev) => (prev + 1) % PLAYLIST.length);
    setProgress(0);
  };

  const prevSong = () => {
    setCurrentSongIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    nextSong();
  };

  return (
    <div className="w-full max-w-md bg-black/40 backdrop-blur-xl rounded-3xl border border-white/10 p-6 flex flex-col gap-6 shadow-2xl">
      <audio
        ref={audioRef}
        src={currentSong.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <div className="flex items-center gap-4">
        <motion.div 
          key={currentSong.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative w-24 h-24 flex-shrink-0 group"
        >
          <img 
            src={currentSong.cover} 
            alt={currentSong.title} 
            className="w-full h-full object-cover rounded-2xl border border-white/10"
          />
          <AnimatePresence>
            {isPlaying && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-2xl"
              >
                <div className="flex gap-1">
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [10, 20, 10] }}
                      transition={{ 
                        repeat: Infinity, 
                        duration: 0.6, 
                        delay: i * 0.2 
                      }}
                      className="w-1 bg-cyan-400 rounded-full"
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="flex-1 min-w-0">
          <motion.h3 
            key={currentSong.title}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-lg font-bold text-white truncate"
          >
            {currentSong.title}
          </motion.h3>
          <p className="text-sm text-cyan-500/60 font-medium truncate uppercase tracking-widest">
            {currentSong.artist}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-[10px] text-cyan-400 border border-cyan-500/20 font-bold">AI GENERATED</span>
            <span className="px-2 py-0.5 rounded-full bg-purple-500/10 text-[10px] text-purple-400 border border-purple-500/20 font-bold flex items-center gap-1">
              <Waves className="w-2.5 h-2.5" /> 48kHz
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden relative">
          <motion.div 
            className="absolute h-full bg-gradient-to-r from-cyan-500 to-purple-500 shadow-[0_0_10px_rgba(34,211,238,0.5)]"
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.1 }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-mono text-white/20 uppercase tracking-tighter">
          <span>{currentSong.id.padStart(2, '0')}</span>
          <span>{currentSong.duration}</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button className="p-2 text-white/40 hover:text-cyan-400 transition-colors">
          <Volume2 className="w-5 h-5" />
        </button>
        
        <div className="flex items-center gap-6">
          <button 
            onClick={prevSong}
            className="p-2 text-white/40 hover:text-white transition-colors"
          >
            <SkipBack className="w-6 h-6 fill-current" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
          </button>

          <button 
            onClick={nextSong}
            className="p-2 text-white/40 hover:text-white transition-colors"
          >
            <SkipForward className="w-6 h-6 fill-current" />
          </button>
        </div>

        <button className="p-2 text-white/40 hover:text-cyan-400 transition-colors">
          <Music className="w-5 h-5" />
        </button>
      </div>

      <div className="pt-4 border-t border-white/5 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
          <span className="text-[10px] text-white/30 font-bold uppercase tracking-widest font-mono">Stream: Optimal</span>
        </div>
        <span className="text-[10px] text-white/30 font-bold uppercase tracking-widest font-mono">Buffer: 98.4%</span>
      </div>
    </div>
  );
}
