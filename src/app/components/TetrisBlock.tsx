import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface TetrisBlockProps {
  id: string;
  title: string;
  children: ReactNode;
  color: string;
  shape?: 'square' | 'L' | 'T' | 'I' | 'Z';
  delay?: number;
}

export function TetrisBlock({
  id,
  title,
  children,
  color,
  shape = 'square',
  delay = 0,
}: TetrisBlockProps) {
  const shapeClasses = {
    square: 'max-w-2xl',
    L: 'max-w-3xl',
    T: 'max-w-4xl',
    I: 'max-w-5xl',
    Z: 'max-w-3xl',
  };

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true, margin: '-100px' }}
      className={`${shapeClasses[shape]} mx-auto px-4 mb-20`}
    >
      <div
        className={`relative bg-[#0a0e27]/80 backdrop-blur-sm border-4 p-6 md:p-8 lg:p-10 pixel-border`}
        style={{
          borderColor: color,
          boxShadow: `0 0 30px ${color}40, inset 0 0 30px ${color}10`,
        }}
      >
        {/* Corner decorations */}
        <div
          className="absolute -top-2 -left-2 w-4 h-4 pixel-border"
          style={{ backgroundColor: color }}
        />
        <div
          className="absolute -top-2 -right-2 w-4 h-4 pixel-border"
          style={{ backgroundColor: color }}
        />
        <div
          className="absolute -bottom-2 -left-2 w-4 h-4 pixel-border"
          style={{ backgroundColor: color }}
        />
        <div
          className="absolute -bottom-2 -right-2 w-4 h-4 pixel-border"
          style={{ backgroundColor: color }}
        />

        {/* Title */}
        <motion.h2
          initial={{ x: -20, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: delay + 0.2 }}
          viewport={{ once: true }}
          className="font-['Press_Start_2P'] text-xl md:text-2xl mb-6 pixel-shadow"
          style={{ color }}
        >
          {'>'} {title}
        </motion.h2>

        {/* Content */}
        <div className="space-y-4">{children}</div>

        {/* Bottom accent line */}
        <div
          className="mt-8 h-1 w-full pixel-border"
          style={{
            background: `linear-gradient(90deg, ${color} 0%, transparent 100%)`,
          }}
        />
      </div>

      <style>{`
        .pixel-border {
          image-rendering: pixelated;
          image-rendering: -moz-crisp-edges;
          image-rendering: crisp-edges;
        }

        .pixel-shadow {
          text-shadow: 3px 3px 0px rgba(0, 0, 0, 0.5);
        }
      `}</style>
    </motion.section>
  );
}
