import type { ReactNode } from 'react'
import { Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Layout } from '@/components/layout/Layout'
import Home from '@/pages/Home'
import About from '@/pages/About'
import OEMPartners from '@/pages/OEMPartners'
import Air from '@/pages/Air'
import Rail from '@/pages/Rail'
import Port from '@/pages/Port'
import Careers from '@/pages/Careers'
import Contact from '@/pages/Contact'
import Blog from '@/pages/Blog'
import SpareParts from '@/pages/SpareParts'
import Rental from '@/pages/Rental'
import NotFound from '@/pages/NotFound'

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
