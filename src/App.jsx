import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "./components/Sidebar.jsx";
import HomeView from "./pages/HomeView.jsx";
import ProjectsView from "./pages/ProjectsView.jsx";
import ContactView from "./pages/ContactView.jsx";
import GlassLoader from "./components/GlassLoader.jsx";
import { useState } from "react";

export default function App() {
  const [ isLoading, setIsLoading ] = useState(true);
  const fadeInUpPreset = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: false, margin: "-15% 0px" },
    transition: { duration: 0.6, ease: "easeOut"}
  };
  return (
    <>
    {
      <AnimatePresence mode="wait">
        {
          isLoading && <GlassLoader onComplete={() => setIsLoading(false)} />
        }
      </AnimatePresence>
    }
    <div className="min-h-screen bg-zinc-50 text-zinc-950 antialiased flex flex-col md:flex-row scroll-smooth">
      <Sidebar />
      <main className="flex-1 md:pl-64">
        <div className="max-w-3xl mx-auto px-6 pb-24 space-y-24">
          <motion.section 
          id="home" 
          className="scroll-mt-24 pt-12"
          {...fadeInUpPreset}
          >
            <HomeView />
          </motion.section>
          <hr className="border-zinc-200" />
          <motion.section 
          id="projects" 
          className="scroll-mt-24"
          {...fadeInUpPreset}
          >
            <ProjectsView />
          </motion.section>
          <motion.section 
          id="contact" 
          className="scroll-mt-24"
          {...fadeInUpPreset}
          >
            <ContactView />
          </motion.section>
        </div>
      </main>
    </div>
    </>
  );
}