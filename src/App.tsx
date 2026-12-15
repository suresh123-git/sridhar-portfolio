import { About } from './components/About';
import { ApiSection } from './components/ApiSection';
import { Contact } from './components/Contact';
import { FrameworkSection } from './components/FrameworkSection';
import { Hero } from './components/Hero';
import { HowIWork } from './components/HowIWork';
import { NavBar } from './components/NavBar';
import { Path } from './components/Path';
import { Work } from './components/Work';
import { profile } from './content/profile';

export default function App() {
  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <NavBar />
      <Hero />
      <main>
        <About />
        <HowIWork />
        <Work />
        <FrameworkSection />
        <ApiSection />
        <Path />
        <Contact />
      </main>
      <footer>
        <div className="w">
          <span>{profile.location}</span>
          <span>{profile.name} · QA portfolio 2026</span>
        </div>
      </footer>
    </>
  );
}
