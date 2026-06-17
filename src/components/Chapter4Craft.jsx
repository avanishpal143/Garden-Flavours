import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    number: '01',
    title: 'Selecting Ingredients',
    body: 'Only the finest seasonal produce makes it into our jars. Each ingredient is chosen by hand — inspected for freshness, aroma, and the promise of deep flavour.',
    emoji: '🥭',
    accent: '#0F6B43',
    tag: 'The Source',
  },
  {
    number: '02',
    title: 'Traditional Preparation',
    body: 'Recipes passed down through generations guide every step. No shortcuts. No artificial aids. Just patient, practised hands following the way it has always been done.',
    emoji: '🧄',
    accent: '#C6A86B',
    tag: 'The Heritage',
  },
  {
    number: '03',
    title: 'Slow Crafting',
    body: 'Great pickles cannot be rushed. We allow time to do its work — letting spices bloom, oils meld, and flavours deepen into something extraordinary.',
    emoji: '⏳',
    accent: '#1C8C6C',
    tag: 'The Patience',
  },
  {
    number: '04',
    title: 'Quality Check',
    body: "Every batch is tasted and verified before it leaves our kitchen. If the flavour isn't exactly right, we begin again. No compromise.",
    emoji: '✅',
    accent: '#27A786',
    tag: 'The Standard',
  },
  {
    number: '05',
    title: 'Sealed With Care',
    body: 'Each jar is filled, sealed, and labelled by hand — preserving the freshness inside and reflecting the care that went into every step before.',
    emoji: '🫙',
    accent: '#C6A86B',
    tag: 'The Promise',
  },
]

