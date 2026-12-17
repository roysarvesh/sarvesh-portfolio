import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ExperienceSection } from "./components/bento/ExperienceSection";
import { FlagshipProjectsGrid } from "./components/bento/FlagshipProjectsGrid";
import { QualificationsVault } from "./components/bento/QualificationsVault";
import { TechnicalPillarsBento } from "./components/bento/TechnicalPillarsBento";
import { CommandPalette } from "./components/interactive/CommandPalette";
import { CreativeAnimationLab } from "./components/interactive/CreativeAnimationLab";
import { HeroSection } from "./components/interactive/HeroSection";
import { KineticMarquee } from "./components/interactive/KineticMarquee";
import { LiveGitHubExplorer } from "./components/interactive/LiveGitHubExplorer";
import { ProjectArchitectureDrawer } from "./components/interactive/ProjectArchitectureDrawer";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { Toast } from "./components/layout/Toast";
import { PROFILE } from "./data/portfolioData";
import type { FlagshipProject, ThemeMode } from "./types/portfolio";

const THEME_STORAGE_KEY = "sarvesh-portfolio-theme";

function getInitialTheme(): ThemeMode {
  if (typeof document !== "undefined") {
    return document.documentElement.classList.contains("dark") ? "dark" : "light";
  }
  return "dark";
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [selectedProject, setSelectedProject] = useState<FlagshipProject | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write restriction errors
    }
  }, [theme]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2800);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      showToast(next === "light" ? "Switched to Light Mode" : "Switched to Dark Mode");
      return next;
    });
  }, [showToast]);

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = PROFILE.email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
      setEmailCopied(true);
      showToast(`Copied ${PROFILE.email} to clipboard`);
      window.setTimeout(() => setEmailCopied(false), 2600);
    } catch {
      showToast(`Email: ${PROFILE.email}`);
    }
  }, [showToast]);

  useEffect(() => {
    const handleGlobalKeys = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const isInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      } else if (e.key === "/" && !isInput && !isCommandOpen) {
        e.preventDefault();
        setIsCommandOpen(true);
      }
    };
    window.addEventListener("keydown", handleGlobalKeys);
    return () => window.removeEventListener("keydown", handleGlobalKeys);
  }, [isCommandOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
        <Navbar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onOpenCommandPalette={() => setIsCommandOpen(true)}
        />

        <main>
          <HeroSection onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />
          <KineticMarquee />
          <ExperienceSection />
          <CreativeAnimationLab theme={theme} />
          <TechnicalPillarsBento />
          <FlagshipProjectsGrid onSelectProject={setSelectedProject} />
          <QualificationsVault />
          <LiveGitHubExplorer />
        </main>

        <Footer onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />

        <ProjectArchitectureDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <CommandPalette
          isOpen={isCommandOpen}
          onClose={() => setIsCommandOpen(false)}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onSelectProject={setSelectedProject}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
        />

        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
}

export default App;
