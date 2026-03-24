import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface HobbyCardData {
  emoji: string;
  title: string;
}

const hobbies: HobbyCardData[] = [
  { emoji: '🌐', title: '웹서핑' },
  { emoji: '🎬', title: '영화 보기' },
  { emoji: '💭', title: '망상하기' },
  { emoji: '🎮', title: '게임하기' },
  { emoji: '🎳', title: '볼링하기' },
  { emoji: '📖', title: '독서하기' },
];

export function HobbyCards() {
  const [flippedCards, setFlippedCards] = useState<boolean[]>(
    new Array(6).fill(false)
  );
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const toggleCard = (index: number) => {
    setFlippedCards((prev) => {
      const newState = [...prev];
      newState[index] = !newState[index];
      return newState;
    });
  };

  return (
    <div className="grid grid-cols-3 gap-6">
      {hobbies.map((hobby, index) => (
        <motion.div
          key={index}
          className="relative w-full cursor-pointer"
          style={{ 
            perspective: '1000px',
            aspectRatio: '2/3',
          }}
          onClick={() => toggleCard(index)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="relative w-full h-full"
            style={{
              transformStyle: 'preserve-3d',
              transition: 'transform 0.6s',
              transform: flippedCards[index] ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
          >
            {/* Card Back */}
            <div
              className="absolute w-full h-full backface-hidden"
              style={{
                backfaceVisibility: 'hidden',
              }}
            >
              <div className="w-full h-full bg-gradient-to-br from-orange-600 via-orange-700 to-red-800 border-4 border-orange-400 pixel-border flex flex-col items-center justify-center relative overflow-hidden rounded-lg">
                {/* Ornate card pattern */}
                <div className="absolute inset-0 opacity-30">
                  <div
                    className="w-full h-full"
                    style={{
                      backgroundImage: `
                        repeating-linear-gradient(
                          0deg,
                          rgba(255, 255, 255, 0.1) 0px,
                          transparent 2px,
                          transparent 4px,
                          rgba(255, 255, 255, 0.1) 6px
                        ),
                        repeating-linear-gradient(
                          90deg,
                          rgba(255, 255, 255, 0.1) 0px,
                          transparent 2px,
                          transparent 4px,
                          rgba(255, 255, 255, 0.1) 6px
                        )
                      `,
                    }}
                  />
                </div>

                {/* Decorative borders */}
                <div className="absolute inset-3 border-2 border-orange-300/40 rounded" />
                <div className="absolute inset-6 border border-orange-200/30 rounded" />

                {/* Center design */}
                <div className="relative z-10 flex flex-col items-center gap-4">
                  <div className="text-7xl md:text-8xl">?</div>
                  <div className="w-16 h-1 bg-orange-300" />
                  <div className="text-orange-100 font-['Press_Start_2P'] text-[10px] tracking-wider">
                    HOBBY
                  </div>
                  <div className="w-12 h-1 bg-orange-300/50" />
                </div>

                {/* Corner decorations */}
                <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-orange-300" />
                <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-orange-300" />
                <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-orange-300" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-orange-300" />

                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute bottom-4 text-xs text-orange-200 font-['Press_Start_2P'] animate-pulse">
                  CLICK
                </div>
              </div>
            </div>

            {/* Card Front */}
            <div
              className="absolute w-full h-full backface-hidden"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
            >
              <div
                className="w-full h-full bg-gradient-to-br from-[#1a1f3a] to-[#0a0e27] border-4 border-cyan-400 pixel-border flex items-center justify-center relative overflow-hidden rounded-lg"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Decorative borders */}
                <div className="absolute inset-3 border-2 border-cyan-400/40" />

                {/* Emoji */}
                <motion.div
                  className="text-7xl md:text-8xl relative z-10"
                  animate={{
                    scale: hoveredCard === index ? 1.2 : 1,
                    rotate: hoveredCard === index ? [0, -5, 5, -5, 0] : 0,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {hobby.emoji}
                </motion.div>

                {/* Title on hover */}
                <AnimatePresence>
                  {hoveredCard === index && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute bottom-0 left-0 right-0 bg-black/90 p-3 text-center border-t-2 border-cyan-400"
                    >
                      <div className="text-cyan-400 font-['Noto_Sans_KR'] text-base font-bold">
                        {hobby.title}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Glow effect */}
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    boxShadow: `inset 0 0 80px rgba(0, 212, 255, 0.6)`,
                  }}
                />

                {/* Particles effect */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-cyan-400 rounded-full"
                      style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ))}

      <style>{`
        .pixel-border {
          image-rendering: pixelated;
          image-rendering: -moz-crisp-edges;
          image-rendering: crisp-edges;
        }

        .backface-hidden {
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
        }
      `}</style>
    </div>
  );
}
