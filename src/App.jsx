import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { Moon, Sun } from "lucide-react";
import Hero from "./components/Hero";
import Mascot from "./components/Mascot";
import EmailLink from "./components/EmailLink";
const GitHubContributions = lazy(() => import("./components/GitHubContributions"));
const Experience = lazy(() => import("./components/Experience"));
const Project = lazy(() => import("./components/Project"));

const sectionLinkClass = "px-0.5 py-1 font-hand text-base font-normal leading-none underline decoration-1 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper sm:text-lg";

function App() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === "light" ? "light" : "dark"
  );
  const navRef = useRef(null);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      nextTheme === "light" ? "#f8f5ed" : "#0a0a0a"
    );
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // The selected theme still works when storage is unavailable.
    }
    setTheme(nextTheme);
  };

  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
    const t = setTimeout(() => window.scrollTo(0, 0), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    const root = document.documentElement;
    const updateScrollOffset = () => {
      root.style.setProperty("--portfolio-nav-height", `${nav.offsetHeight}px`);
    };
    updateScrollOffset();
    const observer = new ResizeObserver(updateScrollOffset);
    observer.observe(nav);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--portfolio-nav-height");
    };
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-10000 -translate-y-24 border-2 border-paper bg-paper px-3 py-1 text-xs font-bold uppercase text-ink transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <main
        id="main-content"
        className="relative z-10 mx-auto flex w-full flex-col items-center gap-8 px-4 pb-10 sm:gap-10 sm:px-6"
      >
        <nav
          ref={navRef}
          aria-label="Portfolio sections"
          className="portfolio-section sticky top-0 z-50 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 border-b border-line/25 bg-ink py-3 lowercase md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-x-5"
        >
          <Mascot />
          <div className="col-span-2 row-start-2 flex min-w-0 flex-wrap items-center justify-center gap-x-1.5 gap-y-1 min-[360px]:gap-x-2.5 sm:gap-x-5 md:col-span-1 md:col-start-2 md:row-start-1 md:gap-x-3 lg:gap-x-4">
            <a className={sectionLinkClass} href="#hero">
              intro
            </a>
            <a className={sectionLinkClass} href="#experience">
              experience
            </a>
            <a className={sectionLinkClass} href="#projects">
              projects
            </a>
            <a className={sectionLinkClass} href="#contributions">
              contributions
            </a>
            <a className={sectionLinkClass} href="#contact">
              contact
            </a>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="col-start-2 row-start-1 inline-flex items-center gap-1.5 justify-self-end rounded-full border border-paper px-2.5 py-1 text-xs font-black lowercase transition-colors hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper md:col-start-3"
          >
            {theme === "dark" ? <Sun className="h-3.5 w-3.5" aria-hidden="true" /> : <Moon className="h-3.5 w-3.5" aria-hidden="true" />}
            {theme === "dark" ? "light" : "dark"}
          </button>
        </nav>

        <section id="hero" className="portfolio-section border-b border-line/40 pb-8 sm:pb-10">
          <Hero
            profileLinks={[
              {
                label: "Resume",
                href: "https://drive.google.com/file/d/1SGwhko2mDzWD_IoYJt3RSr7N-6uc1ND9/view",
                description: "Experience, skills, and selected work",
              },
              {
                label: "LinkedIn",
                href: "https://www.linkedin.com/in/nraj24/",
                description: "Professional experience and updates",
              },
              {
                label: "GitHub",
                href: "https://github.com/nixrdev",
                description: "Code, open source, and experiments",
              },
              {
                label: "Peerlist",
                href: "https://peerlist.io/nishantraj",
                description: "Developer profile and featured projects",
              },
              {
                label: "x.com",
                href: "https://x.com/sfunish",
                description: "Thoughts on engineering and current work",
              },
            ]}
          />
        </section>

        <Suspense fallback={<div className="portfolio-section h-32 animate-pulse rounded-xl bg-paper/5" aria-hidden="true" />}>
          <section id="experience" className="portfolio-section border-b border-line/40 pb-8 sm:pb-10">
            <Experience />
          </section>
          <section id="projects" className="portfolio-section border-b border-line/40 pb-8 sm:pb-10">
            <Project />
          </section>
          <section id="contributions" className="portfolio-section border-b border-line/40 pb-8 sm:pb-10">
            <GitHubContributions />
          </section>
        </Suspense>

        <section id="contact" aria-labelledby="contact-heading" className="portfolio-section flex flex-wrap items-baseline justify-between gap-x-6 gap-y-4 border-b border-line/40 pb-8 sm:pb-10">
          <h2 id="contact-heading" className="font-hand text-2xl font-normal leading-none sm:text-3xl">Contact</h2>
          <EmailLink />
        </section>

        <footer className="portfolio-section flex items-center justify-between gap-4 text-xs font-bold uppercase tracking-wide">
          <span>Designed &amp; built by Nishant Raj</span>
          <span>© {new Date().getFullYear()}</span>
        </footer>
      </main>
    </>
  );
}

export default App;
