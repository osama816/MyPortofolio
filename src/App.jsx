import { useCallback, useEffect, useRef, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Toaster } from "sonner";

import { meadowAudio } from "./utils/meadowAudio";
import { TopCompassNav } from "./components/storybook/TopCompassNav";
import { HeroMeadow } from "./components/storybook/HeroMeadow";
import { SelectedWorksMeadow } from "./components/storybook/SelectedWorksMeadow";
import { StackedFolders } from "./components/storybook/StackedFolders";
import { MindKeychain } from "./components/storybook/MindKeychain";
import { SkyLimitsBanner } from "./components/storybook/SkyLimitsBanner";
import { BurgundyAllWorks } from "./components/storybook/BurgundyAllWorks";
import { CertificatesShowcase } from "./components/storybook/CertificatesShowcase";
import { AboutMeadowJournal } from "./components/storybook/AboutMeadowJournal";
import { ContactSky } from "./components/storybook/ContactSky";
import skyTwilight from "./assets/studio/sky-twilight.jpg";
import NotFound from "./components/NotFound";

import "./App.css";

const VIEW_PORTAL_COLORS = {
  home: "#17223B",
  "systems-intro": "#141B2D",
  "systems-flow": "#F6F3EC",
  "all-works": "#141B2D",
  certificates: "#0E1525",
  about: "#3C2819",
  contact: "#0F172A",
};

