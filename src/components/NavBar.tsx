import { profile } from '../content/profile';
import { ThemeToggle } from './ThemeToggle';

export function NavBar() {
  return (
    <header className="barwrap">
      <div className="w bar">
        <p className="name">{profile.name}</p>
        <nav className="bl" aria-label="Main">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#peek">Automation</a>
          <a href="#apis">APIs</a>
          <a href="#path">Path</a>
          <a href="#contact">Contact</a>
        </nav>
        <ThemeToggle />
        <a className="cv" href={profile.resume} download>
          Resume
        </a>
      </div>
    </header>
  );
}
