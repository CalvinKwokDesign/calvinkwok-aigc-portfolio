import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      // Determine active section based on scroll position
      const sections = ['hero', 'about', 'work', 'services', 'contact']
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { num: '01', label: '关于', href: '#about', id: 'about' },
    { num: '02', label: '作品', href: '#work', id: 'work' },
    { num: '03', label: '服务', href: '#services', id: 'services' },
    { num: '04', label: '联系', href: '#contact', id: 'contact' },
  ]

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <span className={styles.codeComment}>// 导航</span>

        <a href="#hero" className={styles.logo}>
          <span className={styles.logoText}>CalvinKwok</span>
        </a>

        <ul className={styles.navLinks}>
          {navItems.map((item) => (
            <li key={item.id} className={styles.navItem}>
              <a
                href={item.href}
                className={`${styles.navLink} ${activeSection === item.id ? styles.active : ''}`}
              >
                <span className={styles.num}>{item.num}.</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.statusSection}>
          <div className={styles.statusIndicator}>
            <span className={styles.statusDot}></span>
            <span className={styles.statusText}>可接单</span>
          </div>
          <a href="#contact" className={styles.ctaButton}>
            <span className={styles.ctaBracket}>[</span>
            <span className={styles.ctaText}>聊聊合作</span>
            <span className={styles.ctaBracket}>]</span>
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
