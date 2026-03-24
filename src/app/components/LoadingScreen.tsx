import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-[#0a0e27] flex flex-col items-center justify-center z-50"
    >
      <div className="text-center space-y-8 px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-cyan-400 font-['Press_Start_2P'] text-sm md:text-base mb-8"
        >
          BLOCK_JOURNEY
        </motion.div>

        <div className="space-y-4">
          <div className="text-[#00ff9f] font-['Press_Start_2P'] text-xs glitch-text">
            Loading Assets...
          </div>

          <div className="w-64 md:w-96 h-8 bg-[#1a1f3a] border-4 border-[#00ff9f] relative pixel-border">
            <motion.div
              className="h-full bg-gradient-to-r from-[#00ff9f] via-[#00d4ff] to-[#ff00ff]"
              style={{ width: `${progress}%` }}
              initial={{ width: 0 }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-['Press_Start_2P'] text-xs pixel-shadow">
                  {progress}%
                </span>
              </div>
            </motion.div>
          </div>

          <motion.div
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="text-[#ff00ff] font-['Press_Start_2P'] text-xs mt-4"
          >
            {progress < 100 ? '[ INITIALIZING ]' : '[ READY ]'}
          </motion.div>
        </div>
      </div>

      <style>{`
        .pixel-border {
          image-rendering: pixelated;
          image-rendering: -moz-crisp-edges;
          image-rendering: crisp-edges;
        }
        
        .pixel-shadow {
          text-shadow: 2px 2px 0px rgba(0, 0, 0, 0.5);
        }

        .glitch-text {
          animation: glitch 2s infinite;
        }

        @keyframes glitch {
          0%, 90%, 100% {
            transform: translate(0);
          }
          92% {
            transform: translate(-2px, 2px);
          }
          94% {
            transform: translate(2px, -2px);
          }
          96% {
            transform: translate(-2px, -2px);
          }
          98% {
            transform: translate(2px, 2px);
          }
        }
      `}</style>
    </motion.div>
  );
}
