import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navLinks } from '../../data/navigation'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="brand" onClick={closeMenu}>
          HAFSA<span>.</span>DEV
        </a>

        <nav
          className={`nav-links ${menuOpen ? 'nav-open' : ''}`}
          aria-label="Primary Navigation"
        >
          {navLinks.map((item) => (
            <a key={item.label} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="nav-cta" onClick={closeMenu}>
          Let&apos;s Talk <ArrowUpRight size={16} />
        </a>

        <button
          type="button"
          className="menu-button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}