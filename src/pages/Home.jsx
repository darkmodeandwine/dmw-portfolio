import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { Link } from 'react-router-dom'

// Animated counter
function Counter({ value, suffix = '' }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const end = parseInt(value)
    const duration = 1800
    const step = (timestamp) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.floor(ease * end))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, value])

  return <span ref={ref}>{display}{suffix}</span>
}

// Bento card base
function Card({ children, style = {}, className = '', hover = true, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.015, borderColor: 'rgba(168, 85, 247, 0.25)' } : {}}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        position: 'relative',
        ...style,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// Floating tag
function Tag({ children }) {
  return (
    <span style={{
      fontFamily: 'var(--font-mono)',
      fontSize: '10px',
      fontWeight: 700,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'var(--purple)',
      background: 'rgba(168, 85, 247, 0.1)',
      border: '1px solid rgba(168, 85, 247, 0.2)',
      padding: '4px 10px',
      borderRadius: '100px',
    }}>{children}</span>
  )
}

const caseStudies = [
  {
    slug: 'scm',
    label: 'Enterprise SCM',
    title: 'Re-Architecting an Enterprise Supply Chain Platform',
    desc: 'Turned a fragmented, multi-screen nightmare into an executive-grade command center.',
    metric: '60%',
    metricLabel: 'task time reduction',
    tags: ['UX Strategy', 'Design Systems', 'Enterprise'],
    accent: '#a855f7',
    bg: 'linear-gradient(135deg, #1a0a2e 0%, #0f0f0f 60%)',
  },
  {
    slug: 'carepool',
    label: 'CarePool iOS',
    title: 'Designing Dynamic User Journeys for CarePool iOS',
    desc: 'Real-time ride coordination for elderly & disabled riders. Complex logic, simple surface.',
    metric: '3x',
    metricLabel: 'booking completion rate',
    tags: ['Mobile UX', 'State Design', 'Accessibility'],
    accent: '#22c55e',
    bg: 'linear-gradient(135deg, #0a1f0f 0%, #0f0f0f 60%)',
  },
  {
    slug: 'holman',
    label: 'Holman Design System',
    title: 'Scaling Design Systems Across 15 Enterprise Domains',
    desc: '35+ designers. 15 domains. One token strategy to rule them all.',
    metric: '15+',
    metricLabel: 'domains unified',
    tags: ['Design Systems', 'Tokens', 'Governance'],
    accent: '#f59e0b',
    bg: 'linear-gradient(135deg, #1f1500 0%, #0f0f0f 60%)',
  },
]

