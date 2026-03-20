'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Decorations: React.FC = () => {
  const [stars, setStars] = useState<Array<{ id: number; top: number; left: number; size: number; delay: number }>>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Generate stars only on client side
    const generatedStars = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 4 + 2,
      delay: Math.random() * 3,
    }));
    setStars(generatedStars);
  }, []);

  const ketupatPositions = [
    { top: '10%', left: '5%', size: 'w-16 h-16', delay: 0 },
    { top: '15%', right: '8%', size: 'w-20 h-20', delay: 0.2 },
    { bottom: '20%', left: '10%', size: 'w-14 h-14', delay: 0.4 },
    { bottom: '25%', right: '12%', size: 'w-16 h-16', delay: 0.6 },
    { top: '40%', left: '2%', size: 'w-12 h-12', delay: 0.8 },
    { top: '60%', right: '3%', size: 'w-12 h-12', delay: 1 },
    { bottom: '40%', left: '15%', size: 'w-10 h-10', delay: 1.2 },
    { top: '80%', right: '15%', size: 'w-10 h-10', delay: 1.4 },
  ];

  const lanternPositions = [
    { top: '5%', left: '15%', delay: 0 },
    { top: '8%', right: '20%', delay: 0.3 },
    { bottom: '15%', left: '20%', delay: 0.6 },
    { bottom: '10%', right: '18%', delay: 0.9 },
  ];

  if (!mounted) {
    return null; // Prevent rendering on server
  }

  return (
    <>
      {/* Background Masjid Silhouette */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-20">
        <svg className="absolute bottom-0 w-full h-auto" viewBox="0 0 1200 400" preserveAspectRatio="none">
          <path
            fill="#2d6a4f"
            d="M0,300 L200,200 L300,250 L400,180 L500,220 L600,150 L700,200 L800,120 L900,180 L1000,140 L1100,200 L1200,150 L1200,400 L0,400 Z"
          />
          <rect x="500" y="50" width="200" height="150" fill="#1e4a3a" />
          <rect x="550" y="20" width="100" height="30" fill="#c9a87c" />
          <circle cx="600" cy="80" r="20" fill="#fbbf24" />
          <path d="M580,150 L600,120 L620,150 Z" fill="#c9a87c" />
        </svg>
      </div>

      {/* Ketupat Decorations */}
      {ketupatPositions.map((pos, index) => (
        <motion.div
          key={`ketupat-${index}`}
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: pos.delay, duration: 0.5, type: 'spring' }}
          className={`fixed ${pos.size} pointer-events-none z-10 animate-float`}
          style={{
            top: pos.top,
            left: pos.left,
            right: pos.right,
            bottom: pos.bottom,
          }}
        >
          <div className="relative w-full h-full">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <path
                d="M50,15 L70,30 L85,50 L70,70 L50,85 L30,70 L15,50 L30,30 Z"
                fill="#fbbf24"
                stroke="#d97706"
                strokeWidth="2"
              />
              <path
                d="M50,25 L65,38 L75,50 L65,62 L50,75 L35,62 L25,50 L35,38 Z"
                fill="#fcd34d"
                stroke="#b45309"
                strokeWidth="1.5"
              />
              <circle cx="50" cy="50" r="8" fill="#f59e0b" />
            </svg>
          </div>
        </motion.div>
      ))}

      {/* Lantern Decorations */}
      {lanternPositions.map((pos, index) => (
        <motion.div
          key={`lantern-${index}`}
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: pos.delay, duration: 0.6 }}
          className="fixed pointer-events-none z-10 animate-float"
          style={{
            top: pos.top,
            left: pos.left,
            right: pos.right,
            bottom: pos.bottom,
          }}
        >
          <div className="relative w-12 h-16">
            <div className="absolute bottom-0 w-full h-10 bg-red-500 rounded-t-full shadow-lg" />
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-yellow-400 rounded-full animate-pulse" />
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-2 h-8 bg-yellow-500" />
          </div>
        </motion.div>
      ))}

      {/* Stars Background - Only render when mounted */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, delay: star.delay, repeat: Infinity }}
          className="fixed rounded-full bg-yellow-200 pointer-events-none z-0"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
        />
      ))}

      {/* Floating Crescent Moon */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 0.3, x: 0 }}
        transition={{ duration: 1 }}
        className="fixed top-10 right-10 pointer-events-none z-0"
      >
        <svg width="80" height="80" viewBox="0 0 100 100">
          <path
            d="M70,20 C90,30 90,70 70,80 C50,90 30,70 30,50 C30,30 50,10 70,20 Z"
            fill="#fef9c3"
            opacity="0.5"
          />
        </svg>
      </motion.div>
    </>
  );
};

export default Decorations;