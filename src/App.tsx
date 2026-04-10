import { Routes, Route } from 'react-router-dom'
import { Cursor } from '@/components/layout/Cursor'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppCTA } from '@/components/ui/WhatsAppCTA'
import { Hero } from '@/components/sections/Hero'
import { TechStack } from '@/components/sections/TechStack'
import { Gallery } from '@/components/sections/Gallery'
import { Contact } from '@/components/sections/Contact'
import { Privacy } from '@/pages/Privacy'
import { Terms } from '@/pages/Terms'
import { Refund } from '@/pages/Refund'

function MainPage() {
  return (
    <main>
      <Hero />
      <TechStack />
      <Gallery />
      <Contact />
    </main>
  )
}

function App() {
  return (
    <>
      <Cursor />
      <Navbar />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/refund" element={<Refund />} />
      </Routes>
      <Footer />
      <WhatsAppCTA />
    </>
  )
}

export default App
