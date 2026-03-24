import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronUp, ChevronDown, Tv } from 'lucide-react';

const channels = [
  {
    title: '컴퓨터',
    icon: '💻',
    description: '나의 전공.',
    color: '#00d4ff',
  },
  {
    title: '뇌공학',
    icon: '🧠',
    description: '신경 신호를 통한 분석.',
    color: '#ff00ff',
  },
  {
    title: '게임 개발',
    icon: '🎮',
    description: '인터랙티브&경험 공유적인 게임을 만들고 싶습니다.',
    color: '#00ff9f',
  },
  {
    title: 'BCI',
    icon: '🔌',
    description: 'Brain-Computer Interface',
    color: '#ffff00',
  },
  {
    title: 'Python',
    icon: '🐍',
    description: '가장 기본이 되는 컴퓨터 언어입니다.',
    color: '#ff9500',
  },
  {
    title: 'Godot',
    icon: '🎯',
    description: '오픈 소스로 각광받고 있는 게임 엔진.',
    color: '#0066ff',
  },
];

export function TVChannel() {
  const [currentChannel, setCurrentChannel] = useState(0);

  const nextChannel = () => {
    setCurrentChannel((prev) => (prev + 1) % channels.length);
  };

  const prevChannel = () => {
    setCurrentChannel((prev) => (prev - 1 + channels.length) % channels.length);
  };

  const channel = channels[currentChannel];

  return (
    <div className="flex items-center gap-4">
      {/* Channel Control */}
      <div className="flex flex-col gap-2">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={prevChannel}
          className="w-12 h-12 bg-[#1a1f3a] border-2 border-cyan-400 text-cyan-400 flex items-center justify-center pixel-border hover:bg-cyan-400 hover:text-white transition-colors"
        >
          <ChevronUp className="w-6 h-6" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={nextChannel}
          className="w-12 h-12 bg-[#1a1f3a] border-2 border-cyan-400 text-cyan-400 flex items-center justify-center pixel-border hover:bg-cyan-400 hover:text-white transition-colors"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.button>
      </div>

      {/* TV Screen with Enhanced CRT effect */}
      <motion.div
        key={currentChannel}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="flex-1 bg-[#0a0e27] border-8 border-gray-700 p-8 relative tv-screen overflow-hidden"
        style={{
          boxShadow: `
            inset 0 0 100px ${channel.color}60,
            0 0 50px ${channel.color}70,
            0 0 100px ${channel.color}40
          `,
          borderRadius: '20px',
        }}
      >
        {/* Strong CRT curvature effect */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent 40% via-transparent 60% to-black/60 pointer-events-none crt-curve" />

        {/* Enhanced TV static overlay */}
        <div className="absolute inset-0 opacity-10 tv-static pointer-events-none mix-blend-overlay" />

        {/* Strong Scan lines */}
        <div className="absolute inset-0 pointer-events-none scan-lines" style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            rgba(0, 255, 159, 0.05) 0px,
            rgba(0, 255, 159, 0.05) 1px,
            transparent 1px,
            transparent 3px
          )`
        }} />

        {/* Horizontal scan effect */}
        <div className="absolute inset-0 pointer-events-none horizontal-scan" />

        {/* Channel indicator */}
        <div className="absolute top-3 right-3 bg-black/80 px-3 py-2 border-2 border-green-400 pixel-border z-10">
          <div className="flex items-center gap-2">
            <Tv className="w-4 h-4 text-green-400 animate-pulse" />
            <span className="text-green-400 font-['Press_Start_2P'] text-[10px]">
              CH {currentChannel + 1}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="text-center space-y-6 relative z-10">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-8xl md:text-9xl crt-glow-icon"
            style={{
              filter: `drop-shadow(0 0 20px ${channel.color}) drop-shadow(0 0 40px ${channel.color})`,
            }}
          >
            {channel.icon}
          </motion.div>

          <motion.h3
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="font-['Press_Start_2P'] text-2xl crt-glow-text"
            style={{ 
              color: channel.color,
              textShadow: `
                0 0 10px ${channel.color},
                0 0 20px ${channel.color},
                0 0 40px ${channel.color},
                0 0 60px ${channel.color},
                0 0 80px ${channel.color}
              `,
            }}
          >
            {channel.title}
          </motion.h3>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-200 font-['Noto_Sans_KR'] text-lg leading-relaxed crt-text"
            style={{
              textShadow: '0 0 5px rgba(255, 255, 255, 0.8)',
            }}
          >
            {channel.description}
          </motion.p>
        </div>

        {/* RGB chromatic aberration - enhanced */}
        <div className="absolute inset-0 pointer-events-none chromatic-aberration" style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(255, 0, 0, 0.15) 0%, transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(0, 255, 255, 0.15) 0%, transparent 40%),
            radial-gradient(circle at 50% 50%, rgba(0, 255, 0, 0.08) 0%, transparent 50%)
          `,
          mixBlendMode: 'screen',
        }} />

        {/* Strong Vignette */}
        <div className="absolute inset-0 pointer-events-none vignette" style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, transparent 30%, rgba(0, 0, 0, 0.5) 70%, rgba(0, 0, 0, 0.8) 100%)',
        }} />

        {/* CRT Glare effect */}
        <div className="absolute inset-0 pointer-events-none crt-glare" />

        {/* Phosphor glow trails */}
        <div className="absolute inset-0 pointer-events-none phosphor-glow" />
      </motion.div>

      <style>{`
        .pixel-border {
          image-rendering: pixelated;
          image-rendering: -moz-crisp-edges;
          image-rendering: crisp-edges;
        }

        .tv-screen {
          position: relative;
          animation: tv-flicker 0.1s infinite;
        }

        /* Enhanced TV Flicker */
        @keyframes tv-flicker {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.97; }
        }

        /* TV Static - Enhanced */
        .tv-static {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='5' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.8'/%3E%3C/svg%3E");
          animation: static-intense 0.15s infinite;
        }

        @keyframes static-intense {
          0%, 100% { opacity: 0.1; }
          25% { opacity: 0.15; }
          50% { opacity: 0.08; }
          75% { opacity: 0.12; }
        }

        /* Scan Lines - Enhanced */
        .scan-lines {
          animation: scan-move 12s linear infinite;
        }

        @keyframes scan-move {
          0% { transform: translateY(0); }
          100% { transform: translateY(3px); }
        }

        /* Horizontal Scan Effect */
        .horizontal-scan {
          background: linear-gradient(
            to bottom,
            transparent 0%,
            rgba(0, 255, 159, 0.15) 50%,
            transparent 100%
          );
          background-size: 100% 100px;
          animation: horizontal-scan 3s linear infinite;
          mix-blend-mode: screen;
        }

        @keyframes horizontal-scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }

        /* CRT Glow - Enhanced */
        .crt-glow-text {
          animation: glow-pulse-intense 1.5s ease-in-out infinite;
        }

        .crt-glow-icon {
          animation: icon-glow 2s ease-in-out infinite;
        }

        @keyframes glow-pulse-intense {
          0%, 100% { 
            filter: brightness(1) contrast(1.1);
          }
          50% { 
            filter: brightness(1.3) contrast(1.2);
          }
        }

        @keyframes icon-glow {
          0%, 100% { 
            transform: scale(1);
          }
          50% { 
            transform: scale(1.05);
          }
        }

        /* CRT Glare */
        .crt-glare {
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.15) 0%,
            transparent 20%,
            transparent 80%,
            rgba(255, 255, 255, 0.05) 100%
          );
          animation: glare-shift 5s ease-in-out infinite;
        }

        @keyframes glare-shift {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }

        /* Phosphor Glow Trails */
        .phosphor-glow {
          background: radial-gradient(
            ellipse at center,
            rgba(0, 255, 159, 0.1) 0%,
            transparent 60%
          );
          animation: phosphor-pulse 2s ease-in-out infinite;
        }

        @keyframes phosphor-pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.8; }
        }

        /* CRT Text effect */
        .crt-text {
          animation: text-flicker 0.3s infinite;
        }

        @keyframes text-flicker {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.98; }
        }
      `}</style>
    </div>
  );
}
