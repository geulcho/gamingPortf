import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ClickerGameProps {
  onGolden: () => void;
}

export function ClickerGame({ onGolden }: ClickerGameProps) {
  const [clicks, setClicks] = useState(0);
  const [message, setMessage] = useState('Click me!');
  const [showMessage, setShowMessage] = useState(false);

  const messages = [
    "좋아요! 계속!",
    "오! 잘하고 있어요!",
    "대단해요!",
    "멈추지 마세요!",
    "거의 다 왔어요!",
    "열심히네요!",
    "와! 집중력!",
    "거의 다!",
    "마지막 스퍼트!",
    "🎉 축하합니다! 황금 달성! 🎉"
  ];

  const handleClick = () => {
    const newClicks = clicks + 1;
    setClicks(newClicks);

    if (newClicks % 10 === 0 && newClicks <= 100) {
      const messageIndex = Math.floor(newClicks / 10) - 1;
      setMessage(messages[messageIndex]);
      setShowMessage(true);
      setTimeout(() => setShowMessage(false), 2000);

      if (newClicks === 100) {
        onGolden();
      }
    }
  };

  const isGolden = clicks >= 100;
  const progress = Math.min((clicks / 100) * 100, 100);

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleClick}
        className={`w-32 h-32 rounded-lg border-4 pixel-border flex flex-col items-center justify-center transition-all duration-300 ${
          isGolden
            ? 'bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 border-yellow-300'
            : 'bg-gradient-to-br from-cyan-400 to-purple-600 border-cyan-400'
        }`}
        style={{
          boxShadow: isGolden ? '0 0 30px #ffd700' : '0 0 20px #00d4ff',
        }}
      >
        <div className="text-6xl mb-2">
          {isGolden ? '🏆' : '🎮'}
        </div>
        <div className="text-white font-['Press_Start_2P'] text-[8px] text-center leading-tight">
          {clicks}/100
        </div>
      </motion.button>

      {/* Progress bar */}
      <div className="mt-2 w-32 h-2 bg-gray-700 border border-cyan-400 pixel-border overflow-hidden">
        <motion.div
          className={`h-full ${isGolden ? 'bg-yellow-400' : 'bg-cyan-400'}`}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <motion.div 
        className="text-center text-cyan-400 font-['Press_Start_2P'] text-[8px] mt-2"
        animate={{ 
          y: [0, -5, 0],
          opacity: [0.7, 1, 0.7]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        (click me!)
      </motion.div>

      {/* Message popup */}
      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="absolute -top-16 left-1/2 -translate-x-1/2 bg-[#0a0e27] border-2 border-yellow-400 px-4 py-2 pixel-border whitespace-nowrap z-50"
            style={{ boxShadow: '0 0 20px rgba(255, 255, 0, 0.5)' }}
          >
            <div className="text-yellow-400 font-['Noto_Sans_KR'] text-sm text-center">
              {message}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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