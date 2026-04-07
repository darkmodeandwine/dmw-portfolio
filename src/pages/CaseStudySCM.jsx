import CaseStudyLayout from '../components/CaseStudyLayout'

export default function CaseStudySCM() {
  return (
    <CaseStudyLayout
      label="Enterprise SCM Platform"
      title="Re-Architecting an Enterprise Supply Chain Application"
      subtitle="A fragmented, multi-screen supply chain platform rebuilt from the ground up into an action-driven executive system — without burning down what was already in production."
      year="2023"
      accent="#a855f7"
      tags={['UX Strategy', 'Design Systems', 'Enterprise SaaS', 'React', 'Component Architecture']}
      metrics={[
        { value: '60%', label: 'Task time reduction' },
        { value: '40%', label: 'Faster dev via reuse' },
        { value: '15+', label: 'Enterprise domains' },
        { value: '35+', label: 'Designers aligned' },
      ]}
      heroContent={
        <div style={{
          width: '100%',
          minHeight: '420px',
          background: 'linear-gradient(135deg, #1a0a2e 0%, #0a0816 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'rgba(168,85,247,0.6)', marginBottom: '24px', letterSpacing: '0.1em' }}>
              BEFORE → AFTER
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '24px', alignItems: 'center', maxWidth: '700px' }}>
              <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '24px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#ef4444', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Fragmented</div>
                {['Module A', 'Module B', 'Module C', 'Module D'].map(m => (
                  <div key={m} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '6px', padding: '8px 12px', marginBottom: '6px', fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>{m}</div>
                ))}
              </div>
              <div style={{ fontSize: '28px', color: 'var(--purple)' }}>→</div>
              <div style={{ background: 'rgba(168,85,247,0.08)', border: '1px solid rgba(168,85,247,0.25)', borderRadius: '12px', padding: '24px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#a855f7', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Unified</div>
                <div style={{ background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: '8px', padding: '16px 12px', textAlign: 'center', fontSize: '14px', fontWeight: 600, color: '#a855f7' }}>
                  Executive Command Center
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(168,85,247,0.5)', marginTop: '12px', textAlign: 'center' }}>single source of truth</div>
              </div>
            </div>
          </div>
        </div>
      }
      overview="The SCM application had grown organically over a decade — each team adding their own module, their own patterns, their own data views. Executives were toggling between 6+ screens to understand the state of a single supplier relationship. The product team knew it was broken. Nobody had the mandate to fix it. We got the mandate."
      challenge="The platform served four distinct user groups with conflicting mental models: procurement managers who needed status at a glance, vendor coordinators who lived in detail views, executives who needed reporting, and compliance officers who needed audit trails. Every previous redesign attempt had optimized for one group and alienated the others. The real challenge wasn't UI — it was resolving a decade of competing requirements into a single coherent information architecture."
      process={[
        {
          step: '01',
          title: 'Stakeholder archaeology',
          body: 'Before touching Figma, I spent three weeks embedded with each user group. The goal wasn\'t to validate assumptions — it was to find the ones nobody had written down. We discovered that 80% of daily actions across all four groups mapped to just 12 core tasks.',
        },
        {
          step: '02',
          title: 'Information architecture restructure',
          body: 'Ran a series of card sorting and tree testing sessions to rebuild the IA from scratch. The result was a three-tier hierarchy: portfolio view → entity view → action view. Simple on paper. Six weeks of negotiation to get stakeholder sign-off.',
        },
        {
          step: '03',
          title: 'Component-first design system approach',
          body: 'Rather than designing pages and retrofitting components, we built the component library first. Every data-dense UI element — data tables, status badges, activity feeds, approval flows — designed, documented, and reviewed before a single screen was mocked up.',
        },
        {
          step: '04',
          title: 'Phased rollout with feature flags',
          body: 'Worked directly with engineering to design a migration path that didn\'t require a big-bang launch. Used feature flags to roll out the new architecture incrementally. Power users got early access. Their feedback shaped the final 20% of the design.',
        },
      ]}
      outcome="The redesign shipped on schedule and under budget. Executive task completion time dropped 60% in the first 30 days — measured, not estimated. The component library became the foundation for two subsequent product lines. The governance model we established is still in use two years later."
      next={{ title: 'CarePool iOS — Dynamic User Journeys', href: '/work/carepool' }}
    />
  )
}
