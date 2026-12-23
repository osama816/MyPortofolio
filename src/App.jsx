import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";

import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/footer";
import NotFound from "./components/NotFound";
import { useTheme } from "./components/DarkMode";

import { SmoothScrollProvider } from "./components/ui/SmoothScrollProvider";
import { AmbientBackground } from "./components/ui/AmbientBackground";
import { CustomCursor } from "./components/ui/CustomCursor";
import { ScrollHUD } from "./components/ui/ScrollHUD";
import { Preloader } from "./components/ui/Preloader";
import { CommandPalette } from "./components/ui/CommandPalette";

import "./App.css";

function PortfolioPage() {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setCommandOpen(true);
    window.addEventListener("open-command-palette", onOpen);
    return () => window.removeEventListener("open-command-palette", onOpen);
  }, []);

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen">
        <Preloader />
        <AmbientBackground />
        <CustomCursor />
        <ScrollHUD />

        <Toaster
          position="top-center"
          theme={isDarkMode ? "dark" : "light"}
          richColors
        />

        <Header
          isDarkMode={isDarkMode}
          onToggleTheme={toggleDarkMode}
          onOpenCommand={() => setCommandOpen(true)}
        />

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          isDarkMode={isDarkMode}
          onToggleTheme={toggleDarkMode}
        />

        <main>
          <Home isDarkMode={isDarkMode} />
          <About />
          <Skills />
          <Projects />
          <Certificates />
          <Contact />
        </main>

        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
