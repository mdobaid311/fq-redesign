import { Link } from 'react-router-dom'
import { Home, ArrowUpRight } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink-950 px-6 text-center">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #ffc400, transparent 70%)' }}
      />
      <div className="relative">
        <p className="font-display text-[8rem] font-bold leading-none text-gradient-accent sm:text-[12rem]">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">
          This route went off the rails.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-ink-200/70">
          The page you&apos;re looking for doesn&apos;t exist — but our equipment is still on
          the move. Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link to="/" className="btn-primary">
            <Home className="h-4 w-4" />
            Back home
          </Link>
          <Link to="/contact" className="btn-ghost">
            Contact us
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
