import CaseStudyLayout from '../components/CaseStudyLayout'

export default function CaseStudyCarePool() {
  return (
    <CaseStudyLayout
      label="CarePool iOS"
      title="Designing Dynamic User Journeys for CarePool iOS"
      subtitle="Real-time ride coordination for elderly and disabled riders. The complexity is in the backend. The design's job was to make sure none of that complexity reached the user."
      year="2022"
      accent="#22c55e"
      tags={['Mobile UX', 'iOS', 'State-Driven Design', 'Accessibility', 'Real-Time Systems']}
      metrics={[
        { value: '3x', label: 'Booking completion rate' },
        { value: 'AA', label: 'WCAG accessibility' },
        { value: '94%', label: 'Task success rate' },
        { value: '4.8★', label: 'App Store rating' },
      ]}
      heroContent={
        <div style={{
          width: '100%',
          minHeight: '420px',
          background: 'linear-gradient(135deg, #0a1f0f 0%, #0a0f0a 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '40px',
          padding: '60px',
          flexWrap: 'wrap',
        }}>
          {['Scheduled', 'En Route', 'Arrived', 'Completed'].map((state, i) => (
            <div key={state} style={{
              background: i === 2 ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.04)',
              border: `1px solid ${i === 2 ? 'rgba(34,197,94,0.4)' : 'rgba(255,255,255,0.08)'}`,
              borderRadius: '12px',
              padding: '20px 24px',
              minWidth: '140px',
              textAlign: 'center',
            }}>
              <div style={{
                width: 10, height: 10, borderRadius: '50%',
                background: i === 2 ? '#22c55e' : i < 2 ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
                margin: '0 auto 12px',
                boxShadow: i === 2 ? '0 0 12px #22c55e' : 'none',
              }} />
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: i === 2 ? '#22c55e' : 'rgba(255,255,255,0.4)', letterSpacing: '0.06em' }}>
                {state}
              </div>
            </div>
          ))}
        </div>
      }
      overview="CarePool coordinates non-emergency medical transportation for elderly and disabled riders. Behind the scenes: dynamic routing, caregiver coordination, real-time driver tracking, insurance verification, and accessibility needs assessment — all running simultaneously. The brief was to surface the right information at the right moment without overwhelming users who may have limited tech literacy, physical constraints, or both."
      challenge="Previous versions tried to show riders everything at once. The resulting UI was dense, anxiety-inducing, and required multiple support calls per day. The deeper problem: the app had no coherent state model. Different views would show conflicting information about the same ride. We needed to design the state machine before we designed a single screen."
      process={[
        {
          step: '01',
          title: 'Ride state modeling',
          body: 'Mapped every possible ride state, transition, and edge case with the engineering team before opening Figma. 14 distinct states. 6 error states. 3 cancellation paths. Once the state machine was documented, the UI design was almost obvious.',
        },
        {
          step: '02',
          title: 'Accessibility-first design constraints',
          body: 'Set minimum touch targets of 48px, required all critical actions to be reachable with one thumb, and designed every state to work with VoiceOver from day one — not as an afterthought. This constraint actually simplified the design.',
        },
        {
          step: '03',
          title: 'Progressive disclosure of complexity',
          body: 'Built a three-level information hierarchy: the headline state (what\'s happening right now), the supporting detail (when, where, who), and the full context (accessible on demand). Most users only ever needed level one.',
        },
        {
          step: '04',
          title: 'Caregiver coordination layer',
          body: 'Many riders had caregivers who also needed visibility into the ride. Designed a parallel notification and status layer that kept caregivers informed without cluttering the rider\'s primary experience.',
        },
      ]}
      outcome="Booking completion rate tripled post-launch. Support call volume dropped significantly as the ambiguous states that triggered confusion were eliminated. The app achieved WCAG AA compliance — a first for CarePool — and maintained a 4.8-star App Store rating through its first year."
      next={{ title: 'Holman Design System — Scaling Across 15 Domains', href: '/work/holman' }}
    />
  )
}
