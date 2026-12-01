import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { navItems, profile } from '../data/profile';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="navbar">
      <a className="brand" href="#inicio" onClick={closeMenu} aria-label="Go to home">
        <span>PB</span>
        <strong>{profile.name.split(' ').slice(0, 2).join(' ')}</strong>
      </a>

      <button
        className="menu-button"
        type="button"
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      <nav className={isOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
