import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function CaseStudyLayout({
  label,
  title,
  subtitle,
  year,
  tags = [],
  accent = '#a855f7',
  heroContent,
  overview,
  challenge,
  process = [],
  outcome,
  metrics = [],
  next,
}) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      style={{ minHeight: '100vh' }}
    >
      {/* Hero */}
      <section style={{
        paddingTop: '140px',
        paddingBottom: '80px',
        padding: '140px 32px 80px',
        maxWidth: '1100px',
        margin: '0 auto',
      }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}
        >
          <Link to="/work" style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            ← Work
          </Link>
          <span style={{ color: 'var(--border)' }}>/</span>
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase',
            color: accent, background: `${accent}18`, border: `1px solid ${accent}30`,
            padding: '4px 12px', borderRadius: '100px',
          }}>{label}</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', marginLeft: 'auto' }}>{year}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(38px, 5vw, 68px)',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            marginBottom: '24px',
            maxWidth: '900px',
          }}
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{ fontSize: '20px', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '720px', marginBottom: '32px' }}
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}
        >
          {tags.map(t => (
            <span key={t} style={{
              fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)',
              border: '1px solid var(--border)', padding: '5px 12px', borderRadius: '6px',
            }}>{t}</span>
          ))}
        </motion.div>
      </section>

      {/* Metrics band */}
      {metrics.length > 0 && (
        <section style={{
          background: 'var(--bg-card)',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
          padding: '48px 32px',
        }}>
          <div style={{
            maxWidth: '1100px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: `repeat(${metrics.length}, 1fr)`,
            gap: '32px',
          }}>
            {metrics.map(({ value, label }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '56px', color: accent, lineHeight: 1, marginBottom: '8px' }}>
                  {value}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Hero visual */}
      {heroContent && (
        <section style={{ padding: '0 32px', maxWidth: '1100px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              minHeight: '400px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: '60px',
            }}
          >
            {heroContent}
          </motion.div>
        </section>
      )}

      {/* Content sections */}
      <article style={{ maxWidth: '780px', margin: '0 auto', padding: '80px 32px' }}>
        {overview && (
          <Section title="Overview" accent={accent}>
            <p style={{ fontSize: '18px', lineHeight: 1.8, color: 'var(--text-secondary)' }}>{overview}</p>
          </Section>
        )}

        {challenge && (
          <Section title="The Challenge" accent={accent}>
            <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'var(--text-secondary)' }}>{challenge}</p>
          </Section>
        )}

        {process.length > 0 && (
          <Section title="Process" accent={accent}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {process.map(({ step, title, body }, i) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '48px 1fr',
                    gap: '20px',
                    alignItems: 'start',
                  }}
                >
                  <div style={{
                    width: 40, height: 40,
                    borderRadius: '50%',
                    border: `1px solid ${accent}40`,
                    background: `${accent}10`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '13px',
                    color: accent,
                    flexShrink: 0,
                  }}>{String(i + 1).padStart(2, '0')}</div>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '17px', marginBottom: '8px', color: 'var(--text-primary)' }}>{title}</h3>
                    <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--text-secondary)' }}>{body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Section>
        )}

        {outcome && (
          <Section title="Outcome" accent={accent}>
            <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'var(--text-secondary)' }}>{outcome}</p>
          </Section>
        )}
      </article>

      {/* Next case study */}
      {next && (
        <section style={{
          borderTop: '1px solid var(--border)',
          padding: '60px 32px',
          maxWidth: '1100px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}>
          <div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>Next case study</p>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px' }}>{next.title}</h3>
          </div>
          <Link to={next.href}>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: 'transparent',
                color: 'var(--text-primary)',
                border: '1px solid var(--border)',
                borderRadius: '100px',
                padding: '14px 28px',
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                fontSize: '14px',
                cursor: 'none',
                transition: 'border-color 0.2s ease',
              }}
            >
              View next →
            </motion.button>
          </Link>
        </section>
      )}
    </motion.main>
  )
}

function Section({ title, accent, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{ marginBottom: '64px' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <div style={{ width: 24, height: 2, background: accent }} />
        <h2 style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '12px',
          fontWeight: 700,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: accent,
        }}>{title}</h2>
      </div>
      {children}
    </motion.section>
  )
}
