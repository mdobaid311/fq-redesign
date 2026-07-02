import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X, Phone, ArrowUpRight } from 'lucide-react'
import { nav, secondaryNav, site, type NavItem } from '@/data/site'
import { Logo } from '@/components/ui/Logo'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close mobile menu on route change
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  // lock scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-power',
          scrolled
            ? 'border-b border-white/10 bg-ink-950/80 py-3 backdrop-blur-xl'
            : 'border-b border-transparent py-5',
        )}
        onMouseLeave={() => setHovered(null)}
      >
        <nav className="container-fq flex items-center justify-between gap-6">
          <Link to="/" aria-label="Freightquip home" className="shrink-0">
            <Logo />
          </Link>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-1 xl:flex">
            {nav.map((item) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => setHovered(item.label)}
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
                      isActive
                        ? 'text-sky-300'
                        : 'text-ink-100/85 hover:text-white',
                    )
                  }
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 transition-transform duration-300',
                        hovered === item.label && 'rotate-180',
                      )}
                    />
                  )}
                </NavLink>

                {/* Mega dropdown */}
                {item.children && (
                  <AnimatePresence>
                    {hovered === item.label && (
                      <MegaMenu item={item} />
                    )}
                  </AnimatePresence>
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={site.contact.phoneHref}
              className="hidden items-center gap-2 text-sm font-medium text-ink-100/80 transition-colors hover:text-white lg:flex"
            >
              <Phone className="h-4 w-4 text-sky-400" />
              {site.contact.phone}
            </a>
            <Link to="/contact" className="btn-primary hidden sm:inline-flex">
              Get a Quote
            </Link>
            <button
              type="button"
              aria-label="Open menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-sky-400 hover:text-sky-300 xl:hidden"
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  )
}

function MegaMenu({ item }: { item: NavItem }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="absolute left-1/2 top-full z-50 w-[30rem] -translate-x-1/2 pt-4"
    >
      <div className="card-glass overflow-hidden bg-ink-900/95 p-3 shadow-2xl shadow-black/40">
        <div className="mb-2 flex items-center justify-between px-3 pt-2">
          <span className="eyebrow">{item.label} equipment</span>
          <Link to={item.to} className="text-xs font-semibold text-sky-300 hover:text-sky-200">
            View all →
          </Link>
        </div>
        <ul className="grid gap-1">
          {item.children!.map((child) => (
            <li key={child.label}>
              <Link
                to={child.to}
                className="group flex items-start gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-white/5"
              >
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-sky-400/60 transition-colors group-hover:bg-sky-400" />
                <span>
                  <span className="block text-sm font-semibold text-white">
                    {child.label}
                  </span>
                  {child.blurb && (
                    <span className="block text-xs text-ink-200/70">{child.blurb}</span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] xl:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-ink-950/95 backdrop-blur-xl" onClick={onClose} />
          <motion.div
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col overflow-y-auto bg-ink-900 px-6 pb-10 pt-6 shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                aria-label="Close menu"
                onClick={onClose}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white hover:border-sky-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col divide-y divide-white/10">
              {nav.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.04 }}
                >
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center justify-between py-4 font-display text-2xl font-semibold',
                        isActive ? 'text-sky-300' : 'text-white',
                      )
                    }
                  >
                    {item.label}
                    <ArrowUpRight className="h-5 w-5 text-ink-300" />
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="mt-6 flex flex-wrap gap-2">
              {secondaryNav.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className="rounded-full border border-white/15 px-4 py-2 text-sm text-ink-100/80 hover:border-sky-400 hover:text-white"
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <div className="mt-auto space-y-4 pt-10">
              <Link to="/contact" className="btn-primary w-full">
                Get a Quote
              </Link>
              <a
                href={site.contact.phoneHref}
                className="flex items-center justify-center gap-2 text-sm text-ink-100/80"
              >
                <Phone className="h-4 w-4 text-sky-400" />
                {site.contact.phone}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