function StorybookPortfolio() {
  const [activeView, setActiveView] = useState("home");
  const [soundPlaying, setSoundPlaying] = useState(false);
  const [portal, setPortal] = useState(null);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  /**
   * Cinema-grade transition between Studio rooms:
   * - Default "iris" mode: circular zoom wipe expanding from the clicked studio object.
   * - "laptop-dive" mode: lets SelectedWorksMeadow push the camera right inside the laptop monitor before seamless crossfade.
   */
  const transitionToView = useCallback((nextView, options = {}) => {
    clearTimers();

    const mode = options.mode || "iris";
    const cx =
      typeof options.x === "number" ? options.x : window.innerWidth * 0.5;
    const cy =
      typeof options.y === "number" ? options.y : window.innerHeight * 0.5;
    const radius =
      Math.hypot(
        Math.max(cx, window.innerWidth - cx),
        Math.max(cy, window.innerHeight - cy)
      ) + 48;

    if (!options.fromPopState && window.history?.state?.view !== nextView) {
      window.history.pushState(
        { view: nextView },
        "",
        nextView === "home" ? window.location.pathname : `#${nextView}`
      );
    }

    if (mode === "laptop-dive") {
      const diveDelay = options.delayMs ?? 420;
      const tStart = setTimeout(() => {
        setPortal({
          key: Date.now(),
          mode: "fade",
          phase: "expand",
          x: cx,
          y: cy,
          size: radius * 2,
          color: options.color || "#F6F3EC",
        });
      }, diveDelay);

      const tSwap = setTimeout(() => {
        document.documentElement.style.scrollBehavior = "auto";
        setActiveView(nextView);
        window.scrollTo({ top: 0, behavior: "instant" });
        requestAnimationFrame(() => {
          window.scrollTo({ top: 0, behavior: "instant" });
          document.documentElement.style.scrollBehavior = "";
        });
        setPortal((prev) => (prev ? { ...prev, phase: "reveal" } : null));
      }, diveDelay + 220);

      const tEnd = setTimeout(() => {
        setPortal(null);
      }, diveDelay + 480);

      timersRef.current.push(tStart, tSwap, tEnd);
      return;
    }

    setPortal({
      key: Date.now(),
      mode: "iris",
      phase: "expand",
      x: cx,
      y: cy,
      size: radius * 2,
      color: options.color || VIEW_PORTAL_COLORS[nextView] || "#141B2D",
    });

    const t1 = setTimeout(() => {
      document.documentElement.style.scrollBehavior = "auto";
      setActiveView(nextView);
      window.scrollTo({ top: 0, behavior: "instant" });
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
        document.documentElement.style.scrollBehavior = "";
      });
      setPortal((prev) => (prev ? { ...prev, phase: "reveal" } : null));
    }, 390);

    const t2 = setTimeout(() => {
      setPortal(null);
    }, 760);

    timersRef.current.push(t1, t2);
  }, []);

  useEffect(() => {
    window.history.replaceState({ view: "home" }, "", window.location.pathname);

    const onPopState = (e) => {
      const target = e.state?.view || "home";
      transitionToView(target, { fromPopState: true });
    };

    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("popstate", onPopState);
      clearTimers();
      meadowAudio.stop();
    };
  }, [transitionToView]);

  const handleToggleSound = () => {
    const next = meadowAudio.toggle();
    setSoundPlaying(next);
  };

  return (
    <div className="relative min-viewport-lock bg-[#141B2D] text-[#1E221B]">
      <Toaster position="top-center" richColors />

      <TopCompassNav
        activeView={activeView}
        soundPlaying={soundPlaying}
        onToggleSound={handleToggleSound}
        onReturnHome={(evt) =>
          transitionToView("home", {
            x: evt?.clientX ?? 80,
            y: evt?.clientY ?? 36,
          })
        }
        onNavigateView={(view, evt) =>
          transitionToView(view, {
            x: evt?.clientX ?? window.innerWidth - 80,
            y: evt?.clientY ?? 36,
          })
        }
      />

      <main>
        {/* 1. MAIN STUDIO ROOM (The ONLY view rendered on landing; each icon unlocks its dedicated room!) */}
        {activeView === "home" && (
          <HeroMeadow
            soundPlaying={soundPlaying}
            onToggleSound={handleToggleSound}
            onOpenLaptop={(coords) =>
              transitionToView("systems-intro", {
                ...coords,
                color: "#141B2D",
              })
            }
            onOpenCertificates={(coords) =>
              transitionToView("certificates", {
                ...coords,
                color: "#0E1525",
              })
            }
            onOpenNotebook={(coords) =>
              transitionToView("about", {
                ...coords,
                color: "#3C2819",
              })
            }
            onOpenContact={(coords) =>
              transitionToView("contact", {
                ...coords,
                color: "#0F172A",
              })
            }
          />
        )}

        {/* 2A. SELECTED SYSTEMS LAPTOP ROOM (Opened strictly by clicking Laptop on Studio Desk) */}
        {activeView === "systems-intro" && (
          <SelectedWorksMeadow
            onOpenFolders={(opts) =>
              transitionToView("systems-flow", {
                ...opts,
                mode: "laptop-dive",
                color: "#F6F3EC",
              })
            }
          />
        )}

        {/* 2B. SYSTEMS WORKFLOW (Opened strictly by clicking the open Laptop inside Selected Systems:
             3 Flagship Sticky Folders -> scroll to A Sneak Peek At My Stack -> Twilight Sky Horizon) */}
        {activeView === "systems-flow" && (
          <div className="bg-[#F6F3EC]">
            <StackedFolders
              onOpenAllWorks={(coords) =>
                transitionToView("all-works", {
                  ...coords,
                  color: "#141B2D",
                })
              }
            />

            {/* Continuous Twilight Sky flowing seamlessly behind Tech Stack & Horizon Finale */}
            <div className="relative overflow-x-clip bg-[#192344]">
              <div
                aria-hidden="true"
                className="pointer-events-none sticky top-0 z-0 viewport-lock w-full overflow-hidden"
              >
                <img
                  src={skyTwilight}
                  alt=""
                  className="cloud-drift h-full w-full object-cover"
                />
                <div className="sunset-wash absolute inset-0 bg-gradient-to-b from-[#0F172A]/35 via-[#D97706]/10 to-transparent" />
                <svg
                  viewBox="0 0 260 90"
                  style={{ animationDelay: "-8s" }}
                  className="cloud-pass-med absolute top-[18%] left-0 w-[260px] opacity-25"
                >
                  <path
                    d="M28 72 H225 C242 72 252 60 245 45 C239 32 222 29 211 33 C205 14 185 4 166 11 C156 14 149 21 145 29 C136 18 118 14 103 22 C93 27 88 36 86 44 C70 38 50 44 43 57 C32 56 22 63 28 72 Z"
                    fill="#FDE68A"
                  />
                </svg>
                <svg
                  viewBox="0 0 200 70"
                  style={{ animationDelay: "-22s" }}
                  className="cloud-pass-slow absolute bottom-[20%] left-0 w-[210px] opacity-25"
                >
                  <path
                    d="M20 56 H176 C190 56 196 46 188 36 C181 28 168 28 161 32 C155 16 138 10 124 17 C114 22 109 28 107 34 C95 24 78 25 69 35 C58 30 43 36 39 45 C28 45 16 49 20 56 Z"
                    fill="#FFFFFF"
                  />
                </svg>
              </div>

              <div className="relative z-10 negative-viewport-offset">
                <MindKeychain />

                <SkyLimitsBanner
                  onBackToFolders={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                  onReturnHome={(e) =>
                    transitionToView("home", {
                      x: e?.clientX,
                      y: e?.clientY,
                      color: "#17223B",
                    })
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* 2C. ALL WORKS ARCHIVE ROOM (Opened EXCLUSIVELY by clicking the All Works folder tab!) */}
        {activeView === "all-works" && (
          <BurgundyAllWorks
            onBackToFolders={(e) =>
              transitionToView("systems-flow", {
                x: e?.clientX,
                y: e?.clientY,
                color: "#F6F3EC",
              })
            }
            onReturnHome={(e) =>
              transitionToView("home", {
                x: e?.clientX,
                y: e?.clientY,
                color: "#17223B",
              })
            }
          />
        )}

        {/* 3. CERTIFICATES GALLERY ROOM (Opened strictly by clicking Window Certificate Frame) */}
        {activeView === "certificates" && <CertificatesShowcase />}

        {/* 4. ABOUT JOURNAL ROOM (Opened strictly by clicking Open Notebook on Desk) */}
        {activeView === "about" && (
          <AboutMeadowJournal
            onGoToContact={() =>
              transitionToView("contact", { color: "#0F172A" })
            }
          />
        )}

        {/* 5. CONTACT ROOM (Opened strictly by clicking Headphones on Desk) */}
        {activeView === "contact" && <ContactSky />}
      </main>

      {/* Global GPU-Accelerated Iris Portal or Laptop Screen Dive Curtain */}
      <AnimatePresence>
        {portal &&
          (portal.mode === "fade" ? (
            <motion.div
              key={portal.key}
              initial={{ opacity: 0 }}
              animate={{ opacity: portal.phase === "expand" ? 1 : 0 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: portal.phase === "expand" ? 0.22 : 0.26,
                ease: "easeInOut",
              }}
              style={{ backgroundColor: portal.color }}
              className="pointer-events-none fixed inset-0 z-[160]"
            />
          ) : (
            <motion.div
              key={portal.key}
              initial={{ scale: 0, opacity: 0.96 }}
              animate={
                portal.phase === "expand"
                  ? { scale: 1, opacity: 1 }
                  : { scale: 1.05, opacity: 0 }
              }
              exit={{ opacity: 0 }}
              transition={{
                duration: portal.phase === "expand" ? 0.39 : 0.35,
                ease: portal.phase === "expand" ? [0.76, 0, 0.24, 1] : "easeOut",
              }}
              style={{
                left: portal.x - portal.size / 2,
                top: portal.y - portal.size / 2,
                width: portal.size,
                height: portal.size,
                backgroundColor: portal.color,
              }}
              className="pointer-events-none fixed z-[160] rounded-full shadow-[0_0_80px_rgba(253,230,138,0.28)]"
            />
          ))}
      </AnimatePresence>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<StorybookPortfolio />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
