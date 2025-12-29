import { Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Home from "@/pages/Home";
import FestivalDetail from "@/pages/FestivalDetail";
import FilmDetail from "@/pages/FilmDetail";
import PersonDetail from "@/pages/PersonDetail";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/festival/:id" element={<FestivalDetail />} />
            <Route path="/film/:id" element={<FilmDetail />} />
            <Route path="/person/:id" element={<PersonDetail />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
