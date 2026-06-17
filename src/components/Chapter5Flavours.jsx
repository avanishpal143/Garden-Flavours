import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const products = [
  {
    id: 'pickles',
    title: 'Traditional Pickles',
    subtitle: 'Bold. Tangy. Timeless.',
    story: "Our pickles are crafted from a recipe that hasn't changed in decades — because why fix what generations have perfected? Each jar is packed with seasonal raw mango, lime, or mixed vegetables, marinated in mustard oil and an heirloom spice blend.",
    ingredients: ['Raw Mango', 'Mustard Oil', 'Fenugreek', 'Red Chilli', 'Turmeric', 'Asafoetida'],
    serving: 'Pair with dal-chawal, parathas, or any simple home meal to transform it completely.',
    emoji: '🥭',
    accent: '#0F6B43',
    bg: 'linear-gradient(140deg, #ede8df 0%, #e2d9c8 100%)',
    floatingItems: ['🌶️', '🧄', '🌿', '✦'],
    tag: 'Our Heritage',
  },
  {
    id: 'chutneys',
    title: 'Signature Chutneys',
    subtitle: 'Fresh. Vibrant. Alive.',
    story: 'Made fresh in small batches, our chutneys carry the brightness of garden herbs and the warmth of carefully measured spices. Each variety tells a story of regional India — from the tangy mint of the North to the coconut-rich blends of the South.',
    ingredients: ['Fresh Mint', 'Coriander', 'Green Chilli', 'Ginger', 'Lemon', 'Roasted Cumin'],
    serving: 'Serve alongside snacks, spread on sandwiches, or as a dipping sauce for your favourite starters.',
    emoji: '🌿',
    accent: '#1C8C6C',
    bg: 'linear-gradient(140deg, #e8f5ec 0%, #d8ede0 100%)',
    floatingItems: ['🫑', '🧅', '🍋', '✦'],
    tag: 'Garden Fresh',
  },
  {
    id: 'condiments',
    title: 'Homemade Condiments',
    subtitle: 'Thoughtful. Balanced. Rich.',
    story: 'Beyond pickles and chutneys lies a world of flavour enhancers — our condiments. Crafted to add depth and complexity to meals that deserve more than ordinary sauces. Every jar is a quiet companion to the dishes you love most.',
    ingredients: ['Tamarind', 'Jaggery', 'Cumin', 'Mixed Spices', 'Black Salt', 'Ginger Paste'],
    serving: 'Use as marinades, mix into yoghurt, or drizzle over chaats and street food at home.',
    emoji: '🫙',
    accent: '#C6A86B',
    bg: 'linear-gradient(140deg, #f2ece0 0%, #e8dfc8 100%)',
    floatingItems: ['🌰', '🫚', '🌿', '✦'],
    tag: 'Kitchen Essentials',
  },
  {
    id: 'seasonal',
    title: 'Seasonal Specialties',
    subtitle: 'Limited. Precious. Unmissable.',
    story: 'Some flavours only come around once a year — and we capture them at their absolute peak. Our seasonal offerings follow the natural calendar, honouring the ingredients that time and nature make temporarily perfect.',
    ingredients: ['Seasonal Produce', 'Regional Spices', 'Traditional Methods'],
    serving: "Available in limited quantities each season. When they're gone, they're gone until next year.",
    emoji: '🌸',
    accent: '#27A786',
    bg: 'linear-gradient(140deg, #e8f7f2 0%, #d4edea 100%)',
    floatingItems: ['🌺', '🍃', '🌼', '✦'],
    tag: 'Limited Batch',
  },
]

