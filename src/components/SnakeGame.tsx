import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Trophy, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);

  const directionRef = useRef(INITIAL_DIRECTION);

  const generateFood = useCallback((currentSnake: { x: number, y: number }[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood!.x && segment.y === newFood!.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (directionRef.current.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
          if (directionRef.current.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
          if (directionRef.current.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
          if (directionRef.current.x === 0) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        // Wall collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Self collision
        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => {
            const newScore = s + 10;
            if (newScore > highScore) setHighScore(newScore);
            return newScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const interval = setInterval(moveSnake, 150);
    return () => clearInterval(interval);
  }, [food, gameOver, isPaused, highScore, generateFood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const CELL_SIZE = canvas.width / GRID_SIZE;

    // Clear background
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines (subtle)
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * CELL_SIZE, 0);
      ctx.lineTo(i * CELL_SIZE, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * CELL_SIZE);
      ctx.lineTo(canvas.width, i * CELL_SIZE);
      ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#00f2fe' : '#4facfe';
      ctx.shadowBlur = isHead ? 15 : 5;
      ctx.shadowColor = isHead ? '#00f2fe' : '#4facfe';
      
      // Rounded rectangles for snake
      const padding = 2;
      ctx.beginPath();
      ctx.roundRect(
        segment.x * CELL_SIZE + padding,
        segment.y * CELL_SIZE + padding,
        CELL_SIZE - padding * 2,
        CELL_SIZE - padding * 2,
        4
      );
      ctx.fill();
    });

    // Draw food
    ctx.fillStyle = '#ff0080';
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#ff0080';
    ctx.beginPath();
    ctx.roundRect(
      food.x * CELL_SIZE + 4,
      food.y * CELL_SIZE + 4,
      CELL_SIZE - 8,
      CELL_SIZE - 8,
      10
    );
    ctx.fill();

    // Reset shadow for next draw
    ctx.shadowBlur = 0;

  }, [snake, food]);

  return (
    <div className="relative flex flex-col items-center gap-6 p-8 bg-black/40 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl">
      <div className="flex justify-between w-full items-center mb-2 px-2">
        <div className="flex flex-col">
          <span className="text-xs uppercase tracking-widest text-cyan-500/60 font-bold">Score</span>
          <span className="text-3xl font-mono text-cyan-400 font-bold tabular-nums drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-xs uppercase tracking-widest text-pink-500/60 font-bold flex items-center gap-1">
            <Trophy className="w-3 h-3" /> High Score
          </span>
          <span className="text-xl font-mono text-pink-400 font-bold tabular-nums">
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      <div className="relative group">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="rounded-xl border-2 border-white/5 shadow-[0_0_30px_rgba(0,0,0,0.5)] transition-all duration-500 group-hover:border-cyan-500/30"
          onClick={() => isPaused && !gameOver && setIsPaused(false)}
        />
        
        <AnimatePresence>
          {(isPaused || gameOver) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm rounded-xl cursor-pointer"
              onClick={gameOver ? resetGame : () => setIsPaused(false)}
            >
              <div className="text-center p-8">
                {gameOver ? (
                  <motion.div
                    initial={{ y: 20 }}
                    animate={{ y: 0 }}
                    className="space-y-4"
                  >
                    <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-pink-500 uppercase tracking-tighter">
                      System Failure
                    </h2>
                    <p className="text-white/60 text-sm font-medium">Final Score: {score}</p>
                    <button
                      className="mt-4 px-8 py-3 bg-white text-black font-bold rounded-lg flex items-center gap-2 mx-auto hover:bg-cyan-400 transition-colors"
                      onClick={resetGame}
                    >
                      <RotateCcw className="w-4 h-4" /> REBOOT
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="space-y-4"
                  >
                    <h2 className="text-2xl font-bold text-cyan-400 uppercase tracking-[0.2em]">
                      Ready to Link?
                    </h2>
                    <p className="text-white/40 text-xs font-mono">CLICK TO INITIATE SEQUENCE</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-4 gap-4 w-full text-[10px] text-white/30 uppercase font-bold text-center">
        <div className="p-2 border border-white/5 rounded backdrop-blur">WASD / ARROWS TO MOVE</div>
        <div className="p-2 border border-white/5 rounded backdrop-blur underline decoration-cyan-500">CYAN = YOU</div>
        <div className="p-2 border border-white/5 rounded backdrop-blur underline decoration-pink-500">PINK = ENERGY</div>
        <div className="p-2 border border-white/5 rounded backdrop-blur">DON'T HIT WALLS</div>
      </div>
    </div>
  );
}
