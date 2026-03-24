import { motion } from 'motion/react';

interface TitleScreenProps {
  onStart: () => void;
}

export function TitleScreen({ onStart }: TitleScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-[#0a0e27] flex flex-col items-center justify-center z-40 overflow-hidden"
    >
      {/* Background Tetris Blocks */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-12 h-12 ${getTetrisColor(i)}`}
            style={{
              left: `${(i * 15) % 100}%`,
              top: `-10%`,
            }}
            animate={{
              y: ['0vh', '110vh'],
              rotate: [0, 90, 180, 270, 360],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              delay: i * 1.5,
              ease: 'linear',
            }}
          >
            <div className="w-full h-full pixel-border border-2 border-white/30" />
          </motion.div>
        ))}
      </div>

      <div className="text-center space-y-12 z-10 px-4">
        {/* Title */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="space-y-6"
        >
          <div className="text-4xl md:text-6xl font-['Press_Start_2P'] text-transparent bg-clip-text bg-gradient-to-r from-[#00ff9f] via-[#00d4ff] to-[#ff00ff] neon-glow mb-4">
            WELCOME TO
          </div>
          <div className="text-5xl md:text-7xl font-['Press_Start_2P'] text-transparent bg-clip-text bg-gradient-to-r from-[#ff00ff] via-[#00d4ff] to-[#00ff9f] neon-glow-pink">
            ME
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-[#00ff9f] font-['Press_Start_2P'] text-lg md:text-2xl"
        >
          KWEON HYEOKJUN
        </motion.div>

        {/* Press Start Button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 1.5 }}
          onClick={onStart}
          className="text-xl md:text-2xl font-['Press_Start_2P'] text-white mt-16 cursor-pointer hover:scale-110 transition-transform pixel-shadow"
        >
          [ PRESS START ]
        </motion.button>

        {/* Decorative Elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="flex justify-center gap-4 mt-8"
        >
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="w-3 h-3 bg-[#00ff9f] pixel-border"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [1, 0.5, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>
      </div>

      <style>{`
        .pixel-border {
          image-rendering: pixelated;
          image-rendering: -moz-crisp-edges;
          image-rendering: crisp-edges;
        }

        .pixel-shadow {
          text-shadow: 4px 4px 0px rgba(0, 0, 0, 0.8);
        }

        .neon-glow {
          filter: drop-shadow(0 0 10px #00ff9f) drop-shadow(0 0 20px #00d4ff);
        }

        .neon-glow-pink {
          filter: drop-shadow(0 0 10px #ff00ff) drop-shadow(0 0 20px #ff00ff);
        }

        .neon-glow-cyan {
          filter: drop-shadow(0 0 10px #00d4ff) drop-shadow(0 0 20px #00d4ff);
        }
      `}</style>
    </motion.div>
  );
}

function getTetrisColor(index: number): string {
  const colors = [
    'bg-cyan-400',
    'bg-blue-500',
    'bg-orange-500',
    'bg-yellow-400',
    'bg-green-500',
    'bg-purple-500',
    'bg-red-500',
    'bg-pink-500',
  ];
  return colors[index % colors.length];
}