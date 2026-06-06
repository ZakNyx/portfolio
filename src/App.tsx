import { useEffect, useState } from "react";
import NavBar from "./components/layout/NavBar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Technologies from "./components/sections/Technologies";
import Contact from "./components/sections/Contact";
import { CustomCursor } from "./components/ui/CustomCursor";

type Theme = "dark" | "light";

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("portfolio-theme") as Theme | null;
    if (saved) return saved;
    return "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.add("light");
      root.classList.remove("dark");
    } else {
      root.classList.remove("light");
      root.classList.add("dark");
    }
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <div className="relative min-h-screen" style={{ background: "var(--bg)", cursor: "none" }}>
      <CustomCursor />
      {/* ── Navigation ── */}
      <NavBar theme={theme} onToggleTheme={toggleTheme} />

      {/* ── Main content ── */}
      <main>
        <Hero />
        <About />
        <Projects />
        <Technologies />
        <Contact />
      </main>

      {/* ── Footer ── */}
      <Footer />
    </div>
  );
}

export default App;
