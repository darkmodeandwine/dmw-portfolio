import CaseStudyLayout from '../components/CaseStudyLayout'

export default function CaseStudyHolman() {
  return (
    <CaseStudyLayout
      label="Holman Enterprise Design System"
      title="Scaling Design Systems Across 15 Enterprise Domains"
      subtitle="35 designers. 15 products. One token strategy. The hard part was never the components — it was getting 35 designers with strong opinions to agree on what a button should look like."
      year="2021–2023"
      accent="#f59e0b"
      tags={['Design Systems', 'Design Tokens', 'Governance', 'Multi-Domain', 'Figma', 'Storybook']}
      metrics={[
        { value: '15+', label: 'Domains unified' },
        { value: '35+', label: 'Designers aligned' },
        { value: '40%', label: 'Faster dev delivery' },
        { value: '58%', label: 'Vendor productivity lift' },
      ]}
      heroContent={
        <div style={{
          width: '100%',
          minHeight: '420px',
          background: 'linear-gradient(135deg, #1f1500 0%, #0f0d00 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', width: '100%', maxWidth: '600px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(245,158,11,0.6)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
              Token Architecture
            </div>
            {[
              { level: 'Global tokens', items: ['color.purple.500', 'spacing.4', 'radius.md'], depth: 0 },
              { level: 'Semantic tokens', items: ['color.interactive.default', 'space.component.gap', 'radius.card'], depth: 1 },
              { level: 'Component tokens', items: ['button.bg', 'card.padding', 'input.radius'], depth: 2 },
            ].map(({ level, items, depth }) => (
              <div key={level} style={{
                width: `${100 - depth * 10}%`,
                background: `rgba(245,158,11,${0.04 + depth * 0.04})`,
                border: `1px solid rgba(245,158,11,${0.15 + depth * 0.1})`,
                borderRadius: '10px',
                padding: '16px 20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '8px',
              }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#f59e0b', letterSpacing: '0.06em' }}>{level}</span>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {items.map(item => (
                    <span key={item} style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(245,158,11,0.5)', background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.15)', padding: '3px 8px', borderRadius: '4px' }}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      }
      overview="Holman's product portfolio had grown through acquisition. Fifteen product teams, each with their own design language, their own component libraries, their own definition of 'brand-compliant.' The result was a user experience that felt like fifteen different companies pretending to be one. The mandate was clear: unify without destroying what each team had built."
      challenge="The political challenge was harder than the technical one. Each product team believed their existing system was the right foundation to build from. Every team was right, and every team was wrong. The real challenge was designing a system that felt like it belonged to everyone — and a governance model that gave teams autonomy while preventing fragmentation from creeping back in."
      process={[
        {
          step: '01',
          title: 'Token-first architecture',
          body: 'Built the system bottom-up from design tokens rather than components. Global tokens (raw values), semantic tokens (intent-based aliases), and component tokens (local overrides). This gave product teams the ability to theme their products without breaking the shared foundation.',
        },
        {
          step: '02',
          title: 'Governance model design',
          body: 'Designed a three-tier contribution model: core system team (owned foundational patterns), domain leads (owned product-specific extensions), and contributors (proposed changes via RFC process). The process itself was a design problem — it needed to be fast enough that teams would use it.',
        },
        {
          step: '03',
          title: 'Component migration strategy',
          body: 'Created a deprecation-first approach: never remove, always replace. Every legacy component got a migration guide and a timeline. Teams had 3 sprints to migrate. The 6-week deadline was aggressive by design — open-ended migrations drag on forever.',
        },
        {
          step: '04',
          title: 'Figma → Storybook → Production pipeline',
          body: 'Built automated token export from Figma using the Tokens Studio plugin, feeding directly into the CSS custom properties used in production. When a designer updated a token in Figma, the change was in Storybook within hours. This was the feature that converted skeptical developers.',
        },
      ]}
      outcome="Within 18 months, all 15 domains were running on the unified system. Developer velocity improved measurably — component reuse eliminated an estimated 40% of front-end build time on new features. The governance model scaled to 35+ contributors without becoming a bureaucratic bottleneck. It's still running."
      next={{ title: 'Re-Architecting Enterprise SCM', href: '/work/scm' }}
    />
  )
}
