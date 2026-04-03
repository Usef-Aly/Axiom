import React from 'react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  public state: State;
  public props: Props;

  constructor(props: Props) {
    super(props);
    this.props = props;
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-oled-black flex items-center justify-center p-6 text-center">
          <div className="max-w-md p-8 border border-axiom-red/30 rounded-3xl bg-axiom-red/5 backdrop-blur-xl flex flex-col gap-4">
            <h1 className="text-2xl font-bold text-axiom-red uppercase tracking-tighter italic">System Failure</h1>
            <p className="text-sm text-white/60 font-medium leading-relaxed">
              An unexpected error occurred in the Axiom core. Please refresh the dashboard or contact system administration.
            </p>
            <pre className="text-[10px] text-axiom-red/40 bg-black/40 p-4 rounded-lg overflow-auto max-h-32 text-left">
              {this.state.error?.message}
            </pre>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-6 py-2 bg-axiom-red text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-axiom-red/80 transition-colors"
            >
              Restart System
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
