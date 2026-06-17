import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    name: 'Simran Kaur',
    role: 'Homemaker',
    location: 'Ludhiana',
    quote: "The taste instantly reminded me of homemade recipes from my childhood. Absolutely delicious. I haven't found anything this authentic in years.",
    rating: 5,
    initial: 'S',
    accent: '#0F6B43',
    size: 'large',
    gridArea: '1 / 1 / 3 / 2',
  },
  {
    name: 'Manpreet Singh',
    role: 'Business Owner',
    location: 'Chandigarh',
    quote: 'The quality is consistently excellent. Every product feels thoughtfully prepared.',
    rating: 5,
    initial: 'M',
    accent: '#C6A86B',
    size: 'small',
    gridArea: '1 / 2 / 2 / 3',
  },
  {
    name: 'Neha Sharma',
    role: 'Food Blogger',
    location: 'Amritsar',
    quote: "Garden Flavours stands out because the products taste authentic rather than commercial. As someone who writes about food, I know the difference — and this is real.",
    rating: 5,
    initial: 'N',
    accent: '#1C8C6C',
    size: 'medium',
    gridArea: '2 / 2 / 3 / 3',
  },
  {
    name: 'Rajiv Malhotra',
    role: 'Restaurant Owner',
    location: 'Jalandhar',
    quote: 'We ordered multiple varieties and every one exceeded expectations. We now serve these at our restaurant.',
    rating: 5,
    initial: 'R',
    accent: '#27A786',
    size: 'medium',
    gridArea: '3 / 1 / 4 / 2',
  },
  {
    name: 'Pooja Verma',
    role: 'Working Professional',
    location: 'Mohali',
    quote: 'The perfect combination of traditional flavours and premium quality packaging.',
    rating: 5,
    initial: 'P',
    accent: '#0F6B43',
    size: 'small',
    gridArea: '3 / 2 / 4 / 3',
  },
]

function StarRating({ count, accent }) {
  return (
    <div style={{ display: 'flex', gap: '3px' }}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} style={{ color: accent || '#C6A86B', fontSize: '0.72rem' }}>★</span>
      ))}
    </div>
  )
}

function TestimonialCard({ t, index }) {
  const cardRef = useRef(null)
  const isLarge = t.size === 'large'
  const isMedium = t.size === 'medium'

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardRef.current,
        { opacity: 0, y: 36, scale: 0.97 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 1,
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: cardRef.current, start: 'top 88%', once: true },
        }
      )
    })
    return () => ctx.revert()
  }, [index])

  return (
    <motion.div
      ref={cardRef}
      whileHover={{ y: -5, boxShadow: `0 24px 64px ${t.accent}18` }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      style={{
        gridArea: t.gridArea,
        background: isLarge
          ? `linear-gradient(148deg, ${t.accent}0a, ${t.accent}05)`
          : 'var(--beige)',
        border: `1px solid ${t.accent}1e`,
        padding: isLarge ? 'clamp(36px, 5vw, 60px)' : 'clamp(24px, 3.5vw, 40px)',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
        opacity: 0,
      }}
    >
      {/* Large ghost quote mark */}
      <div style={{
        position: 'absolute',
        top: isLarge ? '20px' : '14px',
        right: isLarge ? '26px' : '18px',
        fontFamily: 'var(--font-serif)',
        fontSize: isLarge ? '7rem' : '5rem',
        lineHeight: 1,
        color: `${t.accent}08`,
        fontWeight: 700,
        userSelect: 'none',
        pointerEvents: 'none',
      }}>"</div>

      {/* Accent bar */}
      <div style={{
        width: isLarge ? '44px' : '26px',
        height: '2px',
        background: t.accent,
        marginBottom: isLarge ? '28px' : '20px',
        opacity: 0.7,
      }} />

      {/* Quote text */}
      <p style={{
        fontFamily: 'var(--font-serif)',
        fontSize: isLarge ? 'clamp(1.05rem, 2vw, 1.4rem)' : isMedium ? 'clamp(0.92rem, 1.5vw, 1.08rem)' : '0.93rem',
        fontStyle: 'italic',
        fontWeight: 400,
        color: 'var(--text)',
        lineHeight: isLarge ? 1.75 : 1.65,
        marginBottom: isLarge ? '36px' : '24px',
        position: 'relative',
        zIndex: 1,
      }}>
        "{t.quote}"
      </p>

      {/* Author row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        {/* Avatar */}
        <div style={{
          width: isLarge ? '50px' : '40px',
          height: isLarge ? '50px' : '40px',
          borderRadius: '50%',
          background: `${t.accent}18`,
          border: `1.5px solid ${t.accent}30`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--font-serif)',
          fontSize: isLarge ? '1.35rem' : '1.05rem',
          fontWeight: 400,
          color: t.accent,
          flexShrink: 0,
        }}>
          {t.initial}
        </div>

        <div>
          <div style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.84rem',
            fontWeight: 500,
            color: 'var(--text)',
            marginBottom: '3px',
          }}>
            {t.name}
          </div>
          <div style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.7rem',
            fontWeight: 300,
            color: 'var(--text-muted)',
            letterSpacing: '0.03em',
          }}>
            {t.role} · {t.location}
          </div>
        </div>

        <div style={{ marginLeft: 'auto' }}>
          <StarRating count={t.rating} accent={t.accent} />
        </div>
      </div>
    </motion.div>
  )
}

