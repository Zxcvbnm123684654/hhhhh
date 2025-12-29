import { motion } from "framer-motion";

interface AboutProps {
  id?: string;
}

const About = ({ id }: AboutProps) => {
  // 社交媒体链接数据
  const socialLinks = [
    { icon: "fa-facebook-f", label: "Facebook" },
    { icon: "fa-twitter", label: "Twitter" },
    { icon: "fa-instagram", label: "Instagram" },
    { icon: "fa-youtube", label: "YouTube" },
  ];
  
  return (
    <section className="section py-24 bg-gradient-to-b from-[#0a0a0a] to-black relative" id={id}>
      {/* 装饰性背景元素 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#D4AF37]/5 rounded-full filter blur-3xl"></div>
        
        {/* 装饰性图案 */}
        <div className="absolute top-1/4 left-10 text-[#D4AF37]/10 text-[120px] font-bold">O</div>
        <div className="absolute bottom-1/4 right-10 text-[#D4AF37]/10 text-[120px] font-bold">O</div>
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
              关于我们
            </span>
          </div>
          <h2 className="section-title text-4xl md:text-5xl font-bold text-white mb-6">
            奥斯卡电影节官方网站
          </h2>
        </motion.div>
        
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="about-content bg-[rgba(255,255,255,0.02)] backdrop-blur-sm p-8 rounded-2xl border border-white/5 shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-300 mb-6 leading-relaxed text-lg">
              奥斯卡电影节网站致力于为影迷提供最新、最全面的奥斯卡颁奖典礼信息。我们关注每一届奥斯卡的提名和获奖情况，深入介绍获奖影片、导演和演员。
            </p>
            <p className="text-gray-300 mb-8 leading-relaxed text-lg">
              我们的使命是推广电影艺术，帮助观众更好地理解和欣赏优秀的电影作品，同时记录电影产业的发展历程。
            </p>
            
            {/* 特色亮点 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="feature-item bg-white/5 p-5 rounded-xl border border-white/10 hover:border-[#D4AF37]/30 transition-colors duration-300">
                <div className="text-[#D4AF37] text-3xl mb-3">
                  <i className="fa-solid fa-film"></i>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">全面的电影资讯</h3>
                <p className="text-gray-400">深入解析每届奥斯卡获奖影片的艺术价值和创作背景</p>
              </div>
              
              <div className="feature-item bg-white/5 p-5 rounded-xl border border-white/10 hover:border-[#D4AF37]/30 transition-colors duration-300">
                <div className="text-[#D4AF37] text-3xl mb-3">
                  <i className="fa-solid fa-star"></i>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">星光闪耀的人物</h3>
                <p className="text-gray-400">详细介绍获奖导演、演员的艺术成就和职业生涯</p>
              </div>
              
              <div className="feature-item bg-white/5 p-5 rounded-xl border border-white/10 hover:border-[#D4AF37]/30 transition-colors duration-300">
                <div className="text-[#D4AF37] text-3xl mb-3">
                  <i className="fa-solid fa-history"></i>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">悠久的电影历史</h3>
                <p className="text-gray-400">记录奥斯卡的发展历程，展现电影工业的演变与进步</p>
              </div>
              
              <div className="feature-item bg-white/5 p-5 rounded-xl border border-white/10 hover:border-[#D4AF37]/30 transition-colors duration-300">
                <div className="text-[#D4AF37] text-3xl mb-3">
                  <i className="fa-solid fa-trophy"></i>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">权威的奖项解读</h3>
                <p className="text-gray-400">专业分析各奖项的评选标准和获奖作品的独特之处</p>
              </div>
            </div>
            
            {/* 社交媒体链接 */}
            <div className="text-center">
              <h3 className="text-xl font-semibold text-white mb-6">关注我们</h3>
              <div className="flex justify-center space-x-4">
                {socialLinks.map((link, index) => (
                  <motion.a 
                    key={index} 
                    href="#" 
                    className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={link.label}
                  >
                    <i className={`fa-brands ${link.icon} text-xl`}></i>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;