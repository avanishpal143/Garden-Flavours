import { useEffect } from 'react'
import { HelmetProvider, Helmet } from 'react-helmet-async'
import Lenis from 'lenis'

import Navbar from './components/Navbar'
import Chapter1Memory from './components/Chapter1Memory'
import Chapter2LostTaste from './components/Chapter2LostTaste'
import Chapter3Garden from './components/Chapter3Garden'
import Chapter4Craft from './components/Chapter4Craft'
import Chapter5Flavours from './components/Chapter5Flavours'
import JarScene3D from './components/JarScene3D'
import Chapter6Experience from './components/Chapter6Experience'
import Chapter7FamilyTable from './components/Chapter7FamilyTable'
import FAQ from './components/FAQ'
import Chapter8JoinStory from './components/Chapter8JoinStory'
import Footer from './components/Footer'
import ChapterNav from './components/ChapterNav'

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.5,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])

  return (
    <HelmetProvider>
      <Helmet>
        <title>Garden Flavours | Homemade Pickles, Chutneys &amp; Authentic Indian Flavours</title>
        <meta name="description" content="Discover authentic homemade pickles, chutneys, traditional condiments, and handcrafted flavourful products made with quality ingredients and time-tested recipes. Taste tradition with Garden Flavours." />
        <meta name="author" content="Devlofox" />
        <meta name="robots" content="index, follow" />
        <meta name="geo.region" content="IN-PB" />
        <meta property="og:site_name" content="Garden Flavours" />
        <meta property="og:title" content="Garden Flavours | Homemade Pickles, Chutneys & Authentic Indian Flavours" />
        <meta property="og:description" content="Handcrafted flavours inspired by home, family & heritage. Every jar holds a story of tradition." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://gardenflavours.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "Garden Flavours",
          "url": "https://gardenflavours.com",
          "creator": { "@type": "Organization", "name": "Devlofox", "url": "https://devlofox.com" },
          "description": "Authentic homemade pickles, chutneys and condiments from Punjab. Handcrafted with traditional recipes."
        })}</script>
      </Helmet>

      {/* Fixed UI */}
      <Navbar />
      <ChapterNav />

      {/* Storytelling journey */}
      <main style={{ background: 'var(--cream)', overflowX: 'hidden' }}>
        <Chapter1Memory />
        <Chapter2LostTaste />
        <Chapter3Garden />
        <Chapter4Craft />
        <Chapter5Flavours />
        <JarScene3D />
        <Chapter6Experience />
        <Chapter7FamilyTable />
        <FAQ />
        <Chapter8JoinStory />
      </main>

      <Footer />
    </HelmetProvider>
  )
}
