import { Component, type ReactNode } from 'react'

export class ErrorBoundary extends Component<
  { children: ReactNode },
  { error: Error | null }
> {
  state = { error: null as Error | null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  componentDidCatch(error: Error) {
    // eslint-disable-next-line no-console
    console.error('[FQ ErrorBoundary]', error.message, error.stack)
  }

  render() {
    if (this.state.error) {
      const isDev = import.meta.env.DEV
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-ink-950 px-6 text-center">
          <p className="font-display text-6xl font-bold text-gradient-accent">Oops.</p>
          <h1 className="font-display text-2xl font-semibold text-white">
            Something went off the rails.
          </h1>
          <p className="max-w-md text-ink-200/70">
            An unexpected error occurred. Please refresh the page — if it persists, contact our
            team and we&apos;ll get you moving again.
          </p>
          <div className="flex gap-4">
            <button onClick={() => window.location.reload()} className="btn-primary">
              Reload
            </button>
            <a href="/" className="btn-ghost">
              Back home
            </a>
          </div>
          {isDev && (
            <pre
              data-testid="fq-error"
              className="mt-6 max-w-2xl overflow-auto rounded-2xl border border-ember-500/40 bg-ink-900 p-6 text-left text-xs text-ember-400"
            >
              {this.state.error.message}
              {'\n\n'}
              {this.state.error.stack}
            </pre>
          )}
        </div>
      )
    }
    return this.props.children
  }
}
