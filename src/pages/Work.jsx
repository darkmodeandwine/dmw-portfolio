import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const works = [
  {
    slug: 'scm',
    num: '01',
    label: 'Enterprise SCM Platform',
    title: 'Re-Architecting an Enterprise Supply Chain Application',
    year: '2023',
    tags: ['UX Strategy', 'Design Systems', 'Enterprise', 'SaaS'],
    accent: '#a855f7',
    desc: 'Fragmented supply chain platform → executive-grade command center. 60% reduction in task completion time through simplified workflows and scalable component architecture.',
  },
  {
    slug: 'carepool',
    num: '02',
    label: 'CarePool iOS',
    title: 'Designing Dynamic User Journeys for CarePool iOS',
    year: '2022',
    tags: ['Mobile UX', 'State Design', 'Accessibility', 'iOS'],
    accent: '#22c55e',
    desc: 'State-driven mobile experience for elderly and disabled riders. Complex real-time coordination logic translated into a trust-forward, clarity-first journey.',
  },
  {
    slug: 'holman',
    num: '03',
    label: 'Holman Enterprise Design System',
    title: 'Scaling Design Systems Across 15 Enterprise Domains',
    year: '2021–2023',
    tags: ['Design Systems', 'Tokens', 'Governance', 'Multi-domain'],
    accent: '#f59e0b',
    desc: '35+ designers, 15 enterprise domains, one unified token strategy. Built the governance model, component library, and cross-team alignment that made it stick.',
  },
]

export default function Work() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      style={{ minHeight: '100vh', paddingTop: '120px', paddingBottom: '100px', maxWidth: '1100px', margin: '0 auto', padding: '120px 32px 100px' }}
    >
      <div style={{ marginBottom: '80px' }}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--purple)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px' }}
        >
          Selected Work
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 6vw, 80px)', lineHeight: 0.95, letterSpacing: '-0.02em' }}
        >
          Work that<br />
          <span style={{ WebkitTextStroke: '1px rgba(168,85,247,0.5)', color: 'transparent' }}>shipped.</span>
        </motion.h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {works.map((w, i) => (
          <motion.div
            key={w.slug}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link to={`/work/${w.slug}`}>
              <motion.div
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
                style={{
                  padding: '40px 0',
                  borderBottom: '1px solid var(--border)',
                  display: 'grid',
                  gridTemplateColumns: '60px 1fr auto',
                  gap: '32px',
                  alignItems: 'center',
                  cursor: 'none',
                  transition: 'background 0.2s ease',
                  borderRadius: '4px',
                }}
                className="work-row"
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--text-muted)' }}>{w.num}</span>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase',
                      color: w.accent, background: `${w.accent}15`, border: `1px solid ${w.accent}30`,
                      padding: '3px 10px', borderRadius: '100px',
                    }}>{w.label}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>{w.year}</span>
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 2.5vw, 32px)', color: 'var(--text-primary)', marginBottom: '10px', lineHeight: 1.2 }}>
                    {w.title}
                  </h2>
                  <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '680px' }}>{w.desc}</p>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '14px' }}>
                    {w.tags.map(t => (
                      <span key={t} style={{
                        fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-muted)',
                        border: '1px solid var(--border)', padding: '3px 8px', borderRadius: '4px',
                      }}>{t}</span>
                    ))}
                  </div>
                </div>
                <motion.span
                  whileHover={{ x: 4 }}
                  style={{ fontSize: '24px', color: 'var(--text-muted)' }}
                >↗</motion.span>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.main>
  )
}
