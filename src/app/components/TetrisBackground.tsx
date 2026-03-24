import { motion } from 'motion/react';

interface TetrisBackgroundProps {
  theme?: 'dark' | 'light';
}

export function TetrisBackground({ theme = 'dark' }: TetrisBackgroundProps) {
  const tetrisShapes = [
    // I-piece
    [[1, 1, 1, 1]],
    // O-piece
    [
      [1, 1],
      [1, 1],
    ],
    // T-piece
    [
      [0, 1, 0],
      [1, 1, 1],
    ],
    // L-piece
    [
      [1, 0],
      [1, 0],
      [1, 1],
    ],
    // J-piece
    [
      [0, 1],
      [0, 1],
      [1, 1],
    ],
    // S-piece
    [
      [0, 1, 1],
      [1, 1, 0],
    ],
    // Z-piece
    [
      [1, 1, 0],
      [0, 1, 1],
    ],
  ];

  const colors = [
    '#00d4ff', // cyan
    '#ffff00', // yellow
    '#ff00ff', // magenta
    '#00ff9f', // green
    '#ff9500', // orange
    '#0066ff', // blue
    '#ff0044', // red
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 212, 255, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 212, 255, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '30px 30px',
          }}
        />
      </div>

      {/* Falling Tetris Blocks */}
      {[...Array(12)].map((_, i) => {
        const shape = tetrisShapes[i % tetrisShapes.length];
        const color = colors[i % colors.length];
        const blockSize = 15;
        const delay = i * 2;
        const duration = 15 + (i % 5) * 3;
        const startX = (i * 8) % 90;

        return (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${startX}%`,
              top: '-10%',
            }}
            animate={{
              y: ['0vh', '120vh'],
              rotate: [0, 90, 180, 270, 360],
            }}
            transition={{
              duration,
              repeat: Infinity,
              delay,
              ease: 'linear',
            }}
          >
            <div className="relative" style={{ opacity: theme === 'light' ? 0.15 : 0.25 }}>
              {shape.map((row, rowIndex) => (
                <div key={rowIndex} className="flex">
                  {row.map((cell, cellIndex) => (
                    <div
                      key={cellIndex}
                      className="pixel-border"
                      style={{
                        width: blockSize,
                        height: blockSize,
                        backgroundColor: cell ? color : 'transparent',
                        border: cell ? `1px solid ${color}` : 'none',
                        boxShadow: cell ? `0 0 10px ${color}` : 'none',
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
        );
      })}

      {/* Ambient glow effects */}
      <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-cyan-500/5 blur-[100px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-purple-500/5 blur-[100px] rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 bg-pink-500/5 blur-[100px] rounded-full" />

      <style>{`
        .pixel-border {
          image-rendering: pixelated;
          image-rendering: -moz-crisp-edges;
          image-rendering: crisp-edges;
        }
      `}</style>
    </div>
  );
}