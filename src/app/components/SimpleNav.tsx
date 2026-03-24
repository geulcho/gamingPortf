import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';

interface SimpleNavProps {
  onNavigate: (section: string) => void;
  theme: 'dark' | 'light';
  onThemeToggle: () => void;
}

export function SimpleNav({ onNavigate, theme, onThemeToggle }: SimpleNavProps) {
  const menuItems = [
    { id: 'introduction', label: 'INTRODUCTION', color: '#00d4ff' },
    { id: 'goal', label: 'GOAL', color: '#ffff00' },
    { id: 'interest', label: 'INTEREST', color: '#00ff9f' },
    { id: 'recommendation', label: 'RECOMMENDATION', color: '#ff0044' },
    { id: 'hobby', label: 'HOBBY', color: '#ff9500' },
    { id: 'thanks', label: 'SPECIAL THANKS', color: '#ff00ff' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b-2 border-cyan-400/50 ${
        theme === 'dark' ? 'bg-[#0a0e27]/95' : 'bg-white/95'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center justify-center gap-2 md:gap-4 overflow-x-auto flex-1">
            {menuItems.map((item, index) => (
              <motion.button
                key={item.id}
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.08 }}
                onClick={() => onNavigate(item.id)}
                className={`px-2 md:px-3 py-2 font-['Press_Start_2P'] text-[8px] md:text-[10px] border-2 pixel-border backdrop-blur-sm hover:scale-105 transition-transform whitespace-nowrap flex-shrink-0 ${
                  theme === 'dark' ? 'text-white bg-[#0a0e27]/90' : 'text-gray-900 bg-white/90'
                }`}
                style={{
                  borderColor: item.color,
                  background: theme === 'dark' 
                    ? `linear-gradient(135deg, ${item.color}22, #0a0e27)`
                    : `linear-gradient(135deg, ${item.color}22, #ffffff)`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = item.color;
                  e.currentTarget.style.color = '#000000';
                  e.currentTarget.style.boxShadow = `0 0 15px ${item.color}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = theme === 'dark'
                    ? `linear-gradient(135deg, ${item.color}22, #0a0e27)`
                    : `linear-gradient(135deg, ${item.color}22, #ffffff)`;
                  e.currentTarget.style.color = theme === 'dark' ? '#ffffff' : '#111827';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {item.label}
              </motion.button>
            ))}
          </div>

          {/* Theme Toggle Button */}
          <motion.button
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            onClick={onThemeToggle}
            className={`ml-4 p-2 border-2 pixel-border hover:scale-110 transition-transform flex-shrink-0 ${
              theme === 'dark' 
                ? 'bg-[#0a0e27] border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black' 
                : 'bg-white border-yellow-400 text-yellow-600 hover:bg-yellow-400 hover:text-black'
            }`}
            style={{
              boxShadow: theme === 'dark' ? '0 0 10px #00d4ff' : '0 0 10px #ffff00',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </motion.button>
        </div>
      </div>

      <style>{`
        .pixel-border {
          image-rendering: pixelated;
          image-rendering: -moz-crisp-edges;
          image-rendering: crisp-edges;
        }
      `}</style>
    </motion.nav>
  );
}