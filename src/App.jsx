import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Box } from '@chakra-ui/react'
import NavbarIndex from './components/UI/NavbarIndex'
import Hero from './components/Hero/Hero'
import StatsSection from './components/Stats/StatsSection'
import ClubsSection from './components/Clubs/ClubsSection'
import VideosSection from './components/Videos/VideosSection'
import GallerySection from './components/Gallery/GallerySection'
import PressSection from './components/Press/PressSection'
import ContactSection from './components/Contact/ContactSection'
import Footer from './components/UI/Footer'

// El panel se descarga solo al entrar a /admin
const AdminPage = lazy(() => import('./pages/AdminPage'))

function Landing() {
  return (
    <Box bg="brand.dark" overflowX="clip">
      <NavbarIndex />
      <Box as="main">
        <Hero />
        <StatsSection />
        <ClubsSection />
        <VideosSection />
        <GallerySection />
        <PressSection />
        <ContactSection />
      </Box>
      <Footer />
    </Box>
  )
}

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/"      element={<Landing />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </Suspense>
  )
}
