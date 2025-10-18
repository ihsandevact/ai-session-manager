// Simple simulated Sentry integration

export const Sentry = {
  captureException: (error: unknown) => {
    console.error("[Simulated Sentry] Captured error:", error);
  },
  captureMessage: (message: string) => {
    console.log("[Simulated Sentry] Message:", message);
  },
};
