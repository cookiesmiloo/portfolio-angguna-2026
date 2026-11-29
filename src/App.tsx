import { About } from "./sections/About";
import { Certifications } from "./sections/Certifications";
import { Education } from "./sections/Education";
import  Experience  from "./sections/Experience";
import { Home } from "./sections/Home";
import { Portfolio } from "./sections/Portfolio";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { useActiveSection } from "./hooks/useActiveSection";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { activeSection } = useActiveSection();
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <a className="skip-link" href="#main-content">
        Lewati ke konten
      </a>

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        <Home />
        <About />
        <Portfolio />
        <Experience />
        <Education />
        <Certifications />
      </main>

      <Footer />
    </>
  );
}
