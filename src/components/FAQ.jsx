import { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const faqs = [
  {
    category: 'About Our Products',
    items: [
      {
        q: 'Are Garden Flavours products made with artificial preservatives?',
        a: 'Absolutely not. Every product we make is crafted with traditional preservation methods — salt, oil, vinegar, and natural spices — the same way it has been done for generations. No artificial preservatives, no chemical additives, no shortcuts.',
      },
      {
        q: 'What is the shelf life of your pickles and chutneys?',
        a: 'Our pickles, when stored properly in a cool, dry place away from direct sunlight, last between 9 to 12 months unopened. Once opened, refrigerate and consume within 4 to 6 weeks for the best flavour. Chutneys are best consumed within 3 to 4 weeks of opening.',
      },
      {
        q: 'Are your products suitable for vegetarians and vegans?',
        a: 'Yes. All Garden Flavours products are 100% vegetarian. Most are also vegan, with no dairy ingredients. Each product label clearly lists all ingredients so you can be certain about what you are eating.',
      },
      {
        q: 'Where do your ingredients come from?',
        a: 'We source our ingredients locally and seasonally from trusted growers in Punjab and surrounding regions. Raw mangoes, chillies, garlic, mustard — everything is selected at peak freshness. We believe the quality of an ingredient is the first chapter of every great flavour.',
      },
    ],
  },
  {
    category: 'Ordering & Delivery',
    items: [
      {
        q: 'How can I place an order?',
        a: "You can reach us directly through the contact form on this page or by writing to poonam@gardenflavours.com. We're a small, family-run operation and we love hearing directly from our customers. Tell us what you need and we'll take care of the rest.",
      },
      {
        q: 'Do you offer bulk or wholesale orders?',
        a: 'Yes. We work with restaurants, gift curators, corporate gifting teams, and retail stores. Bulk orders are handled on a batch basis to ensure quality. Please get in touch with your requirements and we will put together a custom quote for you.',
      },
      {
        q: 'Can I order a custom gift pack?',
        a: 'Gift packs are one of our most loved offerings. We can curate a selection of products into beautiful, handcrafted packaging — perfect for Diwali, weddings, housewarmings, or simply as a thoughtful gesture. Reach out and we will design something special.',
      },
      {
        q: 'Do you ship across India?',
        a: 'Yes, we ship pan-India. Delivery times typically range from 3 to 7 business days depending on your location. Products are packed with care to ensure they arrive safely and in perfect condition.',
      },
    ],
  },
  {
    category: 'The Craft',
    items: [
      {
        q: 'How are your pickles different from commercial brands?',
        a: 'Commercial pickles are optimised for shelf life and mass production. Ours are optimised for flavour. We use traditional stone-ground masalas, hand-selected produce, and slow-crafted processes that simply cannot be replicated at industrial scale. The taste speaks for itself.',
      },
      {
        q: 'How long does it take to make a batch of pickles?',
        a: 'It depends on the variety. A good raw mango pickle, for example, needs at least 3 to 4 weeks of slow maturing for the oil to fully absorb the spices and the flavours to deepen properly. We never rush the process.',
      },
      {
        q: 'What are "Seasonal Specialties" and when are they available?',
        a: 'Seasonal Specialties are limited-batch products we make when a particular ingredient is at its absolute best — like raw mango in summer, or amla in winter. They follow the natural calendar, which means once a batch is gone, you wait until next season. Sign up through our contact form to be notified first.',
      },
    ],
  },
]

function AccordionItem({ item, isOpen, onToggle, accent }) {
  const bodyRef = useRef(null)

  return (
    <div
      style={{
        borderBottom: '1px solid rgba(198,168,107,0.18)',
        overflow: 'hidden',
      }}
    >
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        style={{
          width: '100%',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 'clamp(18px, 2.5vw, 26px) 0',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '20px',
          textAlign: 'left',
        }}
      >
        <span style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(1rem, 1.8vw, 1.2rem)',
          fontWeight: 400,
          color: isOpen ? accent : 'var(--text)',
          lineHeight: 1.4,
          transition: 'color 0.3s ease',
          flex: 1,
        }}>
          {item.q}
        </span>

        {/* +/− icon */}
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            border: `1px solid ${isOpen ? accent : 'rgba(198,168,107,0.35)'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            marginTop: '2px',
            background: isOpen ? `${accent}10` : 'transparent',
            transition: 'border-color 0.3s ease, background 0.3s ease',
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <line x1="6" y1="0" x2="6" y2="12" stroke={isOpen ? accent : '#C6A86B'} strokeWidth="1.2" />
            <line x1="0" y1="6" x2="12" y2="6" stroke={isOpen ? accent : '#C6A86B'} strokeWidth="1.2" />
          </svg>
        </motion.div>
      </button>

      {/* Animated body */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div
              ref={bodyRef}
              style={{
                paddingBottom: 'clamp(18px, 2.5vw, 26px)',
                paddingRight: '48px',
              }}
            >
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(0.85rem, 1.5vw, 0.95rem)',
                fontWeight: 300,
                color: 'var(--text-muted)',
                lineHeight: 1.9,
                maxWidth: '660px',
              }}>
                {item.a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function CategoryBlock({ cat, catIndex }) {
  const [openIndex, setOpenIndex] = useState(null)
  const blockRef = useRef(null)
  const titleRef = useRef(null)

  const accents = ['#0F6B43', '#C6A86B', '#1C8C6C']
  const accent = accents[catIndex % accents.length]

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(blockRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: blockRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={blockRef}
      style={{ opacity: 0 }}
    >
      {/* Category label */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        marginBottom: 'clamp(20px, 3vw, 32px)',
      }}>
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          background: `${accent}14`,
          border: `1px solid ${accent}28`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.8rem',
          color: accent,
          fontFamily: 'var(--font-sans)',
          fontWeight: 600,
          flexShrink: 0,
        }}>
          {String(catIndex + 1).padStart(2, '0')}
        </div>
        <span style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.68rem',
          fontWeight: 600,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: accent,
        }}>
          {cat.category}
        </span>
        <div style={{
          flex: 1,
          height: '1px',
          background: `linear-gradient(to right, ${accent}30, transparent)`,
        }} />
      </div>

      {/* Accordion items */}
      <div>
        {cat.items.map((item, i) => (
          <AccordionItem
            key={i}
            item={item}
            isOpen={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            accent={accent}
          />
        ))}
      </div>
    </div>
  )
}

export default function FAQ() {
  const sectionRef = useRef(null)
  const headerRef  = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = headerRef.current?.querySelectorAll('.faq-header-el')
      if (els?.length) {
        gsap.fromTo(els,
          { opacity: 0, y: 32 },
          {
            opacity: 1, y: 0,
            duration: 1.1,
            stagger: 0.13,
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
      id="faq"
      className="chapter"
      style={{
        background: 'var(--cream)',
        padding: 'clamp(80px, 12vw, 140px) 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background texture dots */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `radial-gradient(rgba(15,107,67,0.03) 1px, transparent 1px)`,
        backgroundSize: '36px 36px',
        pointerEvents: 'none',
      }} />

      {/* Large watermark */}
      <div style={{
        position: 'absolute',
        top: '50%',
        right: '-5%',
        transform: 'translateY(-50%)',
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(8rem, 18vw, 16rem)',
        fontWeight: 300,
        color: 'rgba(15,107,67,0.025)',
        whiteSpace: 'nowrap',
        userSelect: 'none',
        pointerEvents: 'none',
        lineHeight: 1,
      }}>
        Curious?
      </div>

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 clamp(24px, 6vw, 80px)',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Header */}
        <div
          ref={headerRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
            gap: 'clamp(40px, 6vw, 80px)',
            alignItems: 'end',
            marginBottom: 'clamp(60px, 10vw, 100px)',
          }}
        >
          <div>
            <span
              className="faq-header-el section-label"
              style={{ display: 'block', marginBottom: '20px', opacity: 0 }}
            >
              FAQ — Curious Minds
            </span>
            <h2
              className="faq-header-el"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.8rem, 6vw, 5rem)',
                fontWeight: 300,
                color: 'var(--text)',
                lineHeight: 1.04,
                opacity: 0,
              }}
            >
              Questions we<br />
              <span style={{ fontStyle: 'italic', color: 'var(--green-primary)' }}>hear often.</span>
            </h2>
          </div>

          <div>
            <p
              className="faq-header-el"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.93rem',
                fontWeight: 300,
                color: 'var(--text-muted)',
                lineHeight: 1.9,
                maxWidth: '420px',
                marginBottom: '28px',
                opacity: 0,
              }}
            >
              We believe transparency is part of the recipe. Here are the questions people
              ask most — answered with the same care we put into our jars.
            </p>
            <motion.a
              className="faq-header-el"
              href="#chapter-8"
              onClick={e => { e.preventDefault(); document.getElementById('chapter-8')?.scrollIntoView({ behavior: 'smooth' }) }}
              whileHover={{ y: -1 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--green-primary)',
                textDecoration: 'none',
                borderBottom: '1px solid rgba(15,107,67,0.3)',
                paddingBottom: '4px',
                opacity: 0,
              }}
            >
              Still have questions? Write to us
              <span>→</span>
            </motion.a>
          </div>
        </div>

        {/* Two-column FAQ layout on desktop */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
          gap: 'clamp(40px, 6vw, 80px)',
          alignItems: 'start',
        }}>
          {/* Left column: categories 0 and 2 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(48px, 7vw, 72px)' }}>
            <CategoryBlock cat={faqs[0]} catIndex={0} />
            <CategoryBlock cat={faqs[2]} catIndex={2} />
          </div>

          {/* Right column: category 1 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(48px, 7vw, 72px)' }}>
            <CategoryBlock cat={faqs[1]} catIndex={1} />

            {/* Still curious card */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                padding: 'clamp(32px, 4vw, 48px)',
                background: 'linear-gradient(135deg, rgba(15,107,67,0.06), rgba(198,168,107,0.06))',
                border: '1px solid rgba(198,168,107,0.2)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Corner decoration */}
              <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '80px',
                height: '80px',
                borderLeft: '1px solid rgba(198,168,107,0.15)',
                borderBottom: '1px solid rgba(198,168,107,0.15)',
                pointerEvents: 'none',
              }} />
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '60px',
                height: '60px',
                borderRight: '1px solid rgba(198,168,107,0.1)',
                borderTop: '1px solid rgba(198,168,107,0.1)',
                pointerEvents: 'none',
              }} />

              <span style={{ fontSize: '2.2rem', display: 'block', marginBottom: '20px' }}>🫙</span>
              <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.3rem, 2.5vw, 1.7rem)',
                fontWeight: 300,
                color: 'var(--text)',
                lineHeight: 1.3,
                marginBottom: '14px',
                fontStyle: 'italic',
              }}>
                Didn't find your answer?
              </h3>
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.86rem',
                fontWeight: 300,
                color: 'var(--text-muted)',
                lineHeight: 1.8,
                marginBottom: '28px',
              }}>
                We're a small team and we read every message personally.
                Write to us — we respond within 24 hours.
              </p>
              <motion.a
                href="mailto:poonam@gardenflavours.com"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="cta-btn"
                style={{ display: 'inline-flex', textDecoration: 'none' }}
              >
                <span>Write To Us</span>
                <span>→</span>
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
