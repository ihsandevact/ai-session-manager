"use client";

import React from "react";
import { Sentry } from "@/lib/sentry";

export function ErrorBoundaryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ErrorBoundary
      fallback={
        <div className="w-full h-screen justify-center items-center flex">
          <div className="p-4 text-sm text-red-600 border border-red-300 rounded-md bg-red-50">
            <p className="font-bold text-2xl">Oops, something went wrong.</p>
            <p className="text-lg text-red-500">
              Please try refreshing the page.
            </p>
          </div>
        </div>
      }
      onError={(error) => {
        Sentry.captureException(error);
      }}
    >
      {children}
    </ErrorBoundary>
  );
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
  onError?: (error: unknown) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    this.props.onError?.(error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
