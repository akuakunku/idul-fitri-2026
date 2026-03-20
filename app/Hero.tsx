'use client';

import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <div className="text-center space-y-6 relative z-20">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', duration: 0.8, bounce: 0.5 }}
        className="inline-block"
      >
        <div className="text-7xl md:text-8xl filter drop-shadow-lg animate-float">
          🕌
        </div>
      </motion.div>

      {/* Arabic Calligraphy */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        className="arabic-text text-2xl md:text-4xl lg:text-5xl text-emerald-700 font-bold"
      >
        بِسْمِ اللَّهِ الرَّحْمَـنِ الرَّحِيمِ
      </motion.div>
 
        <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-2xl md:text-2xl lg:text-2xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent"
      >
        Afiq Chesko dan Keluarga Mengucapkan 
      </motion.h1>
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-3xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent"
      >
       Selamat Hari Raya
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="text-4xl md:text-6xl lg:text-7xl font-bold text-emerald-700"
      >
        Idul Fitri 1447 H
      </motion.h2>

      {/* Arabic Greeting */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="arabic-text text-xl md:text-3xl text-emerald-600 font-semibold"
      >
        تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto"
      >
        Sabtu, 21 Maret 2026
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="text-lg text-gray-600 max-w-2xl mx-auto"
      >
        Mohon maaf lahir dan batin
      </motion.p>
    </div>
  );
};

export default Hero;