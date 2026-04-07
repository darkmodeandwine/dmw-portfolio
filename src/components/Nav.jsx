import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { to: '/work', label: 'Work' },
  { to: '/design-to-code', label: 'Design → Code' },
  { to: '/about', label: 'About' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '20px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled ? 'rgba(8, 8, 8, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.04)' : '1px solid transparent',
        transition: 'all 0.4s ease',
      }}
    >
      {/* Logo */}
      <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
        <div style={{
          width: 32, height: 32,
          background: 'var(--purple)',
          borderRadius: '6px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-display)',
          fontSize: '14px',
          color: '#000',
          fontWeight: 700,
          flexShrink: 0,
        }}>TJ</div>
        <span style={{
          fontFamily: 'var(--font-sans)',
          fontWeight: 700,
          fontSize: '13px',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'var(--text-secondary)',
        }}>Dark Mode & Wine</span>
      </NavLink>

      {/* Desktop links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} className="nav-desktop">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            style={({ isActive }) => ({
              fontFamily: 'var(--font-sans)',
              fontSize: '13px',
              fontWeight: 500,
              letterSpacing: '0.04em',
              padding: '8px 16px',
              borderRadius: '100px',
              color: isActive ? '#000' : 'var(--text-secondary)',
              background: isActive ? 'var(--purple)' : 'transparent',
              border: isActive ? 'none' : '1px solid transparent',
              transition: 'all 0.2s ease',
              textDecoration: 'none',
            })}
            onMouseEnter={e => {
              if (!e.currentTarget.style.background.includes('purple')) {
                e.currentTarget.style.color = 'var(--text-primary)'
                e.currentTarget.style.border = '1px solid var(--border-hover)'
              }
            }}
            onMouseLeave={e => {
              if (!e.currentTarget.style.background.includes('purple')) {
                e.currentTarget.style.color = 'var(--text-secondary)'
                e.currentTarget.style.border = '1px solid transparent'
              }
            }}
          >
            {label}
          </NavLink>
        ))}
        <a
          href="/Tucker_Jones_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.08em',
            padding: '8px 18px',
            borderRadius: '100px',
            color: 'var(--purple)',
            border: '1px solid rgba(168, 85, 247, 0.4)',
            transition: 'all 0.2s ease',
            marginLeft: '8px',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'var(--purple-glow)'
            e.currentTarget.style.borderColor = 'var(--purple)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.4)'
          }}
        >
          Resume ↗
        </a>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
        }
      `}</style>
    </motion.nav>
  )
}
