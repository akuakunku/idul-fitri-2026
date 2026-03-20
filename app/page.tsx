'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from './Hero';
import Countdown from './Countdown';
import GreetingCard from './GreetingCard';
import Decorations from '@/components/Decorations';

export default function Home() {
  const [showContent, setShowContent] = useState<boolean>(false);
  const [showFireworks, setShowFireworks] = useState<boolean>(false);
  const [isIdulFitri, setIsIdulFitri] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    setMounted(true);
    setShowContent(true);
    
    // Cek apakah sudah Idul Fitri (21 Maret 2026)
    const today = new Date();
    const idulFitri = new Date('2026-03-21');
    
    // Reset time to midnight for accurate comparison
    today.setHours(0, 0, 0, 0);
    idulFitri.setHours(0, 0, 0, 0);
    
    const isIdulFitriDay = today >= idulFitri;
    setIsIdulFitri(isIdulFitriDay);
    
    if (isIdulFitriDay) {
      setShowFireworks(true);
      
      // Generate fireworks particles
      const newParticles = [];
      for (let i = 0; i < 50; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
          y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
        });
      }
      setParticles(newParticles);
    }
  }, []);

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return null;
  }

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Background Image Masjid */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/30 to-emerald-800/40" />
        <img
          src="https://images.unsplash.com/photo-1549590143-d5855148a9d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Masjid Background"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      {/* Decorations */}
      <Decorations />

      <AnimatePresence>
        {showFireworks && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-50"
          >
            <div className="absolute inset-0 bg-gradient-radial from-yellow-300/20 via-transparent to-transparent" />
            {particles.map((particle) => (
              <motion.div
                key={particle.id}
                initial={{ scale: 0, x: particle.x, y: particle.y }}
                animate={{ 
                  scale: [0, 1, 0],
                  x: particle.x + (Math.random() - 0.5) * 200,
                  y: particle.y + (Math.random() - 0.5) * 200,
                }}
                transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 2 }}
                className="absolute w-2 h-2 bg-yellow-400 rounded-full"
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4 py-12 md:py-20 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: showContent ? 1 : 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-20"
        >
          {/* Hero Section */}
          <section className="relative">
            <div className="absolute inset-0 -z-10">
              <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-300/20 rounded-full blur-3xl animate-pulse-slow" />
              <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-300/20 rounded-full blur-3xl animate-pulse-slow animation-delay-200" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-300/10 rounded-full blur-3xl animate-pulse-slow animation-delay-400" />
            </div>
            <Hero />
          </section>

          {/* Countdown Section - Only show if not yet Idul Fitri */}
          {!isIdulFitri && (
            <section className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center space-y-8 bg-white/30 backdrop-blur-sm rounded-3xl p-8"
              >
                <h3 className="text-2xl font-semibold text-gray-700">
                  Menuju Hari Kemenangan
                </h3>
                <p className="text-emerald-600 font-medium">
                  Sabtu, 21 Maret 2026
                </p>
                <Countdown />
              </motion.div>
            </section>
          )}

          {/* Special Message for Idul Fitri Day */}
          {isIdulFitri && (
            <section className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="text-center space-y-4 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-3xl p-8 shadow-lg"
              >
                <div className="text-5xl mb-2">🎉 🌙 ✨ 🎊</div>
                <div className="arabic-text text-2xl font-bold text-emerald-800">
                  كُلُّ عَامٍ وَأَنْتُمْ بِخَيْرٍ
                </div>
                <h3 className="text-2xl font-bold text-emerald-800">
                Hari ini adalah Hari Raya Idul Fitri!
                </h3>
                <p className="text-lg text-emerald-700">
                  Selamat merayakan hari kemenangan
                </p>
              </motion.div>
            </section>
          )}

          {/* Greeting Card Section */}
          <section className="max-w-2xl mx-auto">
            <GreetingCard />
          </section>

          {/* Footer */}
          <motion.footer
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center pt-16 pb-8 relative"
          >
            <div className="arabic-text text-2xl mb-4">
              وَصَلَّى اللَّهُ عَلَى مُحَمَّدٍ
            </div>
            <div className="text-2xl mb-4">🌙 ✨ 🌟 🕌 ✨ 🌙</div>
            <p className="text-gray-600 font-medium">
              Selamat Idul Fitri 1447 H
            </p>
            <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
              Sabtu, 21 Maret 2026 - Mari kita sambut hari yang fitri dengan hati yang bersih dan penuh kebahagiaan
            </p>
            <p className="text-xs text-gray-400 mt-4 arabic-text">
              تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ
            </p>
            <p className="text-xs text-gray-400 mt-2">
              © 2026 - Mohon maaf lahir dan batin
            </p>
          </motion.footer>
        </motion.div>
      </div>
    </main>
  );
}