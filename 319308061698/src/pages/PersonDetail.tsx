import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { OscarDataContext } from "@/contexts/authContext";

export default function PersonDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getPersonById, festivals } = useContext(OscarDataContext);
  
  const person = getPersonById(id || "");
  let festival = null;
  
  // 查找人物所属的电影节
  for (const f of festivals) {
    if (f.directors.some(d => d.id === id) || f.actors.some(a => a.id === id)) {
      festival = f;
      break;
    }
  }
  
  if (!person) {
    return (
      <div className="container mx-auto py-16 text-center">
        <h1 className="text-2xl mb-4">无法找到该人物信息</h1>
        <button 
          onClick={() => navigate("/")}
          className="px-6 py-2 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-300 uppercase text-sm tracking-wider rounded"
        >
          返回首页
        </button>
      </div>
    );
  }

  
  const handleBackToHome = () => {
    navigate("/");
  };
  
  const handleBackToFestival = () => {
    if (festival) {
      navigate(`/festival/${festival.id}`);
    } else {
      navigate("/");
    }
  };
  
  const handleFilmClick = (filmId: string) => {
    navigate(`/film/${filmId}`);
  };
  
  return (
    <div className="container mx-auto py-16">
      <div className="breadcrumb mb-8">
        <a href="#" onClick={(e) => { e.preventDefault(); handleBackToHome(); }} className="text-[#D4AF37] hover:underline">首页</a> &gt; 
        {festival && (
          <>
            <a href="#" onClick={(e) => { e.preventDefault(); handleBackToFestival(); }} className="text-[#D4AF37] hover:underline ml-2">
              {festival.name}
            </a> &gt; 
          </>
        )}
        <span className="text-gray-400 ml-2">{person.name}</span>
      </div>
      
       <div className="detail-header mb-12 text-center">
        <div className="person-img w-48 h-48 rounded-full overflow-hidden mx-auto mb-6 border-4 border-[#D4AF37]">
          <img 
            src={person.imageUrl} 
            alt={person.name} 
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=film%20personality%2C%20portrait%2C%20professional&sign=b9aec1e15669af54c6a1aed493fd10f6";
            }}
          />
        </div>
        <h1 className="detail-title text-4xl font-bold mb-4 text-[#D4AF37]">{person.name}</h1>
        <div className="detail-meta text-xl mb-6 text-gray-400">{person.role}</div>
        <div className="max-w-3xl mx-auto">
          <p className="detail-desc text-gray-300 leading-relaxed whitespace-pre-line">{person.description}</p>
        </div>
      </div>
      
      {/* 代表作品 */}
      {(person.films && person.films.length > 0) && (
        <div className="detail-section mb-12">
          <h2 className="detail-section-title text-3xl font-bold mb-8 text-[#D4AF37] text-center pb-2 border-b border-[#D4AF37]/30">代表作品</h2>
          <div className="films-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {person.films.map(film => (
              <div 
                key={film.id} 
                className="film-card bg-[rgba(255,255,255,0.05)] rounded overflow-hidden transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                onClick={() => handleFilmClick(film.id)}
              >
                <div className="film-poster h-80 overflow-hidden">
                  <img 
                    src={film.imageUrl} 
                    alt={film.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="film-info p-4">
                  <h3 className="film-title text-xl font-semibold mb-2 text-[#D4AF37]">{film.title}</h3>
                  <p className="film-category text-gray-400">{film.year}</p>
                </div></div>
            ))}
          </div>
        </div>
      )}
      
      {/* 返回按钮 */}
      <div className="text-center mt-12">
        <button 
          onClick={handleBackToFestival}
          className="px-6 py-2 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-300 uppercase text-sm tracking-wider rounded"
        >
          {festival ? `返回${festival.name}` : "返回首页"}
        </button>
      </div>
    </div>
  );
}