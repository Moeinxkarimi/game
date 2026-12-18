import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  React.PropsWithChildren,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Keep diagnostic details in the browser console without exposing them
    // to visitors, where they could contain implementation details.
    console.error('Application render error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          role="alert"
          dir="rtl"
          className="min-h-screen flex flex-col items-center justify-center gap-4 bg-white px-6 text-center text-[#111]"
        >
          <h1 className="text-2xl font-bold">مشکلی در بارگذاری سایت رخ داد</h1>
          <p className="max-w-md text-sm leading-7 text-[#646b7d]">
            یک خطای غیرمنتظره مانع نمایش این صفحه شده است. می‌توانید صفحه را دوباره بارگذاری کنید.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full bg-[#2f63ff] px-6 py-3 text-sm font-semibold text-white"
          >
            بارگذاری مجدد
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}
