import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LoadingScreen } from './components/LoadingScreen';
import { TitleScreen } from './components/TitleScreen';
import { SimpleNav } from './components/SimpleNav';
import { TetrisBackground } from './components/TetrisBackground';
import { TetrisBlock } from './components/TetrisBlock';
import { ClickerGame } from './components/ClickerGame';
import { TVChannel } from './components/TVChannel';
import { HobbyCards } from './components/HobbyCards';
import { Github, Linkedin, Mail, Heart, Sparkles, Brain, Gamepad2, Timer } from 'lucide-react';

type GameState = 'loading' | 'title' | 'main';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('loading');
  const [isGolden, setIsGolden] = useState(false);
  const [startTime] = useState(Date.now());
  const [elapsedTime, setElapsedTime] = useState<number | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Speedrun timer effect
  useEffect(() => {
    if (gameState !== 'main') return;

    const handleScroll = () => {
      if (elapsedTime !== null) return; // Already stopped

      const scrollHeight = document.documentElement.scrollHeight;
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const clientHeight = document.documentElement.clientHeight;

      // Check if scrolled to bottom (with small tolerance)
      if (scrollHeight - (scrollTop + clientHeight) < 50) {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        setElapsedTime(elapsed);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [gameState, elapsedTime, startTime]);

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className={`min-h-screen overflow-x-hidden transition-colors duration-500 ${
      theme === 'dark' ? 'bg-[#0a0e27] text-white' : 'bg-gray-50 text-gray-900'
    }`}>
      <AnimatePresence mode="wait">
        {gameState === 'loading' && (
          <LoadingScreen
            key="loading"
            onComplete={() => setGameState('title')}
          />
        )}

        {gameState === 'title' && (
          <TitleScreen key="title" onStart={() => setGameState('main')} />
        )}
      </AnimatePresence>

      {gameState === 'main' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <TetrisBackground theme={theme} />
          <SimpleNav onNavigate={handleNavigate} theme={theme} onThemeToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />

          {/* Hero Section - Always visible */}
          <div className="relative min-h-screen flex items-center justify-center px-4 pt-20">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-center space-y-8"
            >
              <div className="text-5xl md:text-7xl font-['Press_Start_2P'] text-transparent bg-clip-text bg-gradient-to-r from-[#00ff9f] via-[#00d4ff] to-[#ff00ff] pixel-shadow">
                KWEON
              </div>
              <div className="text-5xl md:text-7xl font-['Press_Start_2P'] text-transparent bg-clip-text bg-gradient-to-r from-[#ff00ff] via-[#ffff00] to-[#00ff9f] pixel-shadow">
                HYEOKJUN
              </div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-cyan-400 font-['Press_Start_2P'] text-sm mt-8"
              >
                GEULCHO
              </motion.div>
            </motion.div>
          </div>

          {/* Content Sections */}
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative pb-20"
          >
            {/* INTRODUCTION Section */}
            <TetrisBlock
              id="introduction"
              title="INTRODUCTION"
              color="#00d4ff"
              shape="square"
              delay={0}
            >
              <div className="flex flex-col md:flex-row items-center gap-6">
                <ClickerGame onGolden={() => setIsGolden(true)} />

                <div className="flex-1 space-y-3">
                  <p className="text-[#00ff9f] font-['Noto_Sans_KR'] leading-relaxed">
                    안녕하세요! DWNC 9기생 권혁준입니다.
                  </p>
                  <p className="text-gray-300 font-['Noto_Sans_KR'] leading-relaxed">
                    바이브 코딩을 통해 웹 게임 제작을 목표로 하고 있습니다.
                    이걸 통해서 이후에 HCI 연동형 게임을 만들어보고 싶습니다.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {['Game Designer', 'Neuroscientist', 'Vibe Coder'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-cyan-500/20 border border-cyan-400 text-cyan-400 text-xs font-['Press_Start_2P'] pixel-border"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </TetrisBlock>

            {/* GOAL Section */}
            <TetrisBlock
              id="goal"
              title="GOAL"
              color="#ffff00"
              shape="L"
              delay={0.1}
            >
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Brain className="w-8 h-8 text-yellow-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-yellow-400 font-['Press_Start_2P'] text-sm mb-2">
                      뇌공학 × 게임의 융합
                    </h3>
                    <p className="text-gray-300 font-['Noto_Sans_KR'] leading-relaxed">
                      뇌공학 분야에서 실험 설계는 게임을 이용하는 면이 많습니다. 
                      게임은 어떤 점에서는 실제 움직임보다 정교한 뇌의 활용을 
                      요구하기 때문에 이를 이용하여 게이미피케이션을 성취하고 
                      싶습니다.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Gamepad2 className="w-8 h-8 text-yellow-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-yellow-400 font-['Press_Start_2P'] text-sm mb-2">
                      간단하지만 중독성 있는
                    </h3>
                    <p className="text-gray-300 font-['Noto_Sans_KR'] leading-relaxed">
                      agar.io부터 cookie clicker까지.. 수많은 웹 게임들은 
                      우리 일상 속에 같이 있습니다. 저 또한 이러한 웹 게임 
                      제작으로 사용자들에게 즐거움을 주고 싶습니다.
                    </p>
                  </div>
                </div>
              </div>
            </TetrisBlock>

            {/* INTEREST Section */}
            <TetrisBlock
              id="interest"
              title="INTEREST"
              color="#00ff9f"
              shape="T"
              delay={0.2}
            >
              <TVChannel />
            </TetrisBlock>

            {/* RECOMMENDATION Section */}
            <TetrisBlock
              id="recommendation"
              title="RECOMMENDATION"
              color="#ff0044"
              shape="I"
              delay={0.3}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <GameCard
                  title="Balatro"
                  description="포커 기반 덱 빌딩 게임"
                  link="https://store.steampowered.com/app/2379780/Balatro/"
                  color="#ff0044"
                />
                <GameCard
                  title="Slay the Spire 2"
                  description="이번 학기 내 학점 폭락(예정)의 주범"
                  link="https://store.steampowered.com/app/2868840/Slay_the_Spire_2/"
                  color="#ff0044"
                />
                <GameCard
                  title="Factorio"
                  description="평소에 될 수 없는 공장주가 되는 경험"
                  link="https://store.steampowered.com/app/427520/Factorio/"
                  color="#ff0044"
                />
                <GameCard
                  title="Teamfight Tactics"
                  description="레전드 운빨똥망겜"
                  link="https://teamfighttactics.leagueoflegends.com/"
                  color="#ff0044"
                />
              </div>
            </TetrisBlock>

            {/* HOBBY Section */}
            <TetrisBlock
              id="hobby"
              title="HOBBY"
              color="#ff9500"
              shape="Z"
              delay={0.4}
            >
              <HobbyCards />
            </TetrisBlock>

            {/* SPECIAL THANKS Section */}
            <TetrisBlock
              id="thanks"
              title="SPECIAL THANKS"
              color="#ff00ff"
              shape="square"
              delay={0.5}
            >
              <div className="space-y-6">
                <div>
                  <h3 className="text-purple-400 font-['Press_Start_2P'] text-sm mb-3 flex items-center gap-2">
                    <Heart className="w-5 h-5" />
                    Credits
                  </h3>
                  <div className="text-gray-300 font-['Noto_Sans_KR'] space-y-2 leading-relaxed">
                    <p>• Designed by Gemini and Figma</p>
                    <p>• Font: Press Start 2P, Noto Sans KR</p>
                    <p>• Icons: Lucide React</p>
                    <p>• Animation: Motion</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-purple-400/30">
                  <h3 className="text-purple-400 font-['Press_Start_2P'] text-sm mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    Contact
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    <motion.a
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      href="https://github.com/geulcho"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-purple-500/20 border-2 border-purple-400 text-purple-400 hover:bg-purple-500 hover:text-white transition-colors pixel-border"
                    >
                      <Github className="w-5 h-5" />
                      <span className="font-['Press_Start_2P'] text-xs">
                        GitHub
                      </span>
                    </motion.a>

                    <motion.a
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      href="https://www.linkedin.com/in/hayden-kweon/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-cyan-500/20 border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-500 hover:text-white transition-colors pixel-border"
                    >
                      <Linkedin className="w-5 h-5" />
                      <span className="font-['Press_Start_2P'] text-xs">
                        LinkedIn
                      </span>
                    </motion.a>

                    <motion.a
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      href="mailto:geulcho@gmail.com"
                      className="flex items-center gap-2 px-4 py-2 bg-yellow-500/20 border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-500 hover:text-white transition-colors pixel-border"
                    >
                      <Mail className="w-5 h-5" />
                      <span className="font-['Press_Start_2P'] text-xs">
                        Email
                      </span>
                    </motion.a>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-center pt-6 border-t border-purple-400/30"
                >
                  <p className="text-purple-400 font-['Press_Start_2P'] text-xs">
                    THANK YOU FOR VISITING!
                  </p>
                  <p className="text-gray-400 font-['Noto_Sans_KR'] text-sm mt-2">
                    함께 성장해요 🎮🧠
                  </p>
                </motion.div>
              </div>
            </TetrisBlock>

            {/* Footer */}
            <motion.footer
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-center py-12 mt-20"
            >
              <div className="flex justify-center gap-2 mb-4">
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    className="w-3 h-3 bg-cyan-400 pixel-border"
                    animate={{
                      y: [0, -10, 0],
                      opacity: [1, 0.5, 1],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.1,
                    }}
                  />
                ))}
              </div>
              <p className="text-gray-500 font-['Press_Start_2P'] text-xs">
                © 2026 KWEON HYEOKJUN
              </p>
            </motion.footer>

            {/* Speedrun Timer Result */}
            <AnimatePresence>
              {elapsedTime !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-8 mb-8"
                >
                  <div
                    className="inline-block bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 border-2 border-cyan-400 px-6 py-4 pixel-border"
                    style={{ boxShadow: '0 0 30px rgba(0, 212, 255, 0.5)' }}
                  >
                    <div className="flex items-center gap-3 justify-center mb-2">
                      <Timer className="w-5 h-5 text-cyan-400" />
                      <span className="text-cyan-400 font-['Press_Start_2P'] text-xs">
                        SPEEDRUN COMPLETED!
                      </span>
                      <Timer className="w-5 h-5 text-cyan-400" />
                    </div>
                    <p className="text-white font-['Press_Start_2P'] text-lg">
                      {Math.floor(elapsedTime / 60)}:{String(elapsedTime % 60).padStart(2, '0')}
                    </p>
                    <p className="text-gray-400 font-['Noto_Sans_KR'] text-sm mt-2">
                      여기까지 읽는데 {elapsedTime}초 걸렸습니다!
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.main>
        </motion.div>
      )}

      <style>{`
        .pixel-border {
          image-rendering: pixelated;
          image-rendering: -moz-crisp-edges;
          image-rendering: crisp-edges;
        }

        .pixel-shadow {
          text-shadow: 4px 4px 0px rgba(0, 0, 0, 0.8);
        }
      `}</style>
    </div>
  );
}

interface GameCardProps {
  title: string;
  description: string;
  link: string;
  color: string;
}

function GameCard({ title, description, link, color }: GameCardProps) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.98 }}
      className="block bg-[#1a1f3a]/50 border-2 p-6 pixel-border hover:shadow-lg transition-all"
      style={{
        borderColor: color,
        boxShadow: `0 0 0 ${color}00`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 0 20px ${color}80`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = `0 0 0 ${color}00`;
      }}
    >
      <h3 className="text-white font-['Press_Start_2P'] text-sm mb-3">
        {title}
      </h3>
      <p className="text-gray-300 font-['Noto_Sans_KR'] text-sm leading-relaxed">
        {description}
      </p>
      <div className="mt-4 text-xs font-['Press_Start_2P']" style={{ color }}>
        PLAY NOW →
      </div>
    </motion.a>
  );
}