import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const chapters = [
  { id: 'chapter-1',  label: 'The Memory' },
  { id: 'chapter-2',  label: 'The Lost Taste' },
  { id: 'chapter-3',  label: 'The Garden' },
  { id: 'chapter-4',  label: 'The Craft' },
  { id: 'chapter-5',  label: 'The Flavours' },
  { id: 'jar-3d',     label: 'The Jar' },
  { id: 'chapter-6',  label: 'The Experience' },
  { id: 'chapter-7',  label: 'The Family Table' },
  { id: 'chapter-8',  label: 'Join The Story' },
]

export default function ChapterNav() {
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(null)
  const [visible, setVisible] = useState(false)
  const observerRef = useRef(null)
  const timeoutRef = useRef(null)

  useEffect(() => {
    // Show nav after initial hero animation
    const t = setTimeout(() => setVisible(true), 3000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const sections = chapters.map(c => document.getElementById(c.id)).filter(Boolean)
    if (!sections.length) return

    const options = {
      root: null,
      threshold: 0,
      rootMargin: '-45% 0px -45% 0px',
    }

    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const idx = sections.indexOf(entry.target)
          if (idx !== -1) setActive(idx)
        }
      })
    }, options)

    sections.forEach(s => observerRef.current.observe(s))
    return () => observerRef.current?.disconnect()
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  // Dark chapters (dark bg = light dots)
  const darkChapters = [0, 5]
  const isDark = darkChapters.includes(active)

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Chapter navigation"
          style={{
            position: 'fixed',
            right: '28px',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          {chapters.map((chapter, i) => {
            const isActive = active === i
            const isHov = hovered === i

            return (
              <div
                key={chapter.id}
                style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}
              >
                {/* Tooltip label */}
                <AnimatePresence>
                  {isHov && (
                    <motion.div
                      initial={{ opacity: 0, x: 8, scale: 0.9 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 8, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        position: 'absolute',
                        right: '20px',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.68rem',
                        fontWeight: 400,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: isDark ? 'rgba(248,245,238,0.75)' : 'var(--text-muted)',
                        whiteSpace: 'nowrap',
                        background: isDark ? 'rgba(10,26,16,0.85)' : 'rgba(248,245,238,0.9)',
                        border: `1px solid ${isDark ? 'rgba(198,168,107,0.2)' : 'rgba(198,168,107,0.25)'}`,
                        padding: '4px 12px',
                        borderRadius: '4px',
                        backdropFilter: 'blur(8px)',
                        pointerEvents: 'none',
                      }}
                    >
                      {chapter.label}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Dot */}
                <button
                  onClick={() => scrollTo(chapter.id)}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  aria-label={`Go to ${chapter.label}`}
                  style={{
                    width: isActive ? '10px' : '6px',
                    height: isActive ? '10px' : '6px',
                    borderRadius: '50%',
                    border: `1.5px solid ${
                      isDark
                        ? isActive ? 'rgba(198,168,107,0.9)' : 'rgba(248,245,238,0.35)'
                        : isActive ? 'var(--green-primary)' : 'rgba(36,51,43,0.3)'
                    }`,
                    background: isActive
                      ? isDark ? 'rgba(198,168,107,0.85)' : 'var(--green-primary)'
                      : 'transparent',
                    cursor: 'pointer',
                    padding: 0,
                    outline: 'none',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: isActive
                      ? `0 0 0 3px ${isDark ? 'rgba(198,168,107,0.15)' : 'rgba(15,107,67,0.15)'}`
                      : 'none',
                    display: 'block',
                    flexShrink: 0,
                  }}
                />
              </div>
            )
          })}
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
