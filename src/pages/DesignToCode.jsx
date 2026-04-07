import { motion } from 'framer-motion'

const steps = [
  {
    num: '01',
    phase: 'Concept',
    title: 'Brief → Wireframe in hours',
    desc: 'Start with a problem statement. Use AI to rapidly explore information architectures, generate low-fi wireframe concepts, and pressure-test assumptions before committing to visual direction.',
    tools: ['Claude', 'FigJam', 'Figma AI'],
    color: '#a855f7',
    code: `// Ask Claude to think through the IA
const ia = await claude.think({
  problem: "users can't find X",
  constraints: ["mobile-first", "a11y"],
  output: "information architecture"
})`,
  },
  {
    num: '02',
    phase: 'Design',
    title: 'Design system → High-fi in Figma',
    desc: 'Translate wireframes into high-fidelity using an established design system. Every component has a token reference. Every state is documented. Handoff is a non-event because the system speaks for itself.',
    tools: ['Figma', 'Tokens Studio', 'Storybook'],
    color: '#3b82f6',
    code: `// Tokens flow from design to code
:root {
  --color-interactive: var(--purple-500);
  --space-card-padding: var(--space-6);
  --radius-card: var(--radius-lg);
}`,
  },
  {
    num: '03',
    phase: 'Build',
    title: 'Figma → React components',
    desc: 'Use Cursor AI to scaffold components from design specs. The workflow: describe the component, paste the design token values, review the output, refine. First-pass code is production-ready 70% of the time.',
    tools: ['Cursor', 'React', 'Vite', 'Framer Motion'],
    color: '#22c55e',
    code: `// Cursor generates from your description
export function Card({ variant, children }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={styles[variant]}
    >
      {children}
    </motion.div>
  )
}`,
  },
  {
    num: '04',
    phase: 'Ship',
    title: 'Push → Deploy in minutes',
    desc: 'Git push triggers a Vercel deployment. Preview URLs go to stakeholders. Real feedback on real URLs, not static presentations. Iterate in hours, not sprints.',
    tools: ['GitHub', 'Vercel', 'GitHub Actions'],
    color: '#f59e0b',
    code: `# git push → live in 90 seconds
git add .
git commit -m "feat: add card component"
git push origin main
# → vercel deploys automatically
# → preview URL in Slack`,
  },
]

const projects = [
  {
    title: 'This portfolio',
    desc: 'Brief to deployed in one session. React + Framer Motion + Vercel.',
    time: '1 day',
    accent: '#a855f7',
  },
  {
    title: 'Design token pipeline',
    desc: 'Figma tokens → CSS custom properties → Storybook, automated.',
    time: '3 days',
    accent: '#22c55e',
  },
  {
    title: 'Component audit tool',
    desc: 'Internal tool to audit design/code parity across 15 domains.',
    time: '5 days',
    accent: '#3b82f6',
  },
]

export default function DesignToCode() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      style={{ minHeight: '100vh', paddingBottom: '100px' }}
    >
      {/* Hero */}
      <section style={{ padding: '140px 32px 80px', maxWidth: '1100px', margin: '0 auto' }}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--purple)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px' }}
        >
          Design → Code
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(44px, 6vw, 80px)', lineHeight: 0.95, letterSpacing: '-0.02em', marginBottom: '28px' }}
        >
          Idea to MVP.<br />
          <span style={{ WebkitTextStroke: '1px rgba(168,85,247,0.5)', color: 'transparent' }}>Days, not sprints.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          style={{ fontSize: '20px', color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: '680px' }}
        >
          I don't just design for engineers to build. I close the gap myself — using AI tooling,
          design systems, and frontend engineering to take a concept from whiteboard to production
          without the telephone game.
        </motion.p>
      </section>

      {/* Process steps */}
      <section style={{ padding: '0 32px 80px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                padding: '40px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '48px',
                alignItems: 'start',
                marginBottom: '12px',
              }}
            >
              {/* Left */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)', fontSize: '11px',
                    color: step.color, background: `${step.color}15`, border: `1px solid ${step.color}30`,
                    padding: '4px 12px', borderRadius: '100px', letterSpacing: '0.06em',
                  }}>{step.phase}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '24px', color: 'var(--text-muted)' }}>{step.num}</span>
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', marginBottom: '16px', lineHeight: 1.2 }}>{step.title}</h2>
                <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '24px' }}>{step.desc}</p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {step.tools.map(tool => (
                    <span key={tool} style={{
                      fontFamily: 'var(--font-mono)', fontSize: '11px',
                      color: step.color, background: `${step.color}10`, border: `1px solid ${step.color}25`,
                      padding: '4px 12px', borderRadius: '6px',
                    }}>{tool}</span>
                  ))}
                </div>
              </div>

              {/* Right — code block */}
              <div style={{
                background: '#060606',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '12px',
                overflow: 'hidden',
              }}>
                <div style={{
                  padding: '10px 16px',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                  display: 'flex',
                  gap: '6px',
                  alignItems: 'center',
                }}>
                  {['#ef4444', '#f59e0b', '#22c55e'].map(c => (
                    <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c, opacity: 0.6 }} />
                  ))}
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', marginLeft: '8px' }}>
                    {step.phase.toLowerCase()}.{i % 2 === 0 ? 'jsx' : 'ts'}
                  </span>
                </div>
                <pre style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  lineHeight: 1.8,
                  color: 'rgba(255,255,255,0.7)',
                  padding: '20px',
                  margin: 0,
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}>{step.code}</pre>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Real projects built this way */}
      <section style={{ padding: '0 32px 80px', maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '40px' }}
        >
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--purple)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '12px' }}>
            Real examples
          </p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '40px' }}>Built with this workflow</h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02, borderColor: `${p.accent}40` }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                padding: '32px',
                transition: 'border-color 0.2s ease',
              }}
            >
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: '11px',
                color: p.accent, background: `${p.accent}12`, border: `1px solid ${p.accent}25`,
                padding: '4px 10px', borderRadius: '100px', display: 'inline-block', marginBottom: '16px',
              }}>
                {p.time} to ship
              </div>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '18px', marginBottom: '10px' }}>{p.title}</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '60px 32px',
        maxWidth: '1100px',
        margin: '0 auto',
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        display: 'grid',
        gridTemplateColumns: '1fr auto',
        gap: '32px',
        alignItems: 'center',
      }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', marginBottom: '12px' }}>
            Want someone who can do both?
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Staff Product Designer and Design Engineer. I sit at the intersection by choice, not accident.
          </p>
        </div>
        <a href="mailto:tucker@darkmodeandwine.design">
          <motion.button
            whileHover={{ scale: 1.04, background: 'var(--purple)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              background: 'transparent',
              color: 'var(--purple)',
              border: '1px solid rgba(168,85,247,0.4)',
              borderRadius: '100px',
              padding: '16px 32px',
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              fontSize: '14px',
              cursor: 'none',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s ease',
            }}
            onHoverStart={e => {}}
          >
            Let's talk →
          </motion.button>
        </a>
      </section>
    </motion.main>
  )
}
