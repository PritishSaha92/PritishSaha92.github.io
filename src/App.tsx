import { type MouseEvent, useEffect, useRef, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { contactEmail } from "./content";
import { updatePageMetadata } from "./site-metadata";
import ThemeToggle from "./ThemeToggle";
import BackgroundPage from "./pages/BackgroundPage";
import BlogPage from "./pages/BlogPage";
import CvPage from "./pages/CvPage";
import ExperiencePage from "./pages/ExperiencePage";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";
import PublicationsPage from "./pages/PublicationsPage";
import ResearchPage from "./pages/ResearchPage";

const navigation = [
  { to: "/research/", label: "Research" },
  { to: "/blog/", label: "Blog" },
  { to: "/publications/", label: "Publications" },
  { to: "/projects/", label: "Projects" },
  { to: "/experience/", label: "Experience" },
  { to: "/background/", label: "About" },
];
function focusMainContent(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  document.getElementById("main-content")?.focus();
}

function App({ copyrightYear }: { copyrightYear: number }) {
  const location = useLocation();
  const [interactive, setInteractive] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const previousPath = useRef(location.pathname);

  useEffect(() => {
    setInteractive(true);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    updatePageMetadata(location.pathname);
    let cancelled = false;
    const pathChanged = previousPath.current !== location.pathname;
    const anchor = location.hash.slice(1);
    const positionPage = () => {
      if (cancelled) return;
      const target = anchor ? document.getElementById(anchor) : null;
      if (target) {
        target.scrollIntoView({ behavior: "instant" });
        target.focus({ preventScroll: true });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
        if (pathChanged) document.getElementById("main-content")?.focus({ preventScroll: true });
      }
    };
    if (anchor) void document.fonts.ready.then(positionPage);
    else positionPage();
    previousPath.current = location.pathname;
    return () => {
      cancelled = true;
    };
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  return (
    <div className={`site-shell${interactive ? " is-interactive" : ""}`}>
      <a className="skip-link" href="#main-content" onClick={focusMainContent}>
        Skip to content
      </a>
      <header className="site-navbar" ref={headerRef}>
        <div className="container nav-inner">
          <NavLink className="site-brand" to="/" end caseSensitive aria-label="Pritish Saha home">
            {location.pathname === "/" ? "Home" : "Pritish Saha"}
          </NavLink>
          <button
            ref={menuRef}
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            <span className={`menu-lines${menuOpen ? " is-open" : ""}`} aria-hidden="true" />
          </button>
          <nav
            id="site-navigation"
            className={`site-navigation${menuOpen ? " is-open" : ""}`}
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <NavLink
                end
                caseSensitive
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) => (isActive ? "is-active" : undefined)}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink className="nav-cv" to="/cv/" end caseSensitive onClick={() => setMenuOpen(false)}>
              CV
            </NavLink>
          </nav>
          <ThemeToggle />
        </div>
      </header>
      <main id="main-content" className="site-main" tabIndex={-1}>
        <div className="container">
          <Routes>
            <Route caseSensitive path="/" element={<HomePage />} />
            <Route caseSensitive path="/research" element={<ResearchPage />} />
            <Route caseSensitive path="/blog" element={<BlogPage />} />
            <Route caseSensitive path="/publications" element={<PublicationsPage />} />
            <Route caseSensitive path="/experience" element={<ExperiencePage />} />
            <Route caseSensitive path="/projects" element={<ProjectsPage />} />
            <Route caseSensitive path="/background" element={<BackgroundPage />} />
            <Route caseSensitive path="/cv" element={<CvPage />} />
            <Route
              path="*"
              element={
                <div className="not-found">
                  <h1>Page not found</h1>
                  <p>
                    You may have followed an old link. Try my <Link to="/research/">research</Link>,{" "}
                    <Link to="/blog/">blog</Link> or <Link to="/publications/">list of papers</Link>.
                    You can also email me at <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
                  </p>
                  <p><Link to="/">Back to home</Link></p>
                </div>
              }
            />
          </Routes>
        </div>
      </main>
      <footer className="site-footer">
        <div className="container">
          <span>© {copyrightYear} Pritish Saha</span>
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <a href="https://github.com/PritishSaha92/PritishSaha92.github.io">Site source</a>
        </div>
      </footer>
    </div>
  );
}
export default App;
