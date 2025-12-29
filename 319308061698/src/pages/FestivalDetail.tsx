import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { OscarDataContext } from "@/contexts/authContext";

export default function FestivalDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getFestivalById } = useContext(OscarDataContext);
  
  const festival = getFestivalById(id || "");
  
  if (!festival) {
    return (
      <div className="container mx-auto py-16 text-center">
        <h1 className="text-2xl mb-4">无法找到该电影节信息</h1>
        <button 
          onClick={() => navigate("/")}
          className="px-6 py-2 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-300 uppercase text-sm tracking-wider rounded"
        >
          返回首页
        </button>
      </div>
    );
  }
  
  const handleFilmClick = (filmId: string) => {
    navigate(`/film/${filmId}`);
  };
  
  const handlePersonClick = (personId: string) => {
    navigate(`/person/${personId}`);
  };
  
  const handleBackToHome = () => {
    navigate("/");
  };
  
  const handleBackToFestivalList = () => {
    navigate("/");
  };
  
  return (
    <div className="container mx-auto py-16">
      <div className="breadcrumb mb-8">
        <a href="#" onClick={(e) => { e.preventDefault(); handleBackToHome(); }} className="text-[#D4AF37] hover:underline">首页</a> &gt; <span className="text-gray-400">{festival.name}</span>
      </div>
      
      <div className="detail-header mb-12 text-center">
        <h1 className="detail-title text-4xl font-bold mb-4 text-[#D4AF37]">{festival.name}</h1>
        <div className="detail-meta text-xl mb-6 text-gray-400">举办时间：{festival.date} | 地点：{festival.location}</div>
        <p className="detail-desc max-w-3xl mx-auto text-gray-300 leading-relaxed">{festival.description}</p>
      </div>
      
      {/* 获奖影片部分 */}
      <div className="detail-section mb-12">
        <h2 className="detail-section-title text-3xl font-bold mb-8 text-[#D4AF37] text-center pb-2 border-b border-[#D4AF37]/30">获奖影片</h2>
        <div className="films-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {festival.films.map(film => (
            <div 
              key={film.id} 
              className="film-card bg-[rgba(255,255,255,0.05)] rounded overflow-hidden transition-all duration-300 hover:-translate-y-2 cursor-pointer"
              onClick={() => handleFilmClick(film.id)}
            >
              <div className="film-poster bg-black aspect-[2/3] overflow-hidden flex items-center justify-center">
                <img 
                  src={film.imageUrl} 
                  alt={film.title} 
                  className="w-full h-full object-contain transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="film-info p-4">
                <h3 className="film-title text-xl font-semibold mb-2 text-[#D4AF37]">{film.title}</h3>
                <p className="film-category text-gray-400">{film.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* 获奖导演部分 */}
      <div className="detail-section mb-12">
        <h2 className="detail-section-title text-3xl font-bold mb-8 text-[#D4AF37] text-center pb-2 border-b border-[#D4AF37]/30">获奖导演</h2>
        <div className="people-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {festival.directors.map(director => (
            <div 
              key={director.id} 
              className="person-card text-center bg-[rgba(255,255,255,0.05)] rounded-lg p-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_20px_rgba(212,175,55,0.15)] cursor-pointer flex flex-col items-center"
              onClick={() => handlePersonClick(director.id)}
            >
              <div className="person-img w-36 h-36 rounded-full overflow-hidden mx-auto mb-4 border-2 border-[#D4AF37] flex-shrink-0">
                <img 
                  src={director.imageUrl} 
                  alt={director.name} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=film%20director%2C%20portrait%2C%20professional&sign=ba96be1c53e9ee593b40c58f6cda1ad4";
                  }}
                />
              </div>
              <h3 className="person-name text-xl font-semibold mb-2 text-[#D4AF37]">{director.name}</h3>
              <p className="person-role text-gray-400 mb-2">{director.role}</p>
              {director.film && <p className="text-gray-500 text-sm mt-1 max-w-xs break-words">{director.film}</p>}
            </div>
          ))}
        </div>
      </div>
      
      {/* 获奖演员部分 */}
      <div className="detail-section mb-12">
        <h2 className="detail-section-title text-3xl font-bold mb-8 text-[#D4AF37] text-center pb-2 border-b border-[#D4AF37]/30">获奖演员</h2>
        <div className="people-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {festival.actors.map(actor => (
            <div 
              key={actor.id} 
              className="person-card text-center bg-[rgba(255,255,255,0.05)] rounded-lg p-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_20px_rgba(212,175,55,0.15)] cursor-pointer flex flex-col items-center"
              onClick={() => handlePersonClick(actor.id)}
            >
              <div className="person-img w-36 h-36 rounded-full overflow-hidden mx-auto mb-4 border-2 border-[#D4AF37] flex-shrink-0">
                <img 
                  src={actor.imageUrl} 
                  alt={actor.name} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=film%20actor%2C%20portrait%2C%20professional&sign=a2b0595aa6c05551e51b416167d0db93";
                  }}
                />
              </div>
              <h3 className="person-name text-xl font-semibold mb-2 text-[#D4AF37]">{actor.name}</h3>
              <p className="person-role text-gray-400 mb-2">{actor.role}</p>
              {actor.film && <p className="text-gray-500 text-sm mt-1 max-w-xs break-words">{actor.film}</p>}
            </div>
          ))}
        </div>
      </div>
      
      {/* 主要获奖名单部分 */}
      <div className="detail-section mb-12">
        <h2 className="detail-section-title text-3xl font-bold mb-8 text-[#D4AF37] text-center pb-2 border-b border-[#D4AF37]/30">主要获奖名单</h2>
        <div className="awards-container max-w-3xl mx-auto">
          <div className="award-category bg-[rgba(255,255,255,0.05)] rounded p-4">
            {festival.awards.map((award, index) => (
              <div key={index} className="award-winner flex items-center py-3 border-b border-white/5 last:border-b-0">
                <div className="winner-info flex-1">
                  <div className="winner-name font-bold text-white">{award.category}</div>
                  <div className="winner-film text-gray-400 text-sm">
                    {award.winner}
                    {award.film && <> — {award.film}</>}
                    {award.link && (
                      <>
                        {" "}
                        <span 
                          className="winner-link text-[#D4AF37] underline cursor-pointer ml-2 text-xs"
                          onClick={(e) => {
                            e.stopPropagation();
                            const isPerson = festival.directors.some(d => d.id === award.link) || festival.actors.some(a => a.id === award.link);
                            if (isPerson) {
                              handlePersonClick(award.link);
                            } else {
                              handleFilmClick(award.link);
                            }
                          }}
                        >
                          {festival.directors.some(d => d.id === award.link) || festival.actors.some(a => a.id === award.link) ? "人物介绍" : "影片介绍"}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* 返回按钮 */}
      <div className="text-center mt-12">
        <button 
          onClick={handleBackToFestivalList}
          className="px-6 py-2 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-300 uppercase text-sm tracking-wider rounded"
        >
          返回电影节列表
        </button>
      </div>
    </div>
  );
}