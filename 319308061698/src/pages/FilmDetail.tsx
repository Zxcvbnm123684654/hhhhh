import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { OscarDataContext } from "@/contexts/authContext";

export default function FilmDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getFilmById, festivals } = useContext(OscarDataContext);
  
  const film = getFilmById(id || "");
  
  // 查找影片所属的电影节
  const festival = festivals.find(f => f.films.some(film => film.id === id));
  
  if (!film) {
    return (
      <div className="container mx-auto py-16 text-center">
        <h1 className="text-2xl mb-4">无法找到该影片信息</h1>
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
        <span className="text-gray-400 ml-2">{film.title}</span>
      </div>
      
      <div className="detail-header mb-12 text-center">
        <h1 className="detail-title text-4xl font-bold mb-4 text-[#D4AF37]">{film.title}</h1>
        <div className="detail-meta text-xl mb-6 text-gray-400">{film.year} | {film.genre} | {film.duration}</div>
        <div className="detail-desc max-w-4xl mx-auto text-left">
          {/* 影片简介段落 */}
          <p className="text-gray-300 leading-relaxed mb-8">
            {film.description.split('\n\n')[0]}
          </p>
          
          {/* 通用内容结构 - 根据电影内容自动显示不同部分 */}
          {film.id === "everything-everywhere" && (
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">剧情简介</h2>
              
              {/* 故事的主人公与生活困境 */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4 text-[#D4AF37]">故事的主人公与生活困境</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  {film.description.split('\n\n')[2]}
                </p>
                <p className="text-gray-300 leading-relaxed">
                  {film.description.split('\n\n')[3]}
                </p>
              </div>
              
              {/* 多重宇宙的呈现与意义 */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4 text-[#D4AF37]">多重宇宙的呈现与意义</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  {film.description.split('\n\n')[4]}
                </p>
                <p className="text-gray-300 leading-relaxed">
                  {film.description.split('\n\n')[5]}
                </p>
              </div>
              
              {/* 深层主题与角色关系 */}
              <div>
                <h3 className="text-xl font-semibold mb-4 text-[#D4AF37]">深层主题与角色关系</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  {film.description.split('\n\n')[6]}
                </p>
                <p className="text-gray-300 leading-relaxed">
                  {film.description.split('\n\n')[7]}
                </p>
              </div>
            </div>
          )}
          
          {/* 西线无战事特殊结构 */}
          {film.id === "all-quiet" && (
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">影片概述</h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                {film.description.split('\n\n')[1]}
              </p>
              
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">电影的三个战争阶段</h2>
              
              {/* 第一阶段 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">第一阶段：战争初期的理想与幻灭</h3>
                <p className="text-gray-300 leading-relaxed">
                  1914年，随着第一次世界大战的爆发，德皇威廉二世的军队在东、西两线分别与俄、法、英等国展开激战。与东线战场不同，西线自战争伊始便深陷堑壕战泥潭，直至1918年11月战争结束，整个前线几乎没有实质性进展。在这场残酷的战争中，超过300万士兵丧生，其中就包括19岁的德国小镇青年保罗及其同学凯姆利希、穆勒等人。他们怀揣着简单而纯粹的爱国热情，在校长的激昂演说下，纷纷报名参军，怀揣着直捣黄龙、为国奋战的崇高理想，奔赴前线。
                </p>
              </div>
              
              {/* 第二阶段 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">第二阶段：战争中期的麻木与疲惫</h3>
                <p className="text-gray-300 leading-relaxed">
                  接下来是战争中期，保罗在战场上结识了新朋友，他们在无战事时尝试农民家里的鹅肉，为战友们朗读妻子的来信。然而，西线战事的持续无果让保罗逐渐失去了激情，他开始变得麻木。一轮轮的进攻与撤退，让保罗感到无尽的疲惫。
                </p>
              </div>
              
              {/* 第三阶段 */}
              <div className="bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">第三阶段：战争后期的绝望与牺牲</h3>
                <p className="text-gray-300 leading-relaxed">
                  最后是战争后期，和平协议即将签署，但在停战前的最后一刻，仍有狂热的军官发动进攻。恐惧的保罗在战争结束前夕倒下，他的军牌也被新兵捡起。整部电影以保罗的视角，展现了他在战争中一次次面对战友的阵亡，最终自己也成为了这场战争的牺牲品。
                </p>
              </div>
            </div>
          )}
         
          {/* 吉尔莫·德尔·托罗的匹诺曹特殊结构 */}
          {film.id === "pinocchio" && (
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">剧情简介</h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                {film.description.split('\n\n')[1]}
              </p>
              
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">影片特色</h2>
              
              {/* 暗黑奇幻美学 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">暗黑奇幻美学</h3>
                <p className="text-gray-300 leading-relaxed">
                  与迪士尼 1940 年版《匹诺曹》的天真风格不同，这部影片的美术风格弥漫着哥特式的阴郁质感。匹诺曹的外形粗粝，带有一丝恐惧，让冒险故事多了现实意味，更像是一则映照着现实世界的寓言。
                </p>
              </div>
              
              {/* 独特的亲子关系刻画 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">独特的亲子关系刻画</h3>
                <p className="text-gray-300 leading-relaxed">
                  杰佩托对匹诺曹的情感并非一开始就充满厚爱，而是逐渐升温的。匹诺曹在渴望父爱与自我否定中，逐渐意识到自己不是卡洛的替代品，最终以纯粹的情感叩问着杰佩托冰封的心，两人在经历中共同成长。
                </p>
              </div>
              
              {/* 现实主题映射 */}
              <div className="bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">现实主题映射</h3>
                <p className="text-gray-300 leading-relaxed">
                  影片通过匹诺曹与马戏团老板、纳粹军官等成人的互动，展现了成人世界对儿童的情感、金钱和权力的三重规训，影射了当下家庭教育和社会教育的缺失，将亲子关系的恒久命题重新摆在观众面前。
                </p>
              </div>
            </div>
          )}
          
          {/* 纳瓦尔尼特殊结构 */}
          {film.id === "navalny" && (
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">剧情梗概</h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                {film.description.split('\n\n')[1]}
              </p>
              
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">影片特色</h2>
              
              {/* 真实调查与紧张叙事 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">真实调查与紧张叙事</h3>
                <p className="text-gray-300 leading-relaxed">
                  将纪录片与 "谍战" 元素结合，通过电话追踪、信息挖掘等情节，使观众仿佛置身于一场真实的侦探行动中，节奏紧凑、悬念感强。
                </p>
              </div>
              
              {/* 人物与家庭视角 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">人物与家庭视角</h3>
                <p className="text-gray-300 leading-relaxed">
                  不仅展现纳瓦尔尼的政治活动，也刻画了他与家人的关系，特别是妻子尤利娅在整个过程中的支持与担忧，使人物形象更为立体。
                </p>
              </div>
              
              {/* 政治背景映射 */}
              <div className="bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">政治背景映射</h3>
                <p className="text-gray-300 leading-relaxed">
                  影片涉及俄罗斯国内政治斗争、安全部门角色以及国际反应等议题，具有较强的现实政治色彩。
                </p>
              </div>
            </div>
          )}
          
          {/* 奥本海默特殊结构 */}
          {film.id === "oppenheimer" && (
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">剧情梗概</h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                {film.description.split('\n\n')[1]}
              </p>
              
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">影片特色</h2>
              
              {/* 非线性叙事与双线结构 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">非线性叙事与双线结构</h3>
                <p className="text-gray-300 leading-relaxed">
                  以两场关键听证会为框架，用 "裂变"（彩色，聚焦奥本海默）与 "聚变"（黑白，聚焦政敌 / 审查）交织推进，既呈现其内心挣扎，也揭示政治博弈。
                </p>
              </div>
              
              {/* 视听与主题统一 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">视听与主题统一</h3>
                <p className="text-gray-300 leading-relaxed">
                  配乐与画面常以 "裂变 / 聚变" 的动态感强化氛围，将科学概念融入叙事与视听语言，探讨科学、权力与道德的张力。
                </p>
              </div>
              
              {/* 表演与群像 */}
              <div className="bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">表演与群像</h3>
                <p className="text-gray-300 leading-relaxed">
                  基里安・墨菲对奥本海默复杂性格与内心矛盾的演绎极具张力，配角群像（马特・达蒙、小罗伯特・唐尼等）也刻画了科学家、军人、政客等不同立场间的碰撞。
                </p>
              </div>
            </div>
          )}
          
          {/* 可怜的东西特殊结构 */}
          {film.id === "poor-things" && (
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">剧情梗概</h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                {film.description.split('\n\n')[1]}
              </p>
              
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">影片特色</h2>
              
              {/* 荒诞奇幻与女性觉醒 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">荒诞奇幻与女性觉醒</h3>
                <p className="text-gray-300 leading-relaxed">
                  以弗兰肯斯坦式设定为框架，用孩童视角放大社会规训的荒谬，探讨女性身体与思想的解放。
                </p>
              </div>
              
              {/* 视觉与表演冲击力 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">视觉与表演冲击力</h3>
                <p className="text-gray-300 leading-relaxed">
                  艾玛・斯通对贝拉从天真到觉醒的演绎极具层次，配合风格化的美术与摄影，营造出荒诞又深刻的观影体验。
                </p>
              </div>
              
              {/* 主题映射 */}
              <div className="bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">主题映射</h3>
                <p className="text-gray-300 leading-relaxed">
                  通过性、金钱、权力等冲突，反思自由、平等与自我认同，既有黑色幽默，也有严肃的社会批判。
                </p>
              </div>
            </div>
          )}
          
          {/* 利益区域特殊结构 */}
          {film.id === "the-zone-of-interest" && (
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">剧情梗概</h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                {film.description.split('\n\n')[1]}
              </p>
              
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">影片特色</h2>
              
              {/* 并置与沉默的力量 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">并置与沉默的力量</h3>
                <p className="text-gray-300 leading-relaxed">
                  用田园风光与恐怖背景的视觉并置、平静对话与隐藏暴力的音效并置，营造持续的不安与讽刺。
                </p>
              </div>
              
              {/* 视角选择 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">视角选择</h3>
                <p className="text-gray-300 leading-relaxed">
                  不直接展现集中营内部，而是通过 "墙外生活" 折射暴行，强调施暴者与旁观者的日常化、平庸化，呼应汉娜·阿伦特 "平庸之恶" 的命题。
                </p>
              </div>
              
              {/* 视听风格 */}
              <div className="bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">视听风格</h3>
                <p className="text-gray-300 leading-relaxed">
                  摄影与美术营造静谧而压抑的氛围，配乐与环境声强化不适感，避免戏剧化渲染，让观众自行感受恐怖的存在。
                </p>
              </div>
            </div>
          )}
          
          {/* 你想活出怎样的人生特殊结构 */}
          {film.id === "the-boy-and-the-heron" && (
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">剧情梗概</h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                {film.description.split('\n\n')[1]}
              </p>
              
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">影片特色</h2>
              
              {/* 成长与生命哲思 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">成长与生命哲思</h3>
                <p className="text-gray-300 leading-relaxed">
                  以少年视角探讨死亡、亲情、自我认同与人生选择，融合奇幻冒险与现实困境，既有温暖治愈，也有深沉的反思。
                </p>
              </div>
              
              {/* 视觉与音乐 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">视觉与音乐</h3>
                <p className="text-gray-300 leading-relaxed">
                  画面细腻唯美，从日常景致到异世界奇观都极具表现力；久石让的配乐烘托出情感的起伏与奇幻氛围。
                </p>
              </div>
              
              {/* 主题映射 */}
              <div className="bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">主题映射</h3>
                <p className="text-gray-300 leading-relaxed">
                  隐含对二战历史的映照，以及对人与自然、权力与自由的思考，既有宫崎骏一贯的人文关怀，也有更内敛、成熟的表达。
                </p>
              </div>
            </div>
          )}
          
          {/* 阿诺拉特殊结构 */}
          {film.id === "anora" && (
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">剧情梗概</h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                {film.description.split('\n\n')[1]}
              </p>
              
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">影片特色</h2>
              
              {/* 角色塑造与社会观察 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">角色塑造与社会观察</h3>
                <p className="text-gray-300 leading-relaxed">
                  以平视视角刻画阿诺拉的复杂与鲜活，不将其简单视为 "受害者" 或 "淘金者"，同时展现寡头家族与底层执行者的多面性，打破脸谱化。
                </p>
              </div>
              
              {/* 喜剧与讽刺 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">喜剧与讽刺</h3>
                <p className="text-gray-300 leading-relaxed">
                  用荒诞情节与黑色幽默展现阶层碰撞，既有闹剧式的追逐与对抗，也有对资本、性别与移民议题的冷峻反思。
                </p>
              </div>
              
              {/* 视听风格 */}
              <div className="bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">视听风格</h3>
                <p className="text-gray-300 leading-relaxed">
                  手持摄影与生活化场景增强真实感，配乐与音效贴合角色情绪与冲突节奏。
                </p>
              </div>
            </div>
          )}
          
          {/* 粗野派特殊结构 */}
          {film.id === "the-brutalist" && (
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">剧情梗概</h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                {film.description.split('\n\n')[1]}
              </p>
              
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">影片特色</h2>
              
              {/* 建筑与人性交织 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">建筑与人性交织</h3>
                <p className="text-gray-300 leading-relaxed">
                  以 "粗野主义"（Brutalism）为视觉与精神符号，裸露混凝土与几何结构既是艺术追求，也象征资本的压迫与历史创伤。
                </p>
              </div>
              
              {/* 移民与资本批判 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">移民与资本批判</h3>
                <p className="text-gray-300 leading-relaxed">
                  聚焦战后犹太移民的双重困境 —— 逃离战争却陷入资本规训，揭示美国梦背后的阶级与权力游戏。
                </p>
              </div>
              
              {/* 表演与视听 */}
              <div className="bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">表演与视听</h3>
                <p className="text-gray-300 leading-relaxed">
                  布罗迪细腻演绎角色从理想主义到精神崩塌的过程；摄影与配乐营造压抑而冷峻的氛围，增强情感冲击。
                </p>
              </div>
            </div>
          )}
          
          {/* 猫猫的奇幻漂流特殊结构 */}
          {film.id === "cat-odyssey" && (
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">剧情</h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                剧情：大洪水摧毁家园后，一只胆小的黑猫登上一艘载有水豚、狐猴、拉布拉多犬、蛇鹫等不同动物的木船，展开寻找陆地的漂流之旅。它们从陌生、摩擦到相互信任、同舟共济，途中遭遇惊涛骇浪与废墟奇观，最终学会勇气与合作，在 "后人类" 的水世界中重新找到希望与归属。
              </p>
              
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">特色</h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                特色：全片无台词，以画面、动作与音效叙事，传递情感与主题，具有 "诺亚方舟" 式的生态寓言色彩，既适合儿童观影，也蕴含对信任、互助与环境的思考，治愈且富有深意。
              </p>
              
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">成绩与影响</h2>
              
              {/* 奖项内容 */}
              <div className="mb-6">
              </div>
              
              {/* 口碑 */}
              <div>
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">口碑</h3>
                <p className="text-gray-300 leading-relaxed">
                  以其静谧、纯粹的视听体验和跨语言的感染力，在全球引发共鸣，被视为近年动画领域的独特佳作。
                </p>
              </div>
            </div>
          )}
          
          {/* 沙丘：第二部特殊结构 */}
          {film.id === "dune-2" && (
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">剧情梗概</h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                保罗・厄崔迪（查拉梅 饰）在家族覆灭后，与契妮（赞达亚 饰）及弗雷曼人结盟，展开对哈克南家族与帕迪沙皇帝的复仇。他掌握了 "沙丘" 星球的沙虫驾驭术，借助弗雷曼人的力量组建军队，同时面对 "魁萨茨・哈德拉克" 的预言与自己的宿命。杰西卡夫人（弗格森 饰）喝下 "生命之水" 成为圣母，助力保罗赢得弗雷曼人的信仰。影片高潮是保罗与哈克南家族的决斗及对皇位的争夺，他最终在爱与宇宙命运间做出选择，完成从少年到 "李桑・阿尔 - 盖布"（救世主）的蜕变。
              </p>
              
              <h2 className="text-2xl font-bold mb-6 text-[#D4AF37] pb-2 border-b border-[#D4AF37]/30">影片特色</h2>
              
              {/* 角色与主题 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">角色与主题</h3>
                <p className="text-gray-300 leading-relaxed">
                  多线交织展现保罗的复杂性，同时刻画契妮、杰西卡等女性角色的力量；主题涉及权力、信仰、命运与生态（"水" 与香料的双重象征）。
                </p>
              </div>
              
              {/* 视听呈现 */}
              <div className="mb-6 bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">视听呈现</h3>
                <p className="text-gray-300 leading-relaxed">
                  广袤沙漠、沙虫骑行、战争场面与杰第主星的 "黑白" 风格视觉冲击力强，配合季默的配乐增强史诗感。
                </p>
              </div>
              
              {/* 奖项与成绩 */}
              <div className="bg-[rgba(0,0,0,0.3)] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-[#D4AF37]">奖项与成绩</h3>
                <p className="text-gray-300 leading-relaxed">
                  获 2025 年第 97 届奥斯卡金像奖最佳视觉效果、最佳音效等多项提名与奖项；全球票房约7.1 亿美元，商业与口碑兼备。
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* 影片海报和额外信息 */}
      {film.details && (
        <div className="detail-section mb-12">
          <h2 className="detail-section-title text-3xl font-bold mb-8 text-[#D4AF37] text-center pb-2 border-b border-[#D4AF37]/30">影片详情</h2>
          <div className="film-details max-w-4xl mx-auto text-left text-gray-300">
            {/* 这里可以添加更多影片详情内容 */}
          </div>
        </div>
      )}
      
      {/* 获奖情况 */}
      {film.awards && film.awards.length > 0 && (
       <div className="detail-section mb-12">
         <h2 className="detail-section-title text-3xl font-bold mb-8 text-[#D4AF37] text-center pb-2 border-b border-[#D4AF37]/30">获奖情况</h2>
         <div className="awards-container max-w-2xl mx-auto">
           <div className="bg-[rgba(255,255,255,0.05)] rounded-lg p-6 shadow-lg">
             {film.awards.map((award, index) => (
               <div key={index} className="py-4 border-b border-white/5 last:border-b-0">
                 <div className="winner-name font-bold text-[#D4AF37] text-lg mb-2">{award.category}</div>
                 <div className="winner-film text-gray-300">{award.winner}</div>
               </div>
             ))}
           </div>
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
                    