export default function Home() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      style={{ minHeight: '100vh', paddingTop: '80px' }}
    >
      {/* Hero */}
      <section style={{
        padding: '80px 32px 60px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}
        >
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--purple)', boxShadow: '0 0 12px var(--purple)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-secondary)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Available for Staff & Principal roles
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(64px, 10vw, 128px)',
            lineHeight: 0.92,
            letterSpacing: '-0.02em',
            marginBottom: '32px',
          }}
        >
          Tucker
          <br />
          <span style={{
            WebkitTextStroke: '1px rgba(168, 85, 247, 0.6)',
            color: 'transparent',
          }}>Jones.</span>
        </motion.h1>

        {/* Subtitle row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            gap: '12px',
            marginBottom: '60px',
          }}
        >
          <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '22px', color: 'var(--text-secondary)' }}>
            Product Designer
          </span>
          <span style={{ color: 'var(--purple)', fontSize: '22px' }}>+</span>
          <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '22px', color: 'var(--text-secondary)' }}>
            Design Engineer
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--text-muted)', marginLeft: '8px' }}>
            // 16+ years of shipping things that matter
          </span>
        </motion.div>
      </section>

      {/* Bento Grid */}
      <section style={{ padding: '0 24px 120px', maxWidth: '1240px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gridTemplateRows: 'auto',
            gap: '12px',
          }}
        >

          {/* Bio card — spans 5 cols */}
          <Card style={{ gridColumn: 'span 5', padding: '36px' }}>
            <Tag>About</Tag>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '18px',
              lineHeight: 1.7,
              color: 'var(--text-primary)',
              marginTop: '20px',
              marginBottom: '16px',
            }}>
              I design systems that don't fall apart when the business scales —
              and I build them too. <span style={{ color: 'var(--purple)' }}>16 years</span> of turning
              "we need a complete redesign" into "here's v1 in production."
            </p>
            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Specialized in data-heavy SaaS, enterprise workflows, and
              bridging the gap between Figma and the codebase.
              I speak both languages — fluently.
            </p>
            <div style={{ marginTop: '28px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/work">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    background: 'var(--purple)',
                    color: '#000',
                    border: 'none',
                    borderRadius: '100px',
                    padding: '12px 24px',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 700,
                    fontSize: '13px',
                    letterSpacing: '0.04em',
                    cursor: 'none',
                  }}
                >
                  View Work →
                </motion.button>
              </Link>
              <a href="mailto:tucker@darkmodeandwine.design">
                <motion.button
                  whileHover={{ scale: 1.03, borderColor: 'var(--purple)' }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    background: 'transparent',
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border)',
                    borderRadius: '100px',
                    padding: '12px 24px',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 500,
                    fontSize: '13px',
                    letterSpacing: '0.04em',
                    cursor: 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  Get in touch
                </motion.button>
              </a>
            </div>
          </Card>

          {/* Metrics card — spans 3 cols */}
          <Card style={{ gridColumn: 'span 3', padding: '32px 28px' }}>
            <Tag>Impact</Tag>
            <div style={{ marginTop: '28px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {[
                { val: '60', suffix: '%', label: 'Task time reduced' },
                { val: '58', suffix: '%', label: 'Vendor productivity lift' },
                { val: '40', suffix: '%', label: 'Faster dev via reuse' },
              ].map(({ val, suffix, label }) => (
                <div key={label}>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '44px',
                    lineHeight: 1,
                    color: 'var(--purple)',
                    marginBottom: '4px',
                  }}>
                    <Counter value={val} suffix={suffix} />
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Design → Code teaser — spans 4 cols */}
          <Link to="/design-to-code" style={{ gridColumn: 'span 4', display: 'block' }}>
            <Card style={{ height: '100%', padding: '32px', background: 'linear-gradient(135deg, #1a0a2e 0%, #0a0a14 100%)' }}>
              <Tag>Design → Code</Tag>
              <p style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: '26px',
                lineHeight: 1.3,
                marginTop: '20px',
                marginBottom: '16px',
                color: 'var(--text-primary)',
              }}>
                From idea to<br />
                <span style={{ color: 'var(--purple)' }}>shipped MVP</span><br />
                in days. Not sprints.
              </p>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                See how I combine AI tools, design systems, and frontend engineering to close the gap between vision and production.
              </p>
              <div style={{
                marginTop: '24px',
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                color: 'var(--purple)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}>
                <span>View process</span>
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                >→</motion.span>
              </div>
              {/* Code decoration */}
              <div style={{
                position: 'absolute',
                bottom: '20px',
                right: '20px',
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                color: 'rgba(168, 85, 247, 0.3)',
                lineHeight: 1.6,
                textAlign: 'right',
              }}>
                <div>const design = figma</div>
                <div>const code = react</div>
                <div style={{ color: 'rgba(168, 85, 247, 0.6)' }}>const gap = 0</div>
              </div>
            </Card>
          </Link>

          {/* Case studies — each spans 4 cols */}
          {caseStudies.map((cs, i) => (
            <Link
              key={cs.slug}
              to={`/work/${cs.slug}`}
              style={{ gridColumn: 'span 4', display: 'block' }}
            >
              <Card
                style={{
                  height: '100%',
                  minHeight: '280px',
                  background: cs.bg,
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10px',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: cs.accent,
                      background: `${cs.accent}18`,
                      border: `1px solid ${cs.accent}30`,
                      padding: '4px 10px',
                      borderRadius: '100px',
                    }}>{cs.label}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '18px' }}>↗</span>
                  </div>
                  <h3 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '20px',
                    lineHeight: 1.3,
                    color: 'var(--text-primary)',
                    marginBottom: '12px',
                  }}>{cs.title}</h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{cs.desc}</p>
                </div>
                <div style={{ marginTop: '24px' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '40px', color: cs.accent, lineHeight: 1 }}>
                    {cs.metric}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '4px' }}>
                    {cs.metricLabel}
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '16px' }}>
                    {cs.tags.map(t => (
                      <span key={t} style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        color: 'var(--text-muted)',
                        border: '1px solid var(--border)',
                        padding: '3px 8px',
                        borderRadius: '4px',
                      }}>{t}</span>
                    ))}
                  </div>
                </div>
              </Card>
            </Link>
          ))}

          {/* Currently reading / listening — spans 4 cols */}
          <Card style={{ gridColumn: 'span 4', padding: '28px' }}>
            <Tag>Stack</Tag>
            <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { icon: '◈', label: 'Figma', sub: 'Primary design tool' },
                { icon: '⬡', label: 'React + Vite', sub: 'Frontend build' },
                { icon: '◉', label: 'Framer Motion', sub: 'Interaction layer' },
                { icon: '◈', label: 'Claude + Cursor', sub: 'AI-augmented workflow' },
                { icon: '⬡', label: 'Storybook', sub: 'Component documentation' },
              ].map(({ icon, label, sub }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <span style={{ color: 'var(--purple)', fontSize: '16px', width: '20px', textAlign: 'center' }}>{icon}</span>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>{label}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Philosophy card — spans 5 cols */}
          <Card style={{ gridColumn: 'span 5', padding: '36px', background: 'linear-gradient(135deg, #0a0a14 0%, #0f0f0f 100%)' }}>
            <Tag>Philosophy</Tag>
            <blockquote style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: '24px',
              lineHeight: 1.5,
              color: 'var(--text-primary)',
              marginTop: '20px',
              borderLeft: '3px solid var(--purple)',
              paddingLeft: '20px',
            }}>
              "Good design is invisible. Great design is the system that makes
              <span style={{ color: 'var(--purple)' }}> invisible</span> the default."
            </blockquote>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '20px', fontFamily: 'var(--font-mono)' }}>
              — Tucker Jones, probably after the third glass of wine
            </p>
          </Card>

          {/* Let's work together CTA — spans 3 cols */}
          <Card style={{ gridColumn: 'span 3', padding: '32px', background: 'var(--purple)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(0,0,0,0.5)', marginBottom: '16px' }}>Open to work</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', color: '#000', lineHeight: 1.2, marginBottom: '12px' }}>
                Let's build something worth shipping.
              </h3>
            </div>
            <a href="mailto:tucker@darkmodeandwine.design">
              <motion.button
                whileHover={{ scale: 1.04, background: '#000', color: '#fff' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background: '#000',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '100px',
                  padding: '14px 24px',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 700,
                  fontSize: '13px',
                  letterSpacing: '0.04em',
                  cursor: 'none',
                  width: '100%',
                  transition: 'all 0.2s ease',
                }}
              >
                tucker@darkmodeandwine.design
              </motion.button>
            </a>
          </Card>

        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '32px',
        borderTop: '1px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
      }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)' }}>
          © 2025 Tucker Jones — Built with React + Framer Motion. No templates harmed.
        </span>
        <div style={{ display: 'flex', gap: '24px' }}>
          {[
            { label: 'LinkedIn', href: 'https://linkedin.com/in/tucker-jones' },
            { label: 'GitHub', href: 'https://github.com/tucker-jones' },
            { label: 'Dribbble', href: 'https://dribbble.com/tucker-jones' },
          ].map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)', transition: 'color 0.2s ease' }}
              onMouseEnter={e => e.target.style.color = 'var(--purple)'}
              onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
            >
              {label} ↗
            </a>
          ))}
        </div>
      </footer>
    </motion.main>
  )
}