export default function Chapter7FamilyTable() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = headerRef.current?.querySelectorAll('.table-header-el')
      if (els?.length) {
        gsap.fromTo(els,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0,
            duration: 1,
            stagger: 0.13,
            ease: 'power3.out',
            scrollTrigger: { trigger: headerRef.current, start: 'top 82%', once: true },
          }
        )
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="chapter-7"
      className="chapter"
      style={{
        background: 'var(--beige)',
        padding: 'clamp(80px, 12vw, 140px) clamp(24px, 6vw, 80px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Watermark */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(8rem, 18vw, 18rem)',
        fontWeight: 300,
        color: 'rgba(15,107,67,0.025)',
        whiteSpace: 'nowrap',
        userSelect: 'none',
        pointerEvents: 'none',
        zIndex: 0,
      }}>
        Voices
      </div>

      {/* Header */}
      <div
        ref={headerRef}
        style={{ marginBottom: 'clamp(48px, 8vw, 80px)', position: 'relative', zIndex: 1 }}
      >
        <span
          className="table-header-el section-label"
          style={{ display: 'block', marginBottom: '20px', opacity: 0 }}
        >
          Chapter VII — The Family Table
        </span>

        <h2
          className="table-header-el"
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.8rem, 6vw, 5.2rem)',
            fontWeight: 300,
            color: 'var(--text)',
            lineHeight: 1.04,
            marginBottom: '16px',
            opacity: 0,
          }}
        >
          Stories from<br />
          <span style={{ fontStyle: 'italic', color: 'var(--green-primary)' }}>those who taste.</span>
        </h2>

        <p
          className="table-header-el"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.9rem',
            fontWeight: 300,
            color: 'var(--text-muted)',
            maxWidth: '380px',
            lineHeight: 1.85,
            opacity: 0,
          }}
        >
          Real people. Real meals. Real flavours that made a difference.
        </p>
      </div>

      {/* Magazine grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gridTemplateRows: 'auto',
        gap: 'clamp(12px, 2vw, 22px)',
        position: 'relative',
        zIndex: 1,
        maxWidth: '1100px',
      }}>
        {testimonials.map((t, i) => (
          <TestimonialCard key={i} t={t} index={i} />
        ))}
      </div>

      {/* Bottom tagline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.4 }}
        style={{
          textAlign: 'center',
          marginTop: 'clamp(60px, 10vw, 100px)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <span className="gold-line" style={{ margin: '0 auto 24px', display: 'block' }} />
        <p style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(1.15rem, 2.5vw, 1.8rem)',
          fontStyle: 'italic',
          fontWeight: 300,
          color: 'var(--text)',
        }}>
          "Food creates memories. We're proud to be part of them."
        </p>
      </motion.div>
    </section>
  )
}
