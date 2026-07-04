import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Menu, X, Phone, ArrowUpRight, Linkedin } from 'lucide-react'
import { nav, secondaryNav, site, type NavItem } from '@/data/site'
import { Logo } from '@/components/ui/Logo'
import { cn } from '@/lib/utils'

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1]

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
            ? 'border-b border-white/10 bg-ink-950/95 py-3 md:bg-ink-950/85 md:backdrop-blur-xl'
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
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'group flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
                      isActive
                        ? 'text-accent-300'
                        : 'text-ink-100/85 hover:text-accent-300',
                    )
                  }
                >
                  <span className="transition-transform duration-300 ease-power group-hover:translate-x-[2px]">
                    {item.label}
                  </span>
                  {item.children && (
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 opacity-60 transition-transform duration-300',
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
              <Phone className="h-4 w-4 text-accent-400" />
              {site.contact.phone}
            </a>
            <Link to="/contact" className="btn-primary hidden sm:inline-flex">
              Get a Quote
            </Link>
            <button
              type="button"
              aria-label="Open menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-accent-400 hover:text-accent-300 xl:hidden"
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
      transition={{ duration: 0.25, ease: EXPO_OUT }}
      className="absolute left-1/2 top-full z-50 w-[30rem] -translate-x-1/2 pt-4"
    >
      <div className="card-glass overflow-hidden bg-ink-900/95 p-3 shadow-2xl shadow-black/40">
        <div className="mb-2 flex items-center justify-between px-3 pt-2">
          <span className="eyebrow">{item.label} equipment</span>
          <Link to={item.to} className="text-xs font-semibold text-accent-300 hover:text-accent-200">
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
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent-400/60 transition-colors group-hover:bg-accent-400" />
                <span className="transition-transform duration-300 ease-power group-hover:translate-x-[2px]">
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

/* Premium fullscreen overlay — deep industrial navy, oversized condensed type. */
function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col overflow-y-auto overflow-x-hidden bg-ink-950 xl:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EXPO_OUT }}
        >
          {/* Industrial backdrop */}
          <div className="pointer-events-none absolute inset-0">
            <div className="grid-lines absolute inset-0 opacity-50" />
            <div className="noise absolute inset-0 opacity-[0.05]" />
            <div
              className="absolute -right-32 top-1/3 h-96 w-96"
              style={{ background: 'radial-gradient(circle, rgba(255,196,0,0.07), transparent 65%)' }}
            />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />
          </div>

          <div className="container-fq relative flex items-center justify-between py-5">
            <Logo />
            <button
              type="button"
              aria-label="Close menu"
              onClick={onClose}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-accent-400 hover:text-accent-300"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="container-fq relative mt-4 flex flex-1 flex-col justify-center pb-8">
            {nav.map((item, i) => (
              <div key={item.label} className="overflow-hidden border-b border-white/[0.07]">
                <motion.div
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '105%' }}
                  transition={{ duration: 0.7, ease: EXPO_OUT, delay: 0.08 + i * 0.055 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'group flex items-center justify-between py-3.5',
                        isActive ? 'text-accent-300' : 'text-white',
                      )
                    }
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[0.6rem] tracking-[0.2em] text-accent-400/70">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-[2.4rem] font-extrabold uppercase leading-none tracking-wide transition-colors duration-300 group-hover:text-accent-300 sm:text-5xl">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight className="h-6 w-6 text-ink-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-300" />
                  </NavLink>
                </motion.div>
              </div>
            ))}

            <motion.div
              className="mt-8 flex flex-wrap gap-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: EXPO_OUT, delay: 0.5 }}
            >
              {secondaryNav.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className="rounded-full border border-white/15 px-4 py-2 text-sm text-ink-100/80 transition-colors hover:border-accent-400 hover:text-accent-300"
                >
                  {item.label}
                </NavLink>
              ))}
            </motion.div>

            <motion.div
              className="mt-10 flex flex-col gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: EXPO_OUT, delay: 0.58 }}
            >
              <div className="space-y-1.5">
                <span className="block text-[0.6rem] uppercase tracking-[0.3em] text-ink-300/70">
                  Unstoppable Equipment. Unrivalled Performance.
                </span>
                <a
                  href={site.contact.phoneHref}
                  className="flex items-center gap-2 text-lg font-semibold text-white transition-colors hover:text-accent-300"
                >
                  <Phone className="h-4 w-4 text-accent-400" />
                  {site.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={site.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Freightquip on LinkedIn"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-accent-400 hover:text-accent-300"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <Link to="/contact" className="btn-primary">
                  Get a Quote
                </Link>
              </div>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
