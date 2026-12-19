import React, { useState, useEffect, useRef, useCallback } from 'react';

interface SnakeGameModalProps {
  onClose: () => void;
}

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const CELL_SIZE = 18; // 360x360 canvas
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 }
];

export const SnakeGameModal: React.FC<SnakeGameModalProps> = ({ onClose }) => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>('UP');
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => {
    const saved = localStorage.getItem('satyansh-snake-hi');
    return saved ? parseInt(saved, 10) : 0;
  });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const directionRef = useRef<Direction>('UP');

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  // Generate random food not on snake
  const generateFood = useCallback((currentSnake: Point[]): Point => {
    while (true) {
      const newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      const collides = currentSnake.some(
        seg => seg.x === newFood.x && seg.y === newFood.y
      );
      if (!collides) return newFood;
    }
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection('UP');
    directionRef.current = 'UP';
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setIsPaused(false);
    setScore(0);
  };

  // Handle keyboard inputs
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' || e.key === 'p' || e.key === 'P') {
        if (!isGameOver) setIsPaused(p => !p);
        return;
      }

      if (isPaused || isGameOver) return;

      const currentDir = directionRef.current;
      if ((e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') && currentDir !== 'DOWN') {
        setDirection('UP');
      } else if ((e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') && currentDir !== 'UP') {
        setDirection('DOWN');
      } else if ((e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') && currentDir !== 'RIGHT') {
        setDirection('LEFT');
      } else if ((e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') && currentDir !== 'LEFT') {
        setDirection('RIGHT');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGameOver, isPaused]);

  // Main Game Loop
  useEffect(() => {
    if (isGameOver || isPaused) return;

    // Speed increases with score
    const speed = Math.max(70, 130 - Math.floor(score / 3) * 6);

    const interval = setInterval(() => {
      setSnake((prevSnake) => {
        const head = { ...prevSnake[0] };
        const curDir = directionRef.current;

        if (curDir === 'UP') head.y -= 1;
        else if (curDir === 'DOWN') head.y += 1;
        else if (curDir === 'LEFT') head.x -= 1;
        else if (curDir === 'RIGHT') head.x += 1;

        // Wall collision
        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
          setIsGameOver(true);
          return prevSnake;
        }

        // Self collision
        if (prevSnake.some(seg => seg.x === head.x && seg.y === head.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [head, ...prevSnake];

        // Food collision
        if (head.x === food.x && head.y === food.y) {
          setScore(s => {
            const nextScore = s + 1;
            if (nextScore > highScore) {
              setHighScore(nextScore);
              localStorage.setItem('satyansh-snake-hi', nextScore.toString());
            }
            return nextScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop(); // Remove tail if not eating
        }

        return newSnake;
      });
    }, speed);

    return () => clearInterval(interval);
  }, [food, isGameOver, isPaused, score, highScore, generateFood]);

  // Render on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear Canvas
    ctx.fillStyle = '#06080d';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle CRT Grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * CELL_SIZE, 0);
      ctx.lineTo(i * CELL_SIZE, GRID_SIZE * CELL_SIZE);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i * CELL_SIZE);
      ctx.lineTo(GRID_SIZE * CELL_SIZE, i * CELL_SIZE);
      ctx.stroke();
    }

    // Draw Food (Glowing RAM Chip / CUDA Core)
    ctx.fillStyle = '#FFDE59';
    ctx.shadowColor = '#FFDE59';
    ctx.shadowBlur = 10;
    ctx.fillRect(
      food.x * CELL_SIZE + 2,
      food.y * CELL_SIZE + 2,
      CELL_SIZE - 4,
      CELL_SIZE - 4
    );

    // Food inner detail
    ctx.fillStyle = '#000000';
    ctx.fillRect(
      food.x * CELL_SIZE + 5,
      food.y * CELL_SIZE + 5,
      CELL_SIZE - 10,
      CELL_SIZE - 10
    );
    ctx.shadowBlur = 0; // reset

    // Draw Snake
    snake.forEach((seg, index) => {
      if (index === 0) {
        // Head
        ctx.fillStyle = '#28c840';
        ctx.shadowColor = '#28c840';
        ctx.shadowBlur = 8;
      } else {
        // Body
        ctx.fillStyle = index % 2 === 0 ? '#1eb836' : '#179c2d';
        ctx.shadowBlur = 0;
      }

      ctx.fillRect(
        seg.x * CELL_SIZE + 1,
        seg.y * CELL_SIZE + 1,
        CELL_SIZE - 2,
        CELL_SIZE - 2
      );

      // Cute eyes on head
      if (index === 0) {
        ctx.fillStyle = '#000000';
        ctx.shadowBlur = 0;
        ctx.fillRect(seg.x * CELL_SIZE + 4, seg.y * CELL_SIZE + 4, 3, 3);
        ctx.fillRect(seg.x * CELL_SIZE + 11, seg.y * CELL_SIZE + 4, 3, 3);
      }
    });

    ctx.shadowBlur = 0;
  }, [snake, food]);

  const ramEatenMB = score * 128;

  return (
    <div 
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in font-sans"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-lg rounded-3xl bg-[#080a0f]/95 border border-white/10 shadow-[0_30px_90px_-15px_rgba(0,0,0,0.98),_0_0_60px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden text-[#e2e8f0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* macOS Window Title Bar */}
        <div className="h-14 bg-white/[0.03] border-b border-white/[0.08] px-6 flex items-center justify-between select-none shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              <button 
                onClick={onClose}
                className="w-3.5 h-3.5 rounded-full bg-[#ff5f57] hover:brightness-110 flex items-center justify-center transition-all group"
                title="Close"
              >
                <span className="opacity-0 group-hover:opacity-100 text-[9px] text-black font-bold">✕</span>
              </button>
              <div className="w-3.5 h-3.5 rounded-full bg-[#febc2e]" />
              <div className="w-3.5 h-3.5 rounded-full bg-[#28c840]" />
            </div>
            <span className="font-mono text-xs text-white/50 tracking-wider uppercase ml-4">
              RetroSnake.app // RAM Eater 1997
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#28c840] animate-pulse" />
            <span className="font-mono text-[10px] text-[#28c840] tracking-widest uppercase font-bold">
              60 FPS
            </span>
          </div>
        </div>

        {/* Game Area */}
        <div className="p-6 flex flex-col items-center space-y-5 bg-black/30">
          {/* HUD Scoreboard */}
          <div className="w-full flex items-center justify-between font-mono px-2">
            <div>
              <span className="text-[10px] text-white/40 uppercase tracking-wider block">SCORE</span>
              <span className="text-xl font-bold text-[#FFDE59]">{score}</span>
            </div>
            <div className="text-center">
              <span className="text-[10px] text-white/40 uppercase tracking-wider block">RAM CONSUMED</span>
              <span className="text-base font-bold text-[#28c840]">{ramEatenMB} MB</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-white/40 uppercase tracking-wider block">HIGH SCORE</span>
              <span className="text-xl font-bold text-white">{highScore}</span>
            </div>
          </div>

          {/* CRT Screen Canvas Container */}
          <div className="relative rounded-2xl overflow-hidden border-2 border-white/10 shadow-[0_0_30px_rgba(40,200,64,0.15)] bg-[#06080d]">
            <canvas 
              ref={canvasRef}
              width={GRID_SIZE * CELL_SIZE}
              height={GRID_SIZE * CELL_SIZE}
              className="block"
            />

            {/* CRT Scanline Overlay */}
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px]" />

            {/* Game Over Screen */}
            {isGameOver && (
              <div className="absolute inset-0 bg-black/85 backdrop-blur-sm flex flex-col items-center justify-center p-6 space-y-4 animate-fade-in font-mono text-center">
                <span aria-hidden="true" className="material-symbols-outlined text-5xl text-[#ff5f57] animate-bounce">
                  memory
                </span>
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight uppercase">
                    OUT OF MEMORY
                  </h3>
                  <p className="text-xs text-white/50 mt-1">
                    Segmentation Fault: Snake consumed {ramEatenMB} MB RAM!
                  </p>
                </div>
                <button
                  onClick={resetGame}
                  className="px-6 py-2.5 bg-[#FFDE59] text-black font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-white transition-all shadow-[0_0_20px_rgba(255,222,89,0.4)] cursor-pointer"
                >
                  Allocate More RAM (Play Again)
                </button>
              </div>
            )}

            {/* Paused Screen */}
            {isPaused && !isGameOver && (
              <div className="absolute inset-0 bg-black/70 backdrop-blur-xs flex flex-col items-center justify-center space-y-2 font-mono">
                <span className="text-xl font-bold text-[#FFDE59] tracking-widest uppercase animate-pulse">
                  PAUSED
                </span>
                <span className="text-xs text-white/50">Press Space or P to resume</span>
              </div>
            )}
          </div>

          {/* On-screen Controls for Touch / Mouse */}
          <div className="w-full flex items-center justify-between pt-2">
            <div className="text-xs text-white/40 font-mono hidden sm:block">
              Use <span className="text-white font-bold">W A S D</span> or <span className="text-white font-bold">Arrows</span> • <span className="text-white font-bold">Space</span> to pause
            </div>

            {/* D-Pad Buttons for Mobile / Click */}
            <div className="flex items-center gap-1 mx-auto sm:mx-0">
              <button
                onClick={() => directionRef.current !== 'RIGHT' && setDirection('LEFT')}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 active:scale-95 flex items-center justify-center text-white cursor-pointer"
              >
                ◀
              </button>
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => directionRef.current !== 'DOWN' && setDirection('UP')}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 active:scale-95 flex items-center justify-center text-white cursor-pointer"
                >
                  ▲
                </button>
                <button
                  onClick={() => directionRef.current !== 'UP' && setDirection('DOWN')}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 active:scale-95 flex items-center justify-center text-white cursor-pointer"
                >
                  ▼
                </button>
              </div>
              <button
                onClick={() => directionRef.current !== 'LEFT' && setDirection('RIGHT')}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 active:scale-95 flex items-center justify-center text-white cursor-pointer"
              >
                ▶
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SnakeGameModal;
