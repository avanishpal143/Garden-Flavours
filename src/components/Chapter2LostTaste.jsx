import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const contrast = [
  { left: 'Fast.', right: 'Slow.' },
  { left: 'Processed.', right: 'Handcrafted.' },
  { left: 'Forgotten.', right: 'Remembered.' },
]

export default function Chapter2LostTaste() {
  const sectionRef = useRef(null)
  const statementRef = useRef(null)
  const leftPanelRef = useRef(null)
  const rightPanelRef = useRef(null)
  const dividerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0])
  const statementY = useTransform(scrollYProgress, [0.05, 0.3], ['50px', '0px'])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Statement reveal
      gsap.fromTo(statementRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: statementRef.current, start: 'top 85%', once: true },
        }
      )

      // Left panel slide in
      gsap.fromTo(leftPanelRef.current,
        { x: -60, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1.1, ease: 'expo.out',
          scrollTrigger: { trigger: leftPanelRef.current, start: 'top 80%', once: true },
        }
      )

      // Right panel slide in
      gsap.fromTo(rightPanelRef.current,
        { x: 60, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1.1, ease: 'expo.out',
          scrollTrigger: { trigger: rightPanelRef.current, start: 'top 80%', once: true },
        }
      )

      // Divider draw
      gsap.fromTo(dividerRef.current,
        { scaleY: 0, transformOrigin: 'top' },
        {
          scaleY: 1, duration: 1.4, ease: 'power2.inOut',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 60%', once: true },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="chapter-2"
      className="chapter"
      style={{
        minHeight: '100vh',
        background: 'var(--cream)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Chapter label */}
      <motion.div
        style={{ opacity }}
        className="absolute"
        initial={false}
        aria-hidden
      >
        <span
          style={{
            position: 'absolute',
            top: '88px',
            left: '48px',
          }}
          className="section-label"
        >
          Chapter II — The Lost Taste
        </span>
      </motion.div>

      {/* Central statement */}
      <div ref={statementRef} style={{ textAlign: 'center', padding: '80px 32px 48px', opacity: 0 }}>
        <p style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(1.6rem, 4.2vw, 3.4rem)',
          fontWeight: 300,
          fontStyle: 'italic',
          color: 'var(--text)',
          maxWidth: '800px',
          margin: '0 auto',
          lineHeight: 1.25,
        }}>
          "Some flavours disappeared<br />
          <span style={{ color: 'var(--green-primary)' }}>when food became faster."</span>
        </p>
        <div style={{ width: '40px', height: '1px', background: 'var(--gold)', margin: '32px auto 0' }} />
      </div>

      {/* Split screen */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        flex: 1,
        position: 'relative',
        minHeight: '65vh',
      }}>
        {/* Left — modern / industrial */}
        <div
          ref={leftPanelRef}
          style={{ position: 'relative', overflow: 'hidden', opacity: 0 }}
        >
          {/* Background */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(145deg, #e2dbd0 0%, #cec5b8 100%)',
          }} />
          {/* Grid lines — factory feel */}
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              repeating-linear-gradient(0deg, rgba(0,0,0,0.03) 0, rgba(0,0,0,0.03) 1px, transparent 1px, transparent 44px),
              repeating-linear-gradient(90deg, rgba(0,0,0,0.025) 0, rgba(0,0,0,0.025) 1px, transparent 1px, transparent 44px)
            `,
          }} />

          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: 'clamp(32px, 6vw, 84px)',
          }}>
            <span className="section-label" style={{ color: 'rgba(36,51,43,0.35)', marginBottom: '36px' }}>
              The Modern Shelf
            </span>

            {/* Strikethrough words */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '44px' }}>
              {contrast.map((pair, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.14, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(2.4rem, 4.5vw, 4.2rem)',
                    fontWeight: 300,
                    color: 'rgba(36,51,43,0.28)',
                    lineHeight: 1.1,
                    textDecoration: 'line-through',
                    textDecorationColor: 'rgba(36,51,43,0.18)',
                    textDecorationThickness: '1px',
                  }}
                >
                  {pair.left}
                </motion.div>
              ))}
            </div>

            {/* Barcode */}
            <div style={{ display: 'flex', gap: '2px', opacity: 0.18, marginBottom: '28px' }}>
              {Array.from({ length: 28 }).map((_, i) => (
                <div key={i} style={{
                  width: i % 4 === 0 ? '3px' : '1.5px',
                  height: i % 6 === 0 ? '40px' : '28px',
                  background: 'var(--text)',
                }} />
              ))}
            </div>

            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.83rem',
              fontWeight: 300,
              color: 'rgba(36,51,43,0.42)',
              lineHeight: 1.75,
              maxWidth: '300px',
            }}>
              Preservatives. Artificial flavours.<br />
              Designed for shelf life, not life's shelves.
            </p>

            {/* "E-numbers" scattered */}
            <div style={{
              marginTop: '24px',
              display: 'flex',
              gap: '8px',
              flexWrap: 'wrap',
              maxWidth: '280px',
            }}>
              {['E211', 'E330', 'E621', 'E110', 'E202'].map((e, i) => (
                <span key={i} style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.65rem',
                  fontWeight: 500,
                  letterSpacing: '0.1em',
                  color: 'rgba(36,51,43,0.22)',
                  border: '1px solid rgba(36,51,43,0.12)',
                  padding: '3px 8px',
                  borderRadius: '2px',
                }}>
                  {e}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Gold divider */}
        <div
          ref={dividerRef}
          style={{
            position: 'absolute',
            left: '50%',
            top: '8%',
            bottom: '8%',
            width: '1px',
            background: 'linear-gradient(to bottom, transparent, var(--gold) 25%, var(--gold) 75%, transparent)',
            zIndex: 5,
            opacity: 0.5,
            transformOrigin: 'top',
          }}
        />

        {/* Right — traditional / warm */}
        <div
          ref={rightPanelRef}
          style={{ position: 'relative', overflow: 'hidden', opacity: 0 }}
        >
          <div style={{
            position: 'absolute',
            inset: 0,
            background: `
              radial-gradient(ellipse 80% 70% at 40% 50%, rgba(15,107,67,0.07) 0%, transparent 70%),
              linear-gradient(145deg, #f8f5ee 0%, #efe6d5 100%)
            `,
          }} />

          {/* Organic shape */}
          <div style={{
            position: 'absolute',
            top: '8%',
            right: '8%',
            width: '260px',
            height: '260px',
            borderRadius: '58% 42% 68% 32% / 48% 58% 42% 52%',
            background: 'radial-gradient(circle, rgba(15,107,67,0.07) 0%, transparent 70%)',
          }} />

          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: 'clamp(32px, 6vw, 84px)',
          }}>
            <span className="section-label" style={{ marginBottom: '36px' }}>
              The Garden Table
            </span>

            {/* Bold living words */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '44px' }}>
              {contrast.map((pair, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.14, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(2.4rem, 4.5vw, 4.2rem)',
                    fontWeight: 300,
                    color: 'var(--green-primary)',
                    lineHeight: 1.1,
                  }}
                >
                  {pair.right}
                </motion.div>
              ))}
            </div>

            {/* Decorative jars */}
            <div style={{ display: 'flex', gap: '18px', fontSize: '2rem', marginBottom: '28px' }}>
              {['🫙', '🌿', '🌶️', '🧄'].map((e, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 14, scale: 0.7 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.7 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="float"
                  style={{ animationDelay: `${i * 0.7}s`, display: 'inline-block' }}
                >
                  {e}
                </motion.span>
              ))}
            </div>

            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.83rem',
              fontWeight: 300,
              color: 'var(--text-muted)',
              lineHeight: 1.75,
              maxWidth: '300px',
            }}>
              Traditional recipes. Real ingredients.<br />
              Made the way it always should have been.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom editorial quote */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
        style={{
          padding: 'clamp(48px, 8vw, 88px) clamp(24px, 6vw, 80px)',
          textAlign: 'center',
          borderTop: '1px solid rgba(198,168,107,0.12)',
          position: 'relative',
        }}
      >
        {/* Large decorative quotation */}
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: 'var(--font-serif)',
          fontSize: '8rem',
          lineHeight: 1,
          color: 'rgba(198,168,107,0.06)',
          fontWeight: 700,
          userSelect: 'none',
          pointerEvents: 'none',
        }}>"</div>

        <p style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(1.05rem, 2.4vw, 1.55rem)',
          fontWeight: 300,
          fontStyle: 'italic',
          color: 'var(--text)',
          maxWidth: '660px',
          margin: '0 auto',
          lineHeight: 1.65,
          position: 'relative',
          zIndex: 1,
        }}>
          Garden Flavours was created to preserve those experiences —
          <span style={{ color: 'var(--gold)' }}> because some tastes should never be forgotten.</span>
        </p>
      </motion.div>
    </section>
  )
}
