import { motion } from 'framer-motion'

const timeline = [
  { year: '2024–now', role: 'Staff Product Designer & Design Engineer', company: 'Independent / Consulting', desc: 'Building product portfolios, design systems, and bridges between design and engineering for enterprise clients.' },
  { year: '2021–2023', role: 'Staff Product Designer', company: 'Holman Enterprises', desc: 'Led design system unification across 15 domains. Owned UX strategy for enterprise fleet management platform.' },
  { year: '2019–2021', role: 'Senior Product Designer', company: 'CarePool', desc: 'Designed and shipped the iOS app from 0 to 1. Owned the complete design-to-production pipeline.' },
  { year: '2015–2019', role: 'Senior UX Designer', company: 'Various SaaS', desc: 'Data-heavy B2B products, enterprise dashboards, design system foundations.' },
  { year: '2008–2015', role: 'UX Designer → Lead', company: 'Agency & Product', desc: 'Started in agency, moved to product. Never looked back.' },
]

export default function About() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      style={{ minHeight: '100vh', paddingBottom: '100px' }}
    >
      <section style={{ padding: '140px 32px 80px', maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start' }}>
        {/* Left */}
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--purple)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px' }}
          >
            About
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(44px, 5vw, 68px)', lineHeight: 0.95, letterSpacing: '-0.02em', marginBottom: '36px' }}
          >
            Tucker<br />
            <span style={{ fontStyle: 'italic', color: 'var(--text-secondary)' }}>Jones.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            <p style={{ fontSize: '17px', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
              I'm a Staff Product Designer and Design Engineer with 16+ years designing
              systems that enterprise teams actually use. My specialty is the intersection
              nobody wants to own — where design ambition meets engineering reality.
            </p>
            <p style={{ fontSize: '17px', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
              I've spent most of my career on the unsexy, high-stakes problems:
              supply chain management, healthcare coordination, multi-domain design systems.
              The kind of work where "good enough" isn't an option and "we'll clean it up later" is a lie.
            </p>
            <p style={{ fontSize: '17px', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
              Outside of pixels and pull requests, I'm somewhere between the dark mode setting
              and a decent glass of wine. Hence the brand.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{ marginTop: '40px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}
          >
            <a href="mailto:tucker@darkmodeandwine.design">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background: 'var(--purple)',
                  color: '#000',
                  border: 'none',
                  borderRadius: '100px',
                  padding: '14px 28px',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 700,
                  fontSize: '14px',
                  cursor: 'none',
                }}
              >
                Get in touch →
              </motion.button>
            </a>
            <a href="/Tucker_Jones_Resume.pdf" target="_blank" rel="noopener noreferrer">
              <motion.button
                whileHover={{ scale: 1.03, borderColor: 'var(--purple)' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background: 'transparent',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border)',
                  borderRadius: '100px',
                  padding: '14px 28px',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 500,
                  fontSize: '14px',
                  cursor: 'none',
                  transition: 'border-color 0.2s ease',
                }}
              >
                Download Resume ↗
              </motion.button>
            </a>
          </motion.div>
        </div>

        {/* Right — skills + facts */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Competencies */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '32px', marginBottom: '12px' }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '20px' }}>Core competencies</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {['UX Strategy', 'Design Systems', 'Design Tokens', 'Component Architecture', 'React', 'Framer Motion', 'Figma', 'Storybook', 'Accessibility', 'Enterprise SaaS', 'Mobile (iOS)', 'AI-Augmented Workflow', 'Stakeholder Alignment', 'Design Ops'].map(skill => (
                <span key={skill} style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  color: 'var(--text-secondary)',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--border)',
                  padding: '6px 14px',
                  borderRadius: '100px',
                }}>{skill}</span>
              ))}
            </div>
          </div>

          {/* Fun facts */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '32px' }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '20px' }}>Misc.</p>
            {[
              { icon: '◈', text: 'Dark mode since before it was a setting' },
              { icon: '◉', text: 'Based in St. Augustine, FL' },
              { icon: '⬡', text: 'Opinions on wine, tokens, and type scales' },
              { icon: '◈', text: 'Will absolutely debate information architecture at dinner' },
            ].map(({ icon, text }) => (
              <div key={text} style={{ display: 'flex', gap: '12px', marginBottom: '14px', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                <span style={{ color: 'var(--purple)', flexShrink: 0 }}>{icon}</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Timeline */}
      <section style={{ padding: '0 32px 80px', maxWidth: '1100px', margin: '0 auto' }}>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--purple)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '40px' }}
        >
          Experience
        </motion.p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {timeline.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              style={{
                display: 'grid',
                gridTemplateColumns: '140px 1fr',
                gap: '32px',
                padding: '32px 0',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)', paddingTop: '3px' }}>{item.year}</div>
              <div>
                <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '16px', marginBottom: '4px' }}>{item.role}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--purple)', marginBottom: '10px' }}>{item.company}</div>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.main>
  )
}
