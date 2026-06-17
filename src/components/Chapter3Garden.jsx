import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ingredients = [
  { emoji: '🥭', label: 'Raw Mango',    size: '4.2rem', top: '16%', left: '10%',  depth: 0.7, floatDelay: '0s' },
  { emoji: '🌶️', label: 'Red Chilli',  size: '3.1rem', top: '58%', left: '7%',   depth: 0.9, floatDelay: '1.3s' },
  { emoji: '🫚', label: 'Mustard Oil', size: '2.9rem', top: '28%', right: '9%',  depth: 0.7, floatDelay: '0.7s' },
  { emoji: '🧄', label: 'Garlic',      size: '2.6rem', top: '72%', right: '13%', depth: 0.5, floatDelay: '2.1s' },
  { emoji: '🌿', label: 'Fresh Herbs', size: '3.8rem', top: '8%',  right: '26%', depth: 0.8, floatDelay: '0.4s' },
  { emoji: '🫙', label: 'Glass Jar',   size: '4rem',   top: '67%', left: '27%',  depth: 1.0, floatDelay: '1.6s' },
  { emoji: '🧅', label: 'Onion',       size: '2.4rem', top: '44%', left: '21%',  depth: 0.4, floatDelay: '1.0s' },
  { emoji: '🌱', label: 'Methi',       size: '2.1rem', top: '82%', right: '29%', depth: 0.3, floatDelay: '1.9s' },
  { emoji: '🫑', label: 'Green Pepper',size: '2.8rem', top: '24%', left: '42%',  depth: 0.7, floatDelay: '0.2s' },
  { emoji: '🍋', label: 'Lime',        size: '2.5rem', top: '52%', right: '5%',  depth: 0.6, floatDelay: '2.6s' },
  { emoji: '🌰', label: 'Fenugreek',   size: '1.9rem', top: '38%', right: '42%', depth: 0.5, floatDelay: '3.0s' },
]

const tags = ['Raw Mango', 'Red Chilli', 'Mustard', 'Garlic', 'Lime', 'Mixed Spice', 'Turmeric', 'Fresh Herbs']

