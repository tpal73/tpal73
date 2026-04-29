import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import styles from './Navbar.module.css'

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Research', href: '#research' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Courses', href: '#courses' },
  { label: 'Workshops', href: '#workshops' },
  { label: 'Awards', href: '#awards' },
  { label: 'Personal', href: '#personal' },
  { label: 'Sports', href: '#sports' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]')
      const pos = window.scrollY + 80
      sections.forEach(s => {
        if (s.offsetTop <= pos && s.offsetTop + s.offsetHeight > pos) setActive(s.id)
      })
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={styles.nav}>
      <div className={styles.brand}>
        Taraknath <em>Pal</em>
      </div>
      <div className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
        {NAV_ITEMS.map(item => (
          <a
            key={item.label}
            href={item.href}
            className={`${styles.navBtn} ${active === item.href.slice(1) ? styles.active : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </div>
      <button className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
        <span /><span /><span />
      </button>
    </nav>
  )
}