function Step({ step, index, isLast }) {
  const rowRef = useRef(null)
  const numRef = useRef(null)
  const lineRef = useRef(null)
  const textRef = useRef(null)
  const nodeRef = useRef(null)

  const isEven = index % 2 === 0

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Row reveal
      gsap.fromTo(rowRef.current,
        { opacity: 0, y: 48 },
        {
          opacity: 1, y: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: rowRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      )

      // Ghost number count-up feel
      gsap.fromTo(numRef.current,
        { opacity: 0, scale: 0.7 },
        {
          opacity: 1, scale: 1,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: rowRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      )

      // Timeline line draw
      if (lineRef.current) {
        gsap.fromTo(lineRef.current,
          { scaleY: 0, transformOrigin: 'top' },
          {
            scaleY: 1,
            duration: 1.0,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: rowRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        )
      }

      // Node pulse
      gsap.fromTo(nodeRef.current,
        { scale: 0, opacity: 0 },
        {
          scale: 1, opacity: 1,
          duration: 0.7,
          ease: 'back.out(1.8)',
          scrollTrigger: {
            trigger: rowRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      )

      // Text stagger
      const textEls = textRef.current?.querySelectorAll('.step-text-el')
      if (textEls?.length) {
        gsap.fromTo(textEls,
          { opacity: 0, y: 20 },
          {
            opacity: 1, y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: rowRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        )
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={rowRef}
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 80px 1fr',
        alignItems: 'flex-start',
        maxWidth: '960px',
        margin: '0 auto',
        padding: '0 clamp(20px, 5vw, 64px)',
        opacity: 0,
      }}
    >
      {/* Left side */}
      {isEven ? (
        <div ref={textRef} style={{ paddingRight: 'clamp(24px, 4vw, 56px)', paddingTop: '6px' }}>
          {/* Tag pill */}
          <span
            className="step-text-el"
            style={{
              display: 'inline-block',
              padding: '4px 12px',
              background: `${step.accent}14`,
              border: `1px solid ${step.accent}30`,
              borderRadius: '999px',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.62rem',
              fontWeight: 500,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: step.accent,
              marginBottom: '16px',
              opacity: 0,
            }}
          >
            {step.tag}
          </span>

          {/* Ghost number */}
          <div
            ref={numRef}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(5rem, 10vw, 9rem)',
              fontWeight: 300,
              color: `${step.accent}09`,
              lineHeight: 1,
              marginBottom: '-24px',
              opacity: 0,
              userSelect: 'none',
            }}
          >
            {step.number}
          </div>

          <span
            className="step-text-el section-label"
            style={{ color: step.accent, display: 'block', marginBottom: '14px', opacity: 0 }}
          >
            {step.title}
          </span>

          <p
            className="step-text-el"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.9rem',
              fontWeight: 300,
              color: 'var(--text-muted)',
              lineHeight: 1.85,
              maxWidth: '340px',
              opacity: 0,
            }}
          >
            {step.body}
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', justifyContent: 'flex-end', paddingRight: 'clamp(24px, 4vw, 56px)', paddingTop: '8px' }}>
          <motion.div
            whileHover={{ scale: 1.08, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            style={{
              width: 'clamp(100px, 14vw, 140px)',
              height: 'clamp(100px, 14vw, 140px)',
              borderRadius: '50%',
              background: `radial-gradient(circle, ${step.accent}14 0%, transparent 70%)`,
              border: `1px solid ${step.accent}28`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 'clamp(2.4rem, 5vw, 3.6rem)',
              boxShadow: `0 8px 32px ${step.accent}18`,
              cursor: 'default',
            }}
          >
            {step.emoji}
          </motion.div>
        </div>
      )}

      {/* Center timeline */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Node */}
        <div
          ref={nodeRef}
          style={{
            width: '52px',
            height: '52px',
            borderRadius: '50%',
            background: 'var(--beige)',
            border: `2px solid ${step.accent}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
            zIndex: 2,
            flexShrink: 0,
            boxShadow: `0 0 0 6px ${step.accent}10, 0 6px 24px ${step.accent}20`,
            opacity: 0,
          }}
        >
          {step.emoji}
        </div>

        {/* Connecting line */}
        {!isLast && (
          <div style={{
            width: '1px',
            flex: 1,
            minHeight: '72px',
            background: 'rgba(198,168,107,0.15)',
            marginTop: '4px',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div
              ref={lineRef}
              style={{
                position: 'absolute',
                inset: 0,
                background: `linear-gradient(to bottom, ${step.accent}60, rgba(198,168,107,0.2))`,
                transformOrigin: 'top',
                transform: 'scaleY(0)',
              }}
            />
          </div>
        )}
      </div>

      {/* Right side */}
      {!isEven ? (
        <div ref={textRef} style={{ paddingLeft: 'clamp(24px, 4vw, 56px)', paddingTop: '6px' }}>
          {/* Tag pill */}
          <span
            className="step-text-el"
            style={{
              display: 'inline-block',
              padding: '4px 12px',
              background: `${step.accent}14`,
              border: `1px solid ${step.accent}30`,
              borderRadius: '999px',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.62rem',
              fontWeight: 500,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: step.accent,
              marginBottom: '16px',
              opacity: 0,
            }}
          >
            {step.tag}
          </span>

          {/* Ghost number */}
          <div
            ref={numRef}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(5rem, 10vw, 9rem)',
              fontWeight: 300,
              color: `${step.accent}09`,
              lineHeight: 1,
              marginBottom: '-24px',
              opacity: 0,
              userSelect: 'none',
            }}
          >
            {step.number}
          </div>

          <span
            className="step-text-el section-label"
            style={{ color: step.accent, display: 'block', marginBottom: '14px', opacity: 0 }}
          >
            {step.title}
          </span>

          <p
            className="step-text-el"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.9rem',
              fontWeight: 300,
              color: 'var(--text-muted)',
              lineHeight: 1.85,
              maxWidth: '340px',
              opacity: 0,
            }}
          >
            {step.body}
          </p>
        </div>
      ) : (
        <div style={{ paddingLeft: 'clamp(24px, 4vw, 56px)', paddingTop: '8px' }}>
          <motion.div
            whileHover={{ scale: 1.08, rotate: -5 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            style={{
              width: 'clamp(100px, 14vw, 140px)',
              height: 'clamp(100px, 14vw, 140px)',
              borderRadius: '50%',
              background: `radial-gradient(circle, ${step.accent}14 0%, transparent 70%)`,
              border: `1px solid ${step.accent}28`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 'clamp(2.4rem, 5vw, 3.6rem)',
              boxShadow: `0 8px 32px ${step.accent}18`,
              cursor: 'default',
            }}
          >
            {step.emoji}
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default function Chapter4Craft() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const headerEls = headerRef.current?.querySelectorAll('.header-el')
      if (headerEls?.length) {
        gsap.fromTo(headerEls,
          { opacity: 0, y: 36 },
          {
            opacity: 1, y: 0,
            duration: 1.1,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="chapter-4"
      className="chapter"
      style={{
        minHeight: '100vh',
        background: 'var(--cream)',
        paddingTop: 'clamp(80px, 12vw, 140px)',
        paddingBottom: 'clamp(80px, 12vw, 140px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle dot grid */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `radial-gradient(rgba(15,107,67,0.035) 1px, transparent 1px)`,
        backgroundSize: '36px 36px',
        pointerEvents: 'none',
      }} />

      {/* Chapter label */}
      <div style={{ position: 'absolute', top: '88px', left: '48px' }}>
        <span className="section-label">Chapter IV — The Craft</span>
      </div>

      {/* Header */}
      <div
        ref={headerRef}
        style={{ textAlign: 'center', marginBottom: 'clamp(60px, 10vw, 100px)', padding: '0 24px' }}
      >
        <h2
          className="header-el"
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.8rem, 6.5vw, 5.8rem)',
            fontWeight: 300,
            color: 'var(--text)',
            lineHeight: 1.04,
            marginBottom: '20px',
            opacity: 0,
          }}
        >
          The Art of<br />
          <span style={{ fontStyle: 'italic', color: 'var(--green-primary)' }}>Slow Making</span>
        </h2>

        <p
          className="header-el"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.93rem',
            fontWeight: 300,
            color: 'var(--text-muted)',
            maxWidth: '420px',
            margin: '0 auto',
            lineHeight: 1.85,
            opacity: 0,
          }}
        >
          From hand-selected ingredients to the final sealed jar —
          every step is a deliberate act of care.
        </p>
      </div>

      {/* Timeline steps */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(56px, 9vw, 88px)' }}>
        {steps.map((step, i) => (
          <Step key={i} step={step} index={i} isLast={i === steps.length - 1} />
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1, delay: 0.2 }}
        style={{
          textAlign: 'center',
          marginTop: 'clamp(60px, 10vw, 96px)',
          padding: '0 24px',
        }}
      >
        <span className="gold-line" style={{ margin: '0 auto 24px', display: 'block' }} />
        <p style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(1rem, 2.2vw, 1.4rem)',
          fontStyle: 'italic',
          fontWeight: 300,
          color: 'var(--text-muted)',
        }}>
          "Five steps. One promise. Real flavour."
        </p>
      </motion.div>
    </section>
  )
}
