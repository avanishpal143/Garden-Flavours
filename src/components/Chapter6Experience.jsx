import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const scenes = [
  {
    feeling: 'Comfort',
    headline: 'The first bite that tastes like home.',
    body: "You've just arrived after a long journey. The table is set. There's dal. There's rice. And there, beside the plate, a small jar — whose contents turn an ordinary meal into the best you've had in months.",
    emoji: '🏡',
    accent: '#0F6B43',
    bg: 'linear-gradient(140deg, #ede8df 0%, #e2d9c8 100%)',
    quote: '"That feeling when a meal feels like an embrace."',
  },
  {
    feeling: 'Celebration',
    headline: 'Every festival deserves a table this full.',
    body: 'Diwali. Lohri. Baisakhi. The extended family gathers, and the table stretches longer than it has all year. Our condiments sit in the centre — familiar, beloved, passed from hand to hand.',
    emoji: '🪔',
    accent: '#C6A86B',
    bg: 'linear-gradient(140deg, #f2ece0 0%, #e8dfc8 100%)',
    quote: '"The flavour that ties a celebration together."',
  },
  {
    feeling: 'Gifting',
    headline: 'The most thoughtful gift is a taste of home.',
    body: 'When you want to give something real — something that speaks of time, attention, and love — a jar of Garden Flavours carries more meaning than anything wrapped in a box.',
    emoji: '🎁',
    accent: '#1C8C6C',
    bg: 'linear-gradient(140deg, #e8f5ec 0%, #d8ede0 100%)',
    quote: '"Give someone the gift of a memory."',
  },
  {
    feeling: 'Nostalgia',
    headline: 'A taste you thought only existed in memory.',
    body: "You've searched. You've tried. But nothing ever came close to the pickle your grandmother made. Until now. Some flavours shouldn't only exist in the past.",
    emoji: '🧓',
    accent: '#27A786',
    bg: 'linear-gradient(140deg, #e8f7f2 0%, #d4edea 100%)',
    quote: '"Some tastes should never be forgotten."',
  },
]

