import { useNavigate } from "react-router-dom";
import Hero from "../components/Hero";
import FestivalIntro from "../components/FestivalIntro";
import HistoryTimeline from "../components/HistoryTimeline";
import About from "../components/About";

export default function Home() {
  const navigate = useNavigate();

  const handleFestivalClick = (festivalId: string) => {
    navigate(`/festival/${festivalId}`);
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
    <div>
      <Hero onExploreClick={() => handleSectionScroll("festivals")} />
      <FestivalIntro onFestivalClick={handleFestivalClick} />
      <HistoryTimeline id="history" />
      <About id="about" />
    </div>
  );
}