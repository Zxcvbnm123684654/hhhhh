import { motion } from "framer-motion";

interface TimelineItemProps {
  year: string;
  content: string;
  isLeft: boolean;
  index: number;
}

const TimelineItem = ({ year, content, isLeft, index }: TimelineItemProps) => {
  // 动画变体
  const itemVariants = {
    hidden: { opacity: 0, x: isLeft ? -50 : 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        delay: index * 0.1,
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };
  
  return (
    <motion.div 
      className={`timeline-item ${isLeft ? 'left' : 'right'}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={itemVariants}
    >
      <div className="timeline-content bg-[rgba(255,255,255,0.03)] p-6 rounded-xl border border-white/5 backdrop-blur-sm hover:border-[#D4AF37]/50 transition-colors duration-300">
        <div className="timeline-year font-bold text-[#D4AF37] text-xl mb-3">{year}</div>
        <p className="text-gray-300 leading-relaxed">{content}</p>
      </div>
    </motion.div>
  );
};

interface HistoryTimelineProps {
  id?: string;
}

const HistoryTimeline = ({ id }: HistoryTimelineProps) => {
  const timelineItems = [
    {
      year: "1929年",
      content: "首届奥斯卡颁奖典礼在好莱坞罗斯福酒店举行，仅持续15分钟，颁发15个奖项，没有媒体在场。",
      isLeft: true
    },
    {
      year: "1930年代",
      content: "1930年，洛杉矶一家电台对颁奖礼进行了1小时直播。1933年，颁奖礼开始在美国全国各电台播出。",
      isLeft: false
    },
    {
      year: "1944年",
      content: "奥斯卡奖全程实况由美国广播公司向美国全国播出。",
      isLeft: true
    },
    {
      year: "1953年",
      content: "第25届奥斯卡首次进行电视直播，这也是首次在好莱坞和纽约同步举行。",
      isLeft: false
    },
    {
      year: "1966年",
      content: "奥斯卡颁奖礼首次进行彩色电视直播。",
      isLeft: true
    },
    {
      year: "1970年代-1980年代",
      content: "奥斯卡成为全球瞩目的电影盛事，观众遍及全球。1981年，因里根总统遇刺，颁奖礼推迟24小时举行。",
      isLeft: false
    },
    {
      year: "2000年代至今",
      content: "奥斯卡颁奖礼观众遍及全球，近年来全球观众总数接近10亿人。颁奖礼不仅是电影奖项，更成为时尚风向标和广告商竞相争夺的黄金时段。",
      isLeft: true
    }
  ];
  
  return (
    <section className="section py-24 bg-[#0a0a0a] relative" id={id}>
      {/* 装饰性背景元素 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=golden%20oscar%20statue%20silhouette%20on%20dark%20background&sign=02e8e0a3ecb0664eea7b76ca511b1ae1')] bg-cover bg-center opacity-5"></div>
        
        {/* 装饰性金色光晕 */}
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-[#D4AF37]/5 rounded-full filter blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block mb-3">
            <span className="text-[#D4AF37] text-sm uppercase tracking-[0.2em] font-light border border-[#D4AF37]/30 px-4 py-1 rounded-full">
              历史回顾
            </span>
          </div>
          <h2 className="section-title text-4xl md:text-5xl font-bold text-white mb-6">
            奥斯卡历史
          </h2>
          <div className="detail-desc max-w-3xl mx-auto">
            <p className="text-gray-300 mb-4 leading-relaxed">
              奥斯卡金像奖，正式名称为学院奖，是由美国电影艺术与科学学院主办的电影奖项。首届奥斯卡颁奖典礼于1929年举行，至今已成为全球最具影响力的电影奖项之一。
            </p>
            <p className="text-gray-300 leading-relaxed">
              奥斯卡奖旨在表彰在电影产业的各个方面表现出色的个人和作品，包括表演、导演、编剧、技术成就等。小金人雕像已成为电影界最高荣誉的象征。
            </p>
          </div>
        </motion.div>
        
        {/* 时间线 */}
        <div className="timeline max-w-4xl mx-auto relative">
          {/* 时间线中心线 */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#D4AF37]/80 via-[#D4AF37]/50 to-[#D4AF37]/20"></div>
          
          {timelineItems.map((item, index) => (
            <TimelineItem 
              key={index} 
              year={item.year} 
              content={item.content} 
              isLeft={item.isLeft} 
              index={index}
            />
          ))}
        </div>
        
        <motion.div
          className="detail-section mt-24"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="detail-section-title text-3xl font-bold mb-8 text-white text-center pb-2 border-b border-white/10 inline-block mx-auto">
            奥斯卡的历史意义
          </h2>
          <div className="detail-desc max-w-3xl mx-auto text-left bg-[rgba(0,0,0,0.3)] p-8 rounded-2xl border border-white/5 backdrop-blur-sm">
            <p className="text-gray-300 mb-5 leading-relaxed">
              从1929年至今，美国经历了经济大萧条、第二次世界大战和越战等重要历史时期，不过奥斯卡奖颁奖礼却从未中断，只在1938年、1968年和1981年推迟举行过3次。
            </p>
            <p className="text-gray-300 mb-5 leading-relaxed">
              从奥斯卡奖历年的获奖及获提名影片中也能看出，美国电影界人士一直以自己的方式或讴歌、或暗讽、或影射社会现实。以第二次世界大战为例，美国电影艺术与科学学会在1941年首设纪录片单元，此后连续7届获得这一奖项的纪录片题材都与二战有关。
            </p>
            <p className="text-gray-300 leading-relaxed">
              随有声影片应运而生的奥斯卡奖见证了电影从无声至有声、从黑白至彩色、从胶片到数码拍摄的技术沿革，也见证了美国电影史上歌舞片、黑帮片和西部片等类型电影"各领风骚"的年代。
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HistoryTimeline;