import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import gsap from 'gsap'

const lines = [
  { text: 'Every Great Meal', italic: false },
  { text: 'Begins With', italic: false },
  { text: 'A Memory.', italic: true },
]

// Animated grain canvas overlay
function GrainOverlay() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animFrame
    let tick = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      tick++
      if (tick % 3 !== 0) { animFrame = requestAnimationFrame(draw); return }
      const { width, height } = canvas
      const imageData = ctx.createImageData(width, height)
      const data = imageData.data
      for (let i = 0; i < data.length; i += 4) {
        const v = Math.random() * 255
        data[i] = v; data[i + 1] = v; data[i + 2] = v
        data[i + 3] = 18
      }
      ctx.putImageData(imageData, 0, 0)
      animFrame = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(animFrame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 4,
        mixBlendMode: 'overlay',
        opacity: 0.45,
      }}
    />
  )
}

export default function Chapter1Memory() {
  const containerRef = useRef(null)
  const headlineRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctaRef = useRef(null)
  const labelRef = useRef(null)
  const lineRefs = useRef([])

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const bgX = useTransform(mouseX, [-1, 1], ['-3%', '3%'])
  const bgY = useTransform(mouseY, [-1, 1], ['-3%', '3%'])
  const layer1X = useTransform(mouseX, [-1, 1], ['-6%', '6%'])
  const layer1Y = useTransform(mouseY, [-1, 1], ['-6%', '6%'])
  const layer2X = useTransform(mouseX, [-1, 1], ['-10%', '10%'])
  const layer2Y = useTransform(mouseY, [-1, 1], ['-10%', '10%'])

  const [ready, setReady] = useState(false)

  useEffect(() => {
    // GSAP entrance timeline
    const tl = gsap.timeline({ delay: 0.4 })

    tl.fromTo(labelRef.current,
      { opacity: 0, x: -16 },
      { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out' },
      '-=0.5'
    )

    lineRefs.current.forEach((el, i) => {
      if (!el) return
      tl.fromTo(el,
        { y: '110%', opacity: 0, skewX: 3 },
        { y: '0%', opacity: 1, skewX: 0, duration: 1.1, ease: 'expo.out' },
        `-=0.7`
      )
    })

    tl.fromTo(subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo(ctaRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
      '-=0.5'
    )
    .call(() => setReady(true))

    return () => tl.kill()
  }, [])

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    animate(mouseX, x, { duration: 1.6, ease: 'easeOut' })
    animate(mouseY, y, { duration: 1.6, ease: 'easeOut' })
  }

  return (
    <section
      ref={containerRef}
      id="chapter-1"
      className="chapter"
      onMouseMove={handleMouseMove}
      style={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0a1a10',
        paddingTop: '68px', /* clear the fixed navbar */
      }}
    >
      {/* ── Layer 0: Deep background gradient ── */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="absolute"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 4, ease: 'easeOut' }}
      >
        <div style={{
          position: 'absolute',
          inset: '-8%',
          background: `
            radial-gradient(ellipse 100% 80% at 55% 35%, rgba(15,107,67,0.42) 0%, transparent 65%),
            radial-gradient(ellipse 70% 90% at 15% 75%, rgba(198,168,107,0.12) 0%, transparent 55%),
            radial-gradient(ellipse 50% 50% at 85% 10%, rgba(28,140,108,0.18) 0%, transparent 55%),
            linear-gradient(170deg, #0a1a10 0%, #091610 35%, #0c1e14 70%, #0a1608 100%)
          `,
          width: '116%',
          height: '116%',
        }} />
      </motion.div>

      {/* ── Layer 1: Simulated kitchen light shafts ── */}
      <motion.div
        style={{ x: layer1X, y: layer1Y }}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Light shaft 1 — warm golden */}
        <div style={{
          position: 'absolute',
          top: 0,
          right: '15%',
          width: '280px',
          height: '100%',
          background: 'linear-gradient(180deg, rgba(198,168,107,0.08) 0%, transparent 60%)',
          transform: 'skewX(-8deg)',
          transformOrigin: 'top',
        }} />
        {/* Light shaft 2 — soft green */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: '25%',
          width: '180px',
          height: '80%',
          background: 'linear-gradient(180deg, rgba(15,107,67,0.07) 0%, transparent 55%)',
          transform: 'skewX(12deg)',
          transformOrigin: 'top',
        }} />
        {/* Conic light from upper right */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: `
            conic-gradient(from 195deg at 72% 18%, transparent 0deg, rgba(198,168,107,0.07) 9deg, transparent 18deg),
            conic-gradient(from 205deg at 68% 12%, transparent 0deg, rgba(198,168,107,0.05) 7deg, transparent 14deg)
          `,
        }} />
      </motion.div>

      {/* ── Layer 2: Organic floating blobs ── */}
      <motion.div style={{ x: layer2X, y: layer2Y }} className="absolute inset-0 pointer-events-none">
        {[
          { size: 480, top: '5%', left: '-8%', opacity: 0.07, delay: 0, colorA: '15,107,67' },
          { size: 300, top: '55%', right: '-5%', opacity: 0.05, delay: 1, colorA: '198,168,107' },
          { size: 200, top: '25%', right: '12%', opacity: 0.06, delay: 2, colorA: '15,107,67' },
          { size: 140, top: '72%', left: '18%', opacity: 0.04, delay: 1.5, colorA: '198,168,107' },
          { size: 90, top: '40%', left: '8%', opacity: 0.05, delay: 0.7, colorA: '39,167,134' },
        ].map((shape, i) => (
          <motion.div
            key={i}
            className="blob float-slow"
            style={{
              position: 'absolute',
              width: shape.size,
              height: shape.size,
              top: shape.top,
              left: shape.left,
              right: shape.right,
              background: `radial-gradient(circle, rgba(${shape.colorA},${shape.opacity * 2.5}) 0%, transparent 65%)`,
              animationDelay: `${shape.delay * 1.5}s`,
            }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 3, delay: shape.delay * 0.25, ease: 'easeOut' }}
          />
        ))}
      </motion.div>

      {/* ── Grain overlay ── */}
      <GrainOverlay />

      {/* ── Floating ingredients ── */}
      {[
        { emoji: '🌿', size: '2.4rem', top: '14%', left: '7%', delay: 2.2, floatDelay: '0s', rotate: '-15deg' },
        { emoji: '🫙', size: '3rem', top: '68%', left: '5%', delay: 2.6, floatDelay: '2.1s', rotate: '8deg' },
        { emoji: '🌶️', size: '2rem', top: '18%', right: '9%', delay: 2.4, floatDelay: '0.8s', rotate: '20deg' },
        { emoji: '🧄', size: '1.9rem', top: '78%', right: '12%', delay: 2.8, floatDelay: '3.2s', rotate: '-5deg' },
        { emoji: '🥭', size: '2.2rem', top: '50%', right: '5%', delay: 3.0, floatDelay: '1.5s', rotate: '10deg' },
        { emoji: '✦', size: '0.9rem', top: '38%', left: '16%', delay: 3.2, floatDelay: '1.2s', color: 'var(--gold)' },
        { emoji: '✦', size: '0.55rem', top: '62%', right: '22%', delay: 3.5, floatDelay: '2.5s', color: 'rgba(198,168,107,0.45)' },
      ].map((el, i) => (
        <motion.div
          key={i}
          className="float"
          style={{
            position: 'absolute',
            top: el.top,
            left: el.left,
            right: el.right,
            fontSize: el.size,
            animationDelay: el.floatDelay,
            color: el.color || 'inherit',
            transform: `rotate(${el.rotate || '0deg'})`,
            filter: 'drop-shadow(0 6px 16px rgba(0,0,0,0.5))',
            zIndex: 2,
          }}
          initial={{ opacity: 0, y: 24, scale: 0.7 }}
          animate={{ opacity: 0.72, y: 0, scale: 1 }}
          transition={{ duration: 1.8, delay: el.delay, ease: [0.16, 1, 0.3, 1] }}
        >
          {el.emoji}
        </motion.div>
      ))}

      {/* ── Chapter label — sits below navbar (68px) ── */}
      <div
        ref={labelRef}
        style={{
          position: 'absolute',
          top: '88px',
          left: '40px',
          zIndex: 10,
          opacity: 0,
        }}
      >
        <span className="section-label" style={{ color: 'rgba(198,168,107,0.55)', fontSize: '0.62rem' }}>
          Chapter I — The Memory
        </span>
      </div>

      {/* ── Main headline ── */}
      <div style={{ position: 'relative', zIndex: 5, textAlign: 'center', padding: '0 24px' }}>
        <div ref={headlineRef} style={{ marginBottom: '36px' }}>
          {lines.map((line, i) => (
            <div key={i} style={{ overflow: 'hidden', marginBottom: i === 2 ? '0' : '2px' }}>
              <div
                ref={el => lineRefs.current[i] = el}
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(3.4rem, 9.5vw, 8.5rem)',
                  fontWeight: 300,
                  lineHeight: 1.04,
                  color: 'var(--cream)',
                  fontStyle: line.italic ? 'italic' : 'normal',
                  textShadow: '0 4px 48px rgba(0,0,0,0.7)',
                  opacity: 0,
                  willChange: 'transform',
                  display: 'block',
                }}
              >
                {i === 1 ? (
                  <>
                    Begins{' '}
                    <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>With</span>
                  </>
                ) : line.text}
              </div>
            </div>
          ))}
        </div>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(0.82rem, 1.8vw, 1rem)',
            fontWeight: 300,
            letterSpacing: '0.07em',
            color: 'rgba(248,245,238,0.5)',
            maxWidth: '460px',
            margin: '0 auto 44px',
            lineHeight: 1.75,
            opacity: 0,
          }}
        >
          Handcrafted pickles, chutneys & condiments made<br />
          with time-tested recipes and genuine care.
        </p>

        {/* Gold line + CTA */}
        <div
          ref={ctaRef}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '24px',
            opacity: 0,
          }}
        >
          <motion.span
            className="gold-line"
            initial={{ scaleX: 0 }}
            animate={ready ? { scaleX: 1 } : {}}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            style={{ transformOrigin: 'center' }}
          />
          <motion.button
            className="cta-btn"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              document.getElementById('chapter-2')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <span>Discover The Story</span>
            <span style={{ fontSize: '1.1rem' }}>↓</span>
          </motion.button>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '36px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 3.2 }}
      >
        <span style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.6rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'rgba(248,245,238,0.35)',
        }}>
          Scroll
        </span>
        <motion.div
          style={{
            width: '1px',
            height: '52px',
            background: 'linear-gradient(to bottom, rgba(198,168,107,0.7), transparent)',
          }}
          animate={{ scaleY: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.4 }}
        />
      </motion.div>

      {/* ── Vignette ── */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse 110% 110% at 50% 50%, transparent 35%, rgba(0,0,0,0.65) 100%)',
        pointerEvents: 'none',
        zIndex: 3,
      }} />

      {/* ── Bottom fade-into-next ── */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '120px',
        background: 'linear-gradient(to bottom, transparent, var(--cream))',
        pointerEvents: 'none',
        zIndex: 6,
      }} />
    </section>
  )
}
