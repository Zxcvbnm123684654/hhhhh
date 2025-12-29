import { useEffect } from "react";
import { motion } from "framer-motion";

interface HeroProps {
  onExploreClick: () => void;
}

const Hero = ({ onExploreClick }: HeroProps) => {
  // 视差滚动效果
  useEffect(() => {
    const handleParallax = () => {
      const scrollPosition = window.scrollY;
      const heroElement = document.querySelector('.hero-parallax');
      if (heroElement) {
        (heroElement as HTMLElement).style.transform = `translateY(${scrollPosition * 0.5}px)`;
      }
    };

    window.addEventListener('scroll', handleParallax);
    return () => window.removeEventListener('scroll', handleParallax);
  }, []);

  return (
    <section className="hero h-screen bg-black relative overflow-hidden flex items-center pt-20">
      {/* 背景层 */}
      <div className="absolute inset-0 z-0">
        <div className="hero-parallax absolute inset-0 bg-cover bg-center opacity-40" style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1489599809505-7c8e45128ff4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80)'
        }}></div>
        
        {/* 渐变叠加 */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black"></div>
        
        {/* 装饰性奥斯卡奖杯图案 */}
        <motion.div 
          className="absolute right-0 top-1/4 opacity-10"
          initial={{ opacity: 0, scale: 0.8, x: 100 }}
          animate={{ opacity: 0.1, scale: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <div className="text-[#D4AF37] text-[300px] font-bold">O</div>
        </motion.div>
        
        <motion.div 
          className="absolute left-0 bottom-1/4 opacity-10"
          initial={{ opacity: 0, scale: 0.8, x: -100 }}
          animate={{ opacity: 0.1, scale: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 1 }}
        >
          <div className="text-[#D4AF37] text-[300px] font-bold">O</div>
        </motion.div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="hero-content max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-3"
          >
            <span className="inline-block text-[#D4AF37] text-sm uppercase tracking-[0.2em] font-light">
              电影艺术的巅峰
            </span>
          </motion.div>
          
          <motion.h1 
            className="hero-title text-5xl md:text-7xl font-bold mb-6 text-white uppercase tracking-[0.05em]"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            奥斯卡电影节
            <span className="text-[#D4AF37]">.</span>
          </motion.h1>
          
          <motion.p 
            className="hero-subtitle text-xl md:text-2xl mb-10 text-gray-300 font-light max-w-2xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            探索第95届、第96届与第97届奥斯卡盛典的精彩瞬间
          </motion.p>
          
          <motion.button 
            onClick={onExploreClick}
            className="px-8 py-4 bg-transparent border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-300 uppercase text-sm tracking-wider rounded-md relative overflow-hidden group"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">探索盛典</span>
            <motion.span 
              className="absolute inset-0 bg-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
            ></motion.span>
          </motion.button>
        </motion.div>
      </div>
      
      {/* 向下滚动指示器 */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white animate-bounce"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <i className="fa-solid fa-chevron-down text-2xl"></i>
      </motion.div>
    </section>
  );
};

export default Hero;