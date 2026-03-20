'use client';

import { motion } from 'framer-motion';

const GreetingCard: React.FC = () => {
  const greetingMessages: string[] = [
    "تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ",
    "Semoga amal ibadah kita diterima Allah SWT",
    "Kembali kepada fitrah dengan hati yang suci",
    "Mohon maaf atas segala khilaf dan salah",
    "Selamat Idul Fitri 1447 H - Sabtu, 21 Maret 2026",
  ];

  const handleShare = () => {
    const message = encodeURIComponent(
      "🌙✨ Selamat Hari Raya Idul Fitri 1447 H ✨🌙\n\n" +
      "تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ\n" +
      "Sabtu, 21 Maret 2026\n" +
      "Mohon maaf lahir dan batin\n\n" +
      "Semoga kita semua kembali dalam keadaan fitri 🕌"
    );
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50 relative overflow-hidden"
    >
      {/* Decorative Pattern */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-emerald-200/30 to-transparent rounded-br-full" />
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-yellow-200/30 to-transparent rounded-tl-full" />
      
      <div className="space-y-6 relative z-10">
        <div className="text-center">
          <div className="text-5xl mb-4 animate-bounce">🌙✨🕌</div>
          <h3 className="text-2xl font-semibold text-emerald-700">
            Ucapan Istimewa
          </h3>
          <div className="arabic-text text-emerald-600 mt-2">
            <p className="text-sm">مِنَ الْعَائِدِينَ وَالْفَائِزِينَ</p>
          </div>
          <p className="text-sm text-emerald-600 mt-1">
            Sabtu, 21 Maret 2026
          </p>
        </div>

        <div className="space-y-4">
          {greetingMessages.map((message, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`text-lg text-gray-700 text-center leading-relaxed ${index === 0 ? 'arabic-text text-emerald-600 font-semibold text-xl' : ''}`}
            >
              {message}
            </motion.p>
          ))}
        </div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-center mt-8"
        >
          <button
            onClick={handleShare}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2 mx-auto"
          >
            <span>Bagikan Ucapan</span>
            <span>🎉</span>
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default GreetingCard;