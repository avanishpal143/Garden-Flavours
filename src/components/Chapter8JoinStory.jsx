import { useState, useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const interests = [
  'Traditional Pickles',
  'Signature Chutneys',
  'Homemade Condiments',
  'Seasonal Specialties',
  'Gift Packs',
  'Bulk Orders',
]

export default function Chapter8JoinStory() {
  const sectionRef = useRef(null)
  const leftRef = useRef(null)
  const formRef = useRef(null)

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end end'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '0%'])

  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', interest: '' })
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState(null)

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left content reveal
      const leftEls = leftRef.current?.querySelectorAll('.join-left-el')
      if (leftEls?.length) {
        gsap.fromTo(leftEls,
          { opacity: 0, y: 32 },
          {
            opacity: 1, y: 0,
            duration: 1,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: leftRef.current, start: 'top 82%', once: true },
          }
        )
      }

      // Form reveal
      gsap.fromTo(formRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: formRef.current, start: 'top 85%', once: true },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const labelStyle = (field) => ({
    fontFamily: 'var(--font-sans)',
    fontSize: '0.63rem',
    fontWeight: 600,
    letterSpacing: '0.22em',
    textTransform: 'uppercase',
    color: focused === field ? 'var(--gold)' : 'rgba(36,51,43,0.42)',
    display: 'block',
    marginBottom: '8px',
    transition: 'color 0.3s',
  })

  return (
    <section
      ref={sectionRef}
      id="chapter-8"
      className="chapter noise"
      style={{
        minHeight: '100vh',
        background: 'var(--cream)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Parallax bg layer */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none">
        <div style={{
          position: 'absolute',
          inset: '-10%',
          background: `
            radial-gradient(ellipse 80% 60% at 28% 38%, rgba(15,107,67,0.05) 0%, transparent 58%),
            radial-gradient(ellipse 60% 80% at 82% 72%, rgba(198,168,107,0.07) 0%, transparent 58%),
            radial-gradient(ellipse 40% 40% at 58% 18%, rgba(239,230,213,0.45) 0%, transparent 65%)
          `,
        }} />

        {/* Organic blob shapes */}
        {[
          { size: 260, top: '-6%', left: '-6%', opacity: 0.06 },
          { size: 200, bottom: '8%', right: '-4%', opacity: 0.05 },
          { size: 140, top: '38%', left: '2%', opacity: 0.04 },
        ].map((shape, i) => (
          <div key={i} style={{
            position: 'absolute',
            top: shape.top,
            bottom: shape.bottom,
            left: shape.left,
            right: shape.right,
            width: shape.size,
            height: shape.size,
            borderRadius: '58% 42% 68% 32% / 42% 60% 32% 68%',
            background: `radial-gradient(circle, rgba(15,107,67,${shape.opacity * 2.5}) 0%, transparent 70%)`,
          }} />
        ))}

        {/* Floating botanicals */}
        {['🌿', '✦', '🌱', '✦', '🍃'].map((item, i) => (
          <div key={i} className="float" style={{
            position: 'absolute',
            fontSize: i % 2 === 0 ? '2rem' : '0.75rem',
            color: i % 2 === 0 ? 'rgba(15,107,67,0.14)' : 'rgba(198,168,107,0.28)',
            top: `${[8, 22, 58, 74, 44][i]}%`,
            left: `${[2, 93, 4, 91, 96][i]}%`,
            animationDelay: `${i * 1}s`,
          }}>
            {item}
          </div>
        ))}
      </motion.div>

      {/* Main grid */}
      <div style={{
        position: 'relative',
        zIndex: 5,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
        gap: 'clamp(48px, 8vw, 100px)',
        padding: 'clamp(80px, 12vw, 144px) clamp(24px, 8vw, 104px)',
        alignItems: 'start',
      }}>
        {/* Left — text */}
        <div ref={leftRef}>
          <span
            className="join-left-el section-label"
            style={{ display: 'block', marginBottom: '24px', opacity: 0 }}
          >
            Chapter VIII — Join The Story
          </span>

          <h2
            className="join-left-el"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.8rem, 6vw, 5.2rem)',
              fontWeight: 300,
              color: 'var(--text)',
              lineHeight: 1.04,
              marginBottom: '28px',
              opacity: 0,
            }}
          >
            Bring Authentic<br />Flavours Back<br />
            <span style={{ fontStyle: 'italic', color: 'var(--green-primary)' }}>To Your Table.</span>
          </h2>

          <span
            className="join-left-el gold-line"
            style={{ marginBottom: '28px', display: 'block', opacity: 0 }}
          />

          <p
            className="join-left-el"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.93rem',
              fontWeight: 300,
              color: 'var(--text-muted)',
              lineHeight: 1.9,
              maxWidth: '400px',
              marginBottom: '52px',
              opacity: 0,
            }}
          >
            Whether you're looking to stock your pantry, find the perfect gift,
            or place a bulk order — we'd love to be part of your story.
            Reach out and let's talk flavour.
          </p>

          {/* Contact info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {[
              {
                icon: '📍',
                label: 'Visit Us',
                value: '5602/5A, Laxmi Nagar Street 6, Jassian Road, Ludhiana, Punjab 141001',
              },
              {
                icon: '✉️',
                label: 'Write To Us',
                value: 'poonam@gardenflavours.com',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="join-left-el"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6 + i * 0.15 }}
                style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}
              >
                <span style={{ fontSize: '1.2rem', marginTop: '2px', flexShrink: 0 }}>{item.icon}</span>
                <div>
                  <div style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.62rem',
                    fontWeight: 600,
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: 'var(--gold)',
                    marginBottom: '5px',
                  }}>
                    {item.label}
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.88rem',
                    fontWeight: 300,
                    color: 'var(--text-muted)',
                    lineHeight: 1.65,
                  }}>
                    {item.value}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div ref={formRef} style={{ opacity: 0 }}>
          {!submitted ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                {/* Name */}
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={labelStyle('name')}>Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused(null)}
                    placeholder="Full name"
                    className="input-field"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label style={labelStyle('email')}>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused(null)}
                    placeholder="your@email.com"
                    className="input-field"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label style={labelStyle('phone')}>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    onFocus={() => setFocused('phone')}
                    onBlur={() => setFocused(null)}
                    placeholder="+91 XXXXX XXXXX"
                    className="input-field"
                  />
                </div>

                {/* Product interest */}
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.63rem',
                    fontWeight: 600,
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: 'rgba(36,51,43,0.42)',
                    display: 'block',
                    marginBottom: '12px',
                  }}>
                    I'm Interested In
                  </label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {interests.map((interest) => (
                      <motion.button
                        key={interest}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, interest }))}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                        style={{
                          padding: '7px 16px',
                          border: `1px solid ${form.interest === interest ? 'var(--green-primary)' : 'rgba(198,168,107,0.3)'}`,
                          borderRadius: '999px',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.72rem',
                          cursor: 'pointer',
                          background: form.interest === interest ? 'var(--green-primary)' : 'transparent',
                          color: form.interest === interest ? 'var(--cream)' : 'var(--text-muted)',
                          transition: 'all 0.28s ease',
                        }}
                      >
                        {interest}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={labelStyle('message')}>Your Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    placeholder="Tell us what you're looking for..."
                    className="input-field"
                    style={{ height: '108px', resize: 'none' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <motion.button
                  type="submit"
                  className="cta-btn"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  style={{ alignSelf: 'flex-start' }}
                >
                  <span>Send My Message</span>
                  <span>→</span>
                </motion.button>

                <p style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.7rem',
                  fontWeight: 300,
                  color: 'rgba(36,51,43,0.32)',
                  fontStyle: 'italic',
                }}>
                  Authentic flavours begin with authentic conversations.
                </p>
              </div>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{
                padding: 'clamp(40px, 6vw, 68px)',
                border: '1px solid rgba(15,107,67,0.2)',
                background: 'rgba(15,107,67,0.03)',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '3.5rem', marginBottom: '24px' }}>🫙</div>
              <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.6rem, 3vw, 2.3rem)',
                fontWeight: 300,
                color: 'var(--text)',
                marginBottom: '16px',
                fontStyle: 'italic',
              }}>
                Your story has been received.
              </h3>
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.88rem',
                fontWeight: 300,
                color: 'var(--text-muted)',
                lineHeight: 1.85,
              }}>
                We'll be in touch soon, {form.name}. Thank you for reaching out.
                Great flavours — and great conversations — are worth waiting for.
              </p>
              <span className="gold-line" style={{ margin: '28px auto 0', display: 'block' }} />
            </motion.div>
          )}
        </div>
      </div>

    </section>
  )
}
