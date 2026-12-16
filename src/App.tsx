import { useCallback, useEffect, useRef, useState } from "react";
import { FlagshipProjectsGrid } from "./components/bento/FlagshipProjectsGrid";
import { QualificationsVault } from "./components/bento/QualificationsVault";
import { TechnicalPillarsBento } from "./components/bento/TechnicalPillarsBento";
import { CommandPalette } from "./components/interactive/CommandPalette";
import { CreativeAnimationLab } from "./components/interactive/CreativeAnimationLab";
import { HeroSection } from "./components/interactive/HeroSection";
import { KineticMarquee } from "./components/interactive/KineticMarquee";
import { LiveGitHubExplorer } from "./components/interactive/LiveGitHubExplorer";
import { SystemBlueprintDrawer } from "./components/interactive/SystemBlueprintDrawer";
import { ExplorationHud } from "./components/layout/ExplorationHud";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { Toast } from "./components/layout/Toast";
import { PROFILE } from "./data/portfolioData";
import type {
  ExhibitId,
  ExplorationMilestone,
  FilmGrade,
  FlagshipProject,
} from "./types/portfolio";

const GRADE_ORDER: FilmGrade[] = ["obsidian", "blueprint", "phosphor"];

export function App() {
  const [filmGrade, setFilmGrade] = useState<FilmGrade>("obsidian");
  const [activeExhibit, setActiveExhibit] = useState<ExhibitId>("manim");
  const [selectedProject, setSelectedProject] =
    useState<FlagshipProject | null>(null);
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);
  const [milestones, setMilestones] = useState<ExplorationMilestone[]>(["hero-flow"]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const recordMilestone = useCallback((m: ExplorationMilestone) => {
    setMilestones((prev) => (prev.includes(m) ? prev : [...prev, m]));
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  const handleCycleGrade = useCallback(() => {
    setFilmGrade((prev) => {
      const next = GRADE_ORDER[(GRADE_ORDER.indexOf(prev) + 1) % GRADE_ORDER.length];
      showToast(`Film grade switched -> ${next.toUpperCase()}`);
      return next;
    });
    recordMilestone("console-contact");
  }, [recordMilestone, showToast]);

  const handleCopyEmail = useCallback(async () => {
    const email = PROFILE.email;
    recordMilestone("console-contact");
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      showToast(`Copied ${email} to clipboard`);
    } catch {
      showToast(`Email: ${email}`);
    }
  }, [recordMilestone, showToast]);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
        recordMilestone("console-contact");
        return;
      }

      if (!isInput && e.key === "/" && !paletteOpen) {
        e.preventDefault();
        setPaletteOpen(true);
        recordMilestone("console-contact");
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, [paletteOpen, recordMilestone]);

  return (
    <div
      data-grade={filmGrade}
      className="grade-canvas min-h-screen text-zinc-100"
    >
      <Navbar
        onCopyEmail={() => void handleCopyEmail()}
        filmGrade={filmGrade}
        onCycleGrade={handleCycleGrade}
        onOpenConsole={() => {
          setPaletteOpen(true);
          recordMilestone("console-contact");
        }}
      />

      <main>
        <HeroSection
          onCopyEmail={() => void handleCopyEmail()}
          onFlowInteract={() => recordMilestone("hero-flow")}
        />

        <KineticMarquee />

        <CreativeAnimationLab
          activeExhibit={activeExhibit}
          onSelectExhibit={setActiveExhibit}
          filmGrade={filmGrade}
          onInteract={() => recordMilestone("motion-lab")}
        />

        <TechnicalPillarsBento
          onInteract={() => recordMilestone("pillars")}
        />

        <FlagshipProjectsGrid
          onSelectProject={(project) => {
            setSelectedProject(project);
            recordMilestone("blueprint");
          }}
        />

        <QualificationsVault
          onInteract={() => recordMilestone("credentials")}
        />

        <LiveGitHubExplorer />
      </main>

      <Footer onCopyEmail={() => void handleCopyEmail()} />

      <SystemBlueprintDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        filmGrade={filmGrade}
        onSelectGrade={(grade) => {
          setFilmGrade(grade);
          showToast(`Film grade switched -> ${grade.toUpperCase()}`);
          recordMilestone("console-contact");
        }}
        onSelectExhibit={(ex) => {
          setActiveExhibit(ex);
          recordMilestone("motion-lab");
        }}
        onSelectProject={(proj) => {
          setSelectedProject(proj);
          recordMilestone("blueprint");
        }}
        onCopyEmail={() => void handleCopyEmail()}
      />

      <ExplorationHud completed={milestones} />

      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </div>
  );
}

export default App;
