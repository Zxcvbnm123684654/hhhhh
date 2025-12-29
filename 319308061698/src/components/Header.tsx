import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { OscarDataContext } from "@/contexts/authContext";
import { motion } from "framer-motion";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { festivals } = useContext(OscarDataContext);
  
  // 处理滚动效果
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  const handleHomeClick = () => {
    navigate("/");
    setIsMobileMenuOpen(false);
  };
  
  const handleFestivalClick = (festivalId: string) => {
    navigate(`/festival/${festivalId}`);
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
  };
  
  const handleSectionScroll = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth"
      });
    }
    setIsMobileMenuOpen(false);
  };
  
  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[rgba(0,0,0,0.98)] py-3 shadow-lg' : 'bg-[rgba(0,0,0,0.9)] py-5 backdrop-blur-md'} border-b border-[rgba(212,175,55,0.2)]`}>
      <div className="container mx-auto px-4">
        <div className="nav-container flex justify-between items-center">
          <motion.div 
            className="logo text-2xl font-bold text-[#D4AF37] tracking-wider cursor-pointer"
            onClick={handleHomeClick}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            奥斯卡电影节
          </motion.div>
          
          {/* 桌面菜单 */}
          <div className="hidden md:flex items-center space-x-8">
            <ul className="nav-menu flex items-center space-x-6">
              <li className="nav-item">
                <a 
                  href="#" 
                  className="nav-link text-white uppercase tracking-wider px-2 py-1 relative"
                  onClick={(e) => { e.preventDefault(); handleHomeClick(); }}
                >
                  首页
                </a>
              </li>
              
              <li className="nav-item dropdown relative group">
                <a 
                  href="#" 
                  className="nav-link text-white uppercase tracking-wider px-2 py-1 relative flex items-center"
                  onClick={(e) => { e.preventDefault(); setIsDropdownOpen(!isDropdownOpen); }}
                >
                  探索盛典
                  <i className="fa-solid fa-chevron-down ml-2 text-xs transition-transform duration-300 group-hover:rotate-180"></i>
                </a>
                
                <motion.div 
                  className="dropdown-content absolute bg-[rgba(0,0,0,0.95)] min-w-[200px] shadow-lg z-10 border border-[rgba(212,175,55,0.3)] rounded-md top-full left-0 mt-1"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: isDropdownOpen ? 1 : 0, y: isDropdownOpen ? 0 : -10 }}
                  transition={{ duration: 0.3 }}
                  style={{ pointerEvents: isDropdownOpen ? "auto" : "none" }}
                >
                  {festivals.map(festival => (
                    <a 
                      key={festival.id}
                      href="#" 
                      className="block px-4 py-3 text-white hover:bg-[rgba(212,175,55,0.1)] hover:text-[#D4AF37] border-b border-white/10 last:border-b-0 transition-colors duration-200"
                      onClick={(e) => { e.preventDefault(); handleFestivalClick(festival.id); }}
                    >
                      {festival.name}
                    </a>
                  ))}
                </motion.div>
              </li>
              
              <li className="nav-item">
                <a 
                  href="#history" 
                  className="nav-link text-white uppercase tracking-wider px-2 py-1 relative"
                  onClick={(e) => { e.preventDefault(); handleSectionScroll("history"); }}
                >
                  历史
                </a>
              </li>
              
              <li className="nav-item">
                <a 
                  href="#about" 
                  className="nav-link text-white uppercase tracking-wider px-2 py-1 relative"
                  onClick={(e) => { e.preventDefault(); handleSectionScroll("about"); }}
                >
                  关于
                </a>
              </li>
            </ul>
          </div>
          
          {/* 移动端菜单按钮 */}
          <div className="flex items-center md:hidden space-x-4">
            {/* 移动端菜单按钮 */}
            <button
              className="text-white p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "关闭菜单" : "打开菜单"}
            >
              {isMobileMenuOpen ? (
                <i className="fa-solid fa-times text-xl"></i>
              ) : (
                <i className="fa-solid fa-bars text-xl"></i>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* 移动端菜单 */}
      <motion.div
        className="md:hidden bg-[rgba(0,0,0,0.98)] absolute w-full border-b border-[rgba(212,175,55,0.2)] shadow-lg"
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: isMobileMenuOpen ? "auto" : 0, opacity: isMobileMenuOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ overflow: "hidden" }}
      >
        <div className="container mx-auto px-4 py-4">
          <ul className="nav-menu-mobile flex flex-col space-y-4">
            <li>
              <a 
                href="#" 
                className="block text-white uppercase tracking-wider py-2 hover:text-[#D4AF37]"
                onClick={(e) => { e.preventDefault(); handleHomeClick(); }}
              >
                首页
              </a>
            </li>
            
            <li className="relative">
              <button
                className="flex justify-between items-center w-full text-white uppercase tracking-wider py-2 hover:text-[#D4AF37]"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                探索盛典
                <i className={`fa-solid fa-chevron-down ml-2 text-xs transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}></i>
              </button>
              
              {isDropdownOpen && (
                <ul className="mt-2 pl-4 border-l-2 border-[#D4AF37] space-y-2">
                  {festivals.map(festival => (
                    <li key={festival.id}>
                      <a 
                        href="#" 
                        className="block text-white py-1 hover:text-[#D4AF37]"
                        onClick={(e) => { e.preventDefault(); handleFestivalClick(festival.id); }}
                      >
                        {festival.name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            
            <li>
              <a 
                href="#history" 
                className="block text-white uppercase tracking-wider py-2 hover:text-[#D4AF37]"
                onClick={(e) => { e.preventDefault(); handleSectionScroll("history"); }}
              >
                历史
              </a>
            </li>
            
            <li>
              <a 
                href="#about" 
                className="block text-white uppercase tracking-wider py-2 hover:text-[#D4AF37]"
                onClick={(e) => { e.preventDefault(); handleSectionScroll("about"); }}
              >
                关于
              </a>
            </li>
          </ul>
        </div>
      </motion.div>
    </header>
  );
}

export default Header;