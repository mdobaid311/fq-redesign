import { Suspense, lazy, type ReactNode } from 'react'
import { Routes, Route } from 'react-router-dom'
import { motion } from 'motion/react'
import { Layout } from '@/components/layout/Layout'
import Home from '@/pages/Home'

// Route-level code splitting: phones only parse the JS for the page they're
// on. Home stays eager — it's the landing route and the preloader covers it.
const About = lazy(() => import('@/pages/About'))
const OEMPartners = lazy(() => import('@/pages/OEMPartners'))
const Air = lazy(() => import('@/pages/Air'))
const Rail = lazy(() => import('@/pages/Rail'))
const Port = lazy(() => import('@/pages/Port'))
const Careers = lazy(() => import('@/pages/Careers'))
const Contact = lazy(() => import('@/pages/Contact'))
const Blog = lazy(() => import('@/pages/Blog'))
const SpareParts = lazy(() => import('@/pages/SpareParts'))
const Rental = lazy(() => import('@/pages/Rental'))
const NotFound = lazy(() => import('@/pages/NotFound'))

function Page({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<Page><About /></Page>} />
        <Route path="oem-partners" element={<Page><OEMPartners /></Page>} />
        <Route path="air" element={<Page><Air /></Page>} />
        <Route path="rail" element={<Page><Rail /></Page>} />
        <Route path="port" element={<Page><Port /></Page>} />
        <Route path="careers" element={<Page><Careers /></Page>} />
        <Route path="contact" element={<Page><Contact /></Page>} />
        <Route path="blog" element={<Page><Blog /></Page>} />
        <Route path="spare-parts" element={<Page><SpareParts /></Page>} />
        <Route path="rental-and-used" element={<Page><Rental /></Page>} />
        <Route path="*" element={<Page><NotFound /></Page>} />
      </Route>
    </Routes>
  )
}