function ProductSection({ product, index }) {
  const ref = useRef(null)
  const textRef = useRef(null)
  const imgRef = useRef(null)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'start 0.05'] })
  const isEven = index % 2 === 0
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.0])
  const imgOpacity = useTransform(scrollYProgress, [0, 0.3], [0.6, 1])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Panel reveal
      gsap.fromTo(ref.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 88%',
            once: true,
          },
        }
      )

      // Text elements stagger
      const els = textRef.current?.querySelectorAll('.product-text-el')
      if (els?.length) {
        gsap.fromTo(els,
          { opacity: 0, y: 22 },
          {
            opacity: 1, y: 0,
            duration: 0.8,
            stagger: 0.09,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: textRef.current,
              start: 'top 82%',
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
      ref={ref}
      style={{ opacity: 0 }}
    >
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        minHeight: '88vh',
        direction: isEven ? 'ltr' : 'rtl',
      }}>
        {/* Visual panel */}
        <motion.div
          ref={imgRef}
          style={{ scale: imgScale, opacity: imgOpacity, direction: 'ltr' }}
          className="relative overflow-hidden"
        >
          <div style={{ background: product.bg, position: 'absolute', inset: 0 }} />

          {/* Large ghost number */}
          <div style={{
            position: 'absolute',
            bottom: '-16px',
            right: isEven ? '-12px' : 'auto',
            left: isEven ? 'auto' : '-12px',
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(9rem, 20vw, 18rem)',
            fontWeight: 300,
            color: `${product.accent}07`,
            lineHeight: 1,
            pointerEvents: 'none',
            userSelect: 'none',
          }}>
            {String(index + 1).padStart(2, '0')}
          </div>

          {/* Main emoji */}
          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <motion.div
              className="float-slow"
              style={{ fontSize: 'clamp(6rem, 15vw, 13rem)', filter: 'drop-shadow(0 28px 56px rgba(0,0,0,0.14))' }}
              whileHover={{ scale: 1.06 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            >
              {product.emoji}
            </motion.div>
          </div>

          {/* Orbiting items */}
          {product.floatingItems.map((item, i) => (
            <motion.div
              key={i}
              className="float"
              style={{
                position: 'absolute',
                fontSize: i === 3 ? '1rem' : 'clamp(1.4rem, 3vw, 2.4rem)',
                color: i === 3 ? product.accent : 'inherit',
                animationDelay: `${i * 0.65}s`,
                top: `${[14, 72, 22, 58][i]}%`,
                left: `${[9, 14, 76, 82][i]}%`,
                opacity: 0.72,
                filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.1))',
              }}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 0.72, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.5 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              {item}
            </motion.div>
          ))}

          {/* Tag pill */}
          <div style={{
            position: 'absolute',
            top: '28px',
            left: '28px',
            background: `${product.accent}16`,
            border: `1px solid ${product.accent}32`,
            borderRadius: '999px',
            padding: '6px 16px',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.64rem',
            fontWeight: 500,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: product.accent,
          }}>
            {product.tag}
          </div>
        </motion.div>

        {/* Text panel */}
        <div
          ref={textRef}
          style={{
            direction: 'ltr',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: 'clamp(40px, 7vw, 100px)',
            background: 'var(--cream)',
            position: 'relative',
          }}
        >
          {/* Accent bar */}
          <motion.div
            className="product-text-el"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{
              width: '36px',
              height: '2px',
              background: product.accent,
              transformOrigin: 'left',
              marginBottom: '28px',
              opacity: 0,
            }}
          />

          <h3
            className="product-text-el"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 4vw, 3.4rem)',
              fontWeight: 300,
              color: 'var(--text)',
              lineHeight: 1.08,
              marginBottom: '10px',
              opacity: 0,
            }}
          >
            {product.title}
          </h3>

          <p
            className="product-text-el"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(0.95rem, 1.8vw, 1.25rem)',
              fontStyle: 'italic',
              color: product.accent,
              marginBottom: '28px',
              opacity: 0,
            }}
          >
            {product.subtitle}
          </p>

          <p
            className="product-text-el"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.88rem',
              fontWeight: 300,
              color: 'var(--text-muted)',
              lineHeight: 1.9,
              marginBottom: '32px',
              maxWidth: '400px',
              opacity: 0,
            }}
          >
            {product.story}
          </p>

          {/* Ingredients */}
          <div className="product-text-el" style={{ marginBottom: '28px', opacity: 0 }}>
            <span style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.63rem',
              fontWeight: 600,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              display: 'block',
              marginBottom: '12px',
            }}>
              Key Ingredients
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {product.ingredients.map((ing, i) => (
                <span key={i} style={{
                  padding: '4px 13px',
                  border: `1px solid ${product.accent}28`,
                  borderRadius: '999px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.72rem',
                  color: product.accent,
                  background: `${product.accent}09`,
                }}>
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {/* Serving suggestion */}
          <div
            className="product-text-el"
            style={{
              padding: '18px 20px',
              background: `${product.accent}07`,
              borderLeft: `2px solid ${product.accent}38`,
              marginBottom: '36px',
              opacity: 0,
            }}
          >
            <span style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.62rem',
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: product.accent,
              display: 'block',
              marginBottom: '8px',
            }}>
              Serving Suggestion
            </span>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.82rem',
              fontStyle: 'italic',
              color: 'var(--text-muted)',
              lineHeight: 1.7,
            }}>
              {product.serving}
            </p>
          </div>

          <motion.button
            className="product-text-el cta-btn"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            style={{ alignSelf: 'flex-start', background: product.accent, opacity: 0 }}
          >
            <span>Explore {product.title}</span>
            <span>→</span>
          </motion.button>
        </div>
      </div>

      {/* Inter-product divider */}
      {index < products.length - 1 && (
        <div style={{
          height: '1px',
          background: 'linear-gradient(to right, transparent, rgba(198,168,107,0.18), transparent)',
        }} />
      )}
    </div>
  )
}

export default function Chapter5Flavours() {
  const headerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = headerRef.current?.querySelectorAll('.flavour-header-el')
      if (els?.length) {
        gsap.fromTo(els,
          { opacity: 0, y: 32 },
          {
            opacity: 1, y: 0,
            duration: 1,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        )
      }
    }, headerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="chapter-5" className="chapter" style={{ background: 'var(--cream)', position: 'relative' }}>
      {/* Header */}
      <div
        ref={headerRef}
        style={{
          padding: 'clamp(80px, 12vw, 128px) clamp(24px, 6vw, 80px) clamp(60px, 8vw, 80px)',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        <span
          className="flavour-header-el section-label"
          style={{ display: 'block', marginBottom: '20px', opacity: 0 }}
        >
          Chapter V — The Flavours
        </span>

        <h2
          className="flavour-header-el"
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
          Our<br />
          <span style={{ fontStyle: 'italic', color: 'var(--green-primary)' }}>Collection</span>
        </h2>

        <p
          className="flavour-header-el"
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
          Each product is a story of patience, tradition, and genuine care —
          made to bring something real back to your table.
        </p>
      </div>

      {products.map((product, i) => (
        <ProductSection key={product.id} product={product} index={i} />
      ))}
    </section>
  )
}
