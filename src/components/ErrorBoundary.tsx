import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error caught by ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-bone px-6 text-center text-ink">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-accent">
            HOME BRIDGE
          </p>
          <h1 className="mt-4 font-display text-4xl font-light">
            Something interrupted this view.
          </h1>
          <p className="mt-3 max-w-md text-sm text-stone-600">
            Please refresh the page to return to the portfolio.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-8 bg-ink px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-bone transition-colors hover:bg-ink-700"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