export default function Chapter3Garden() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const tagsRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  const titleOpacity = useTransform(scrollYProgress, [0, 0.18, 0.82, 1], [0, 1, 1, 0])
  const titleY = useTransform(scrollYProgress, [0, 0.25], ['60px', '0px'])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Tags staggered reveal
      const tagEls = tagsRef.current?.querySelectorAll('.tag-pill')
      if (tagEls?.length) {
        gsap.fromTo(tagEls,
          { opacity: 0, y: 18, scale: 0.85 },
          {
            opacity: 1, y: 0, scale: 1,
            duration: 0.55,
            stagger: 0.07,
            ease: 'back.out(1.5)',
            scrollTrigger: { trigger: tagsRef.current, start: 'top 82%', once: true },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="chapter-3"
      className="chapter"
      style={{
        minHeight: '120vh',
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--beige)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Parallax background blobs */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none">
        <div style={{
          position: 'absolute',
          top: '-12%',
          left: '-6%',
          width: '65vw',
          height: '65vw',
          borderRadius: '58% 42% 52% 48% / 45% 55% 40% 60%',
          background: 'radial-gradient(circle, rgba(15,107,67,0.07) 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-8%',
          right: '-6%',
          width: '50vw',
          height: '50vw',
          borderRadius: '40% 60% 45% 55% / 55% 45% 60% 40%',
          background: 'radial-gradient(circle, rgba(198,168,107,0.08) 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute',
          top: '40%',
          left: '30%',
          width: '30vw',
          height: '30vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(39,167,134,0.04) 0%, transparent 70%)',
        }} />
      </motion.div>

      {/* SVG leaf decorations */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.1 }}>
        {[
          { top: '4%',  left: '1%',   rotate: '-18deg', size: 130 },
          { top: '42%', left: '-3%',  rotate: '32deg',  size: 95 },
          { top: '83%', left: '4%',   rotate: '-8deg',  size: 105 },
          { top: '6%',  right: '2%',  rotate: '22deg',  size: 115 },
          { top: '58%', right: '-1%', rotate: '-38deg', size: 88 },
          { top: '75%', right: '22%', rotate: '15deg',  size: 70 },
        ].map((leaf, i) => (
          <div key={i} style={{
            position: 'absolute',
            top: leaf.top,
            left: leaf.left,
            right: leaf.right,
            width: leaf.size,
            height: leaf.size,
            transform: `rotate(${leaf.rotate})`,
          }}>
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M50 5 C72 5, 95 28, 95 54 C95 80, 72 95, 50 95 C28 95, 5 80, 5 54 C5 28, 28 5, 50 5 Z"
                fill="var(--green-primary)"
              />
              <path d="M50 5 Q62 50 50 95" stroke="rgba(248,245,238,0.35)" strokeWidth="1.5" fill="none" />
              <path d="M18 38 Q50 52 82 38" stroke="rgba(248,245,238,0.18)" strokeWidth="1" fill="none" />
              <path d="M12 58 Q50 68 88 58" stroke="rgba(248,245,238,0.18)" strokeWidth="1" fill="none" />
            </svg>
          </div>
        ))}
      </div>

      {/* Chapter label */}
      <div style={{ position: 'absolute', top: '88px', left: '48px', zIndex: 10 }}>
        <span className="section-label">Chapter III — The Garden</span>
      </div>

      {/* Floating ingredients */}
      {ingredients.map((item, i) => (
        <motion.div
          key={i}
          className="float"
          style={{
            position: 'absolute',
            top: item.top,
            left: item.left,
            right: item.right,
            fontSize: item.size,
            animationDelay: item.floatDelay,
            zIndex: Math.round(item.depth * 5),
            filter: `drop-shadow(0 ${Math.round(8 * item.depth)}px ${Math.round(20 * item.depth)}px rgba(0,0,0,0.1))`,
            cursor: 'default',
          }}
          initial={{ opacity: 0, scale: 0.5, y: 40 }}
          whileInView={{ opacity: item.depth > 0.7 ? 0.9 : 0.72, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.3, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.22, opacity: 1, zIndex: 20, filter: `drop-shadow(0 12px 28px rgba(0,0,0,0.18))` }}
        >
          <div style={{ position: 'relative' }}>
            {item.emoji}
            {/* Hover label */}
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              whileHover={{ opacity: 1, y: 0 }}
              style={{
                position: 'absolute',
                bottom: '-24px',
                left: '50%',
                transform: 'translateX(-50%)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.52rem',
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                whiteSpace: 'nowrap',
                background: 'rgba(248,245,238,0.85)',
                padding: '2px 7px',
                borderRadius: '4px',
                pointerEvents: 'none',
              }}
            >
              {item.label}
            </motion.div>
          </div>
        </motion.div>
      ))}

      {/* Center text */}
      <motion.div
        style={{
          y: titleY,
          opacity: titleOpacity,
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          padding: '0 24px',
        }}
      >
        <motion.span
          className="gold-line"
          style={{ margin: '0 auto 32px', display: 'block', transformOrigin: 'center' }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
        />

        <h2 style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(3.2rem, 7.5vw, 6.5rem)',
          fontWeight: 300,
          color: 'var(--text)',
          lineHeight: 1.04,
          marginBottom: '24px',
        }}>
          Born from the<br />
          <span style={{ color: 'var(--green-primary)', fontStyle: 'italic' }}>garden.</span>
        </h2>

        <p style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 'clamp(0.88rem, 1.8vw, 1.02rem)',
          fontWeight: 300,
          color: 'var(--text-muted)',
          maxWidth: '400px',
          margin: '0 auto 40px',
          lineHeight: 1.85,
        }}>
          Every jar begins with carefully selected fresh ingredients —
          sourced for their fragrance, colour, and depth of flavour.
        </p>

        {/* Ingredient tag pills */}
        <div
          ref={tagsRef}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            justifyContent: 'center',
            maxWidth: '500px',
            margin: '0 auto',
          }}
        >
          {tags.map((tag, i) => (
            <span
              key={i}
              className="tag-pill"
              style={{
                padding: '7px 18px',
                border: '1px solid rgba(198,168,107,0.35)',
                borderRadius: '999px',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.7rem',
                fontWeight: 400,
                letterSpacing: '0.1em',
                color: 'var(--text-muted)',
                background: 'rgba(248,245,238,0.75)',
                opacity: 0,
                cursor: 'default',
                transition: 'background 0.3s, color 0.3s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--green-primary)'
                e.currentTarget.style.color = 'var(--cream)'
                e.currentTarget.style.borderColor = 'var(--green-primary)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(248,245,238,0.75)'
                e.currentTarget.style.color = 'var(--text-muted)'
                e.currentTarget.style.borderColor = 'rgba(198,168,107,0.35)'
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