function SceneBlock({ scene, index }) {
  const ref = useRef(null)
  const textRef = useRef(null)
  const visualRef = useRef(null)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'start 0.12'] })
  const isEven = index % 2 === 0
  const opacity = useTransform(scrollYProgress, [0, 0.35, 0.88, 1], [0, 1, 1, 0.85])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Visual panel
      gsap.fromTo(visualRef.current,
        { opacity: 0, x: isEven ? -50 : 50, scale: 0.97 },
        {
          opacity: 1, x: 0, scale: 1,
          duration: 1.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: ref.current, start: 'top 84%', once: true },
        }
      )

      // Text stagger
      const els = textRef.current?.querySelectorAll('.scene-text-el')
      if (els?.length) {
        gsap.fromTo(els,
          { opacity: 0, y: 24 },
          {
            opacity: 1, y: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: textRef.current, start: 'top 82%', once: true },
          }
        )
      }
    })
    return () => ctx.revert()
  }, [isEven])

  return (
    <motion.div ref={ref} style={{ opacity }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        minHeight: '72vh',
        direction: isEven ? 'ltr' : 'rtl',
      }}>
        {/* Visual */}
        <div
          ref={visualRef}
          style={{
            background: scene.bg,
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            direction: 'ltr',
            opacity: 0,
          }}
        >
          {/* Organic blob */}
          <div style={{
            position: 'absolute',
            width: '68%',
            height: '68%',
            borderRadius: '58% 42% 53% 47% / 46% 60% 40% 54%',
            background: `radial-gradient(circle, ${scene.accent}14 0%, transparent 68%)`,
          }} />

          {/* Feeling watermark */}
          <div style={{
            position: 'absolute',
            bottom: '28px',
            left: '50%',
            transform: 'translateX(-50%)',
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.8rem, 7vw, 5.8rem)',
            fontWeight: 300,
            color: `${scene.accent}09`,
            letterSpacing: '0.1em',
            whiteSpace: 'nowrap',
            userSelect: 'none',
          }}>
            {scene.feeling}
          </div>

          {/* Main emoji */}
          <motion.div
            style={{ fontSize: 'clamp(5rem, 12vw, 9.5rem)', position: 'relative', zIndex: 2 }}
            className="float-slow"
            initial={{ scale: 0.65, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.09 }}
          >
            {scene.emoji}
          </motion.div>

          {/* Decorative ring circles */}
          {[
            { s: 60, t: '18%', l: '14%', op: 0.14 },
            { s: 44, t: '68%', l: '78%', op: 0.11 },
            { s: 30, t: '38%', l: '84%', op: 0.09 },
          ].map((c, ci) => (
            <motion.div
              key={ci}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: c.op }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 + ci * 0.15 }}
              style={{
                position: 'absolute',
                top: c.t,
                left: c.l,
                width: c.s * 2,
                height: c.s * 2,
                borderRadius: '50%',
                border: `1px solid ${scene.accent}`,
                opacity: 0,
              }}
            />
          ))}
        </div>

        {/* Text */}
        <div
          ref={textRef}
          style={{
            direction: 'ltr',
            background: 'var(--cream)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: 'clamp(40px, 7vw, 100px)',
          }}
        >
          <span
            className="scene-text-el"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.63rem',
              fontWeight: 600,
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              color: scene.accent,
              display: 'block',
              marginBottom: '20px',
              opacity: 0,
            }}
          >
            The feeling — {scene.feeling}
          </span>

          <h3
            className="scene-text-el"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.7rem, 3.5vw, 2.8rem)',
              fontWeight: 300,
              color: 'var(--text)',
              lineHeight: 1.18,
              marginBottom: '24px',
              opacity: 0,
            }}
          >
            {scene.headline}
          </h3>

          <p
            className="scene-text-el"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.88rem',
              fontWeight: 300,
              color: 'var(--text-muted)',
              lineHeight: 1.9,
              maxWidth: '380px',
              marginBottom: '32px',
              opacity: 0,
            }}
          >
            {scene.body}
          </p>

          <blockquote
            className="scene-text-el"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(0.95rem, 1.8vw, 1.18rem)',
              fontStyle: 'italic',
              color: scene.accent,
              paddingLeft: '20px',
              borderLeft: `2px solid ${scene.accent}38`,
              lineHeight: 1.65,
              maxWidth: '340px',
              opacity: 0,
            }}
          >
            {scene.quote}
          </blockquote>
        </div>
      </div>
    </motion.div>
  )
}

export default function Chapter6Experience() {
  const headerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = headerRef.current?.querySelectorAll('.exp-header-el')
      if (els?.length) {
        gsap.fromTo(els,
          { opacity: 0, y: 32 },
          {
            opacity: 1, y: 0,
            duration: 1.1,
            stagger: 0.13,
            ease: 'power3.out',
            scrollTrigger: { trigger: headerRef.current, start: 'top 82%', once: true },
          }
        )
      }
    }, headerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="chapter-6" className="chapter" style={{ background: 'var(--cream)' }}>
      {/* Header */}
      <div
        ref={headerRef}
        style={{
          padding: 'clamp(80px, 12vw, 128px) clamp(24px, 6vw, 80px) clamp(60px, 8vw, 80px)',
          textAlign: 'center',
          borderBottom: '1px solid rgba(198,168,107,0.12)',
        }}
      >
        <span
          className="exp-header-el section-label"
          style={{ display: 'block', marginBottom: '20px', opacity: 0 }}
        >
          Chapter VI — The Experience
        </span>

        <h2
          className="exp-header-el"
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(3rem, 7vw, 6.5rem)',
            fontWeight: 300,
            color: 'var(--text)',
            lineHeight: 1.04,
            marginBottom: '20px',
            opacity: 0,
          }}
        >
          Not a product.<br />
          <span style={{ fontStyle: 'italic', color: 'var(--green-primary)' }}>A feeling.</span>
        </h2>

        <p
          className="exp-header-el"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.93rem',
            fontWeight: 300,
            color: 'var(--text-muted)',
            maxWidth: '440px',
            margin: '0 auto',
            lineHeight: 1.85,
            opacity: 0,
          }}
        >
          Food is never just food. It carries memory, connection, celebration, and love.
          Garden Flavours is the thread that ties it all together.
        </p>
      </div>

      {scenes.map((scene, i) => (
        <SceneBlock key={i} scene={scene} index={i} />
      ))}
    </section>
  )
}
