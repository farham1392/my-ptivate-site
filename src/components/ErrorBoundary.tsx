import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught application error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-parchment text-ink flex items-center justify-center p-8">
          <div className="max-w-lg w-full bg-surface border border-line rounded-lg p-8 flex flex-col gap-4">
            <span className="w-6 h-px bg-gold" aria-hidden="true" />
            <h1 className="text-title-en text-ink">Something went wrong</h1>
            <p className="text-body-en text-ink-soft break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-fit h-12 px-6 rounded-md bg-gold text-ink text-label-en font-medium hover:bg-gold-soft transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
