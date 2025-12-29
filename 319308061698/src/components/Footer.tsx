import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Footer = () => {
  const navigate = useNavigate();
  
  const handleHomeClick = () => {
    navigate("/");
  };
  
  const handleSectionScroll = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth"
      });
    }
  };
  
  return (
    <footer className="bg-black py-16 border-t border-white/5 relative overflow-hidden">
      {/* 装饰性背景元素 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full filter blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* 左侧：网站标志和描述 */}
          <div className="text-center md:text-left">
            <motion.div 
              className="footer-logo text-3xl font-bold text-[#D4AF37] mb-6 cursor-pointer"
              onClick={handleHomeClick}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              奥斯卡电影节
            </motion.div>
            <p className="text-gray-400 max-w-xs mx-auto md:mx-0 mb-6">
              探索电影艺术的巅峰，感受每一届奥斯卡盛典的魅力与精彩
            </p>
          </div>
          
          {/* 中间：导航链接 */}
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold text-white mb-4 text-center md:text-left">快速导航</h3>
            <ul className="footer-links space-y-3">
              <li>
                <motion.a 
                  href="#" 
                  className="footer-link text-gray-400 hover:text-[#D4AF37] transition-colors duration-300 block text-center md:text-left"
                  onClick={(e) => { e.preventDefault(); handleHomeClick(); }}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  首页
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="footer-link text-gray-400 hover:text-[#D4AF37] transition-colors duration-300 block text-center md:text-left"
                  onClick={(e) => { e.preventDefault(); handleSectionScroll("festivals"); }}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  探索盛典
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="footer-link text-gray-400 hover:text-[#D4AF37] transition-colors duration-300 block text-center md:text-left"
                  onClick={(e) => { e.preventDefault(); handleSectionScroll("history"); }}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  奥斯卡历史
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="footer-link text-gray-400 hover:text-[#D4AF37] transition-colors duration-300 block text-center md:text-left"
                  onClick={(e) => { e.preventDefault(); handleSectionScroll("about"); }}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  关于我们
                </motion.a>
              </li>
            </ul>
          </div>
          
          {/* 右侧：社交媒体链接 */}
          <div className="text-center md:text-right">
            <h3 className="text-lg font-semibold text-white mb-4">关注我们</h3>
            <div className="flex justify-center md:justify-end space-x-4 mb-6">
              <motion.a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37] transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Facebook"
              >
                <i className="fa-brands fa-facebook-f"></i>
              </motion.a>
              <motion.a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37] transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Twitter"
              >
                <i className="fa-brands fa-twitter"></i>
              </motion.a>
              <motion.a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37] transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Instagram"
              >
                <i className="fa-brands fa-instagram"></i>
              </motion.a>
              <motion.a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37] transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="YouTube"
              >
                <i className="fa-brands fa-youtube"></i>
              </motion.a>
            </div>
            <p className="text-gray-400">订阅我们的新闻简报</p>
            <div className="flex mt-3 justify-center md:justify-end">
              <input 
                type="email" 
                placeholder="您的邮箱地址"className="px-4 py-2 bg-white/5 border border-white/10 rounded-l-md text-white focus:outline-none focus:border-[#D4AF37] w-full max-w-xs"
              />
              <button className="px-4 py-2 bg-[#D4AF37] text-black font-medium rounded-r-md hover:bg-[#E6C750] transition-colors duration-300">
                订阅
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="copyright text-gray-500 text-sm mb-4 md:mb-0">
            © 2025 奥斯卡电影节. 保留所有权利.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-gray-400 text-sm">隐私政策</a>
            <a href="#" className="text-gray-500 hover:text-gray-400 text-sm">使用条款</a>
            <a href="#" className="text-gray-500 hover:text-gray-400 text-sm">联系我们</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;