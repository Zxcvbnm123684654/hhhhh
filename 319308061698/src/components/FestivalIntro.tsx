import { useContext } from "react";
import { motion } from "framer-motion";
import { OscarDataContext } from "@/contexts/authContext";

interface FestivalIntroProps {
  onFestivalClick: (festivalId: string) => void;
}

const FestivalIntro = ({ onFestivalClick }: FestivalIntroProps) => {
  const { festivals } = useContext(OscarDataContext);
  
  // 卡片动画变体
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: "easeOut"
      }
    })
  };
  
  return (
    <section className="section festival-intro bg-gradient-to-b from-black to-[#1a1a1a] py-24 relative" id="festivals">
      {/* 装饰性背景元素 */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#D4AF37]/10 rounded-full filter blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#D4AF37]/5 rounded-full filter blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-3">
            <span className="text-[#D4AF37] text-sm uppercase tracking-[0.2em] font-light border border-[#D4AF37]/30 px-4 py-1 rounded-full">
              盛典回顾
            </span>
          </div>
          <h2 className="section-title text-4xl md:text-5xl font-bold text-white mb-4">
            奥斯卡电影节
          </h2>
          <p className="max-w-2xl mx-auto text-gray-400 text-lg">
            探索电影艺术的巅峰时刻，回顾近年来奥斯卡盛典的精彩瞬间与获奖佳作
          </p>
        </motion.div>
        
        <div className="festival-cards grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {festivals.map((festival, index) => (
            <motion.div 
              key={festival.id} 
              className="festival-card bg-[rgba(255,255,255,0.02)] rounded-xl overflow-hidden backdrop-blur-sm border border-white/5 shadow-lg group"
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={cardVariants}
              whileHover={{ 
                y: -10, 
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 10px 10px -5px rgba(0, 0, 0, 0.04), 0 0 30px rgba(212, 175, 55, 0.1)" 
              }}
              transition={{ duration: 0.3 }}
            >
              <div className="festival-img relative h-64 overflow-hidden">
                <img 
                  src={festival.imageUrl} 
                  alt={festival.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-80"></div>
                
                {/* 电影节年份徽章 */}
                <div className="absolute top-4 right-4 bg-[#D4AF37] text-black font-bold py-1 px-3 rounded-full text-sm">
                  {festival.year}
                </div>
              </div>
              
              <div className="festival-content p-6 relative">
                {/* 装饰性元素 */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#D4AF37] to-transparent"></div>
                
                <h3 className="festival-name text-2xl font-bold mb-3 text-[#D4AF37]">{festival.name}</h3>
                
                <div className="festival-meta flex flex-wrap gap-2 mb-4">
                  <span className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded-full">
                    <i className="fa-solid fa-calendar-days mr-1"></i> {festival.date}
                  </span>
                  <span className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded-full">
                    <i className="fa-solid fa-location-dot mr-1"></i> {festival.location}
                  </span>
                </div>
                
                <p className="festival-desc mb-6 text-gray-300 line-clamp-3">{festival.description}</p>
                
                <motion.button 
                  onClick={() => onFestivalClick(festival.id)}
                  className="w-full py-3 bg-transparent border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-300 uppercase text-sm tracking-wider rounded-md font-medium"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  查看详情
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FestivalIntro;