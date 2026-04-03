/**
 * Axiom Performance Tracking Script v1.0
 * Embed this on your site to collect performance and error data.
 */
(function() {
  const apiKey = document.currentScript?.getAttribute("data-api-key");

  if (!apiKey) {
    console.warn("[Axiom] API Key missing. Tracking disabled.");
    return;
  }

  const send = (type, data) => {
    // API calls removed. Logging to console for simulation purposes.
    console.log(`[Axiom Simulation] Captured ${type}:`, data);
  };

  // 1. Capture Performance Metrics (Web Vitals)
  // We'll use a simplified version for this script
  let lcp = 0;
  new PerformanceObserver((entryList) => {
    const entries = entryList.getEntries();
    const lastEntry = entries[entries.length - 1];
    lcp = lastEntry.startTime;
  }).observe({ type: "largest-contentful-paint", buffered: true });

  window.addEventListener("load", () => {
    setTimeout(() => {
      const perf = window.performance;
      if (perf && perf.getEntriesByType) {
        const navigation = perf.getEntriesByType("navigation")[0];
        if (navigation) {
          send("performance", {
            loadTime: navigation.loadEventEnd - navigation.startTime,
            domReady: navigation.domContentLoadedEventEnd - navigation.startTime,
            ttfb: navigation.responseStart - navigation.startTime,
            fcp: perf.getEntriesByName("first-contentful-paint")[0]?.startTime || 0,
            lcp: lcp || 0
          });
        }
      }
    }, 2000); // Delay to ensure LCP is captured
  });

  // 2. Error Tracking
  window.addEventListener("error", (event) => {
    send("error", {
      message: event.message,
      filename: event.filename,
      lineno: event.lineno,
      colno: event.colno,
      stack: event.error?.stack
    });
  });

  window.addEventListener("unhandledrejection", (event) => {
    send("error", {
      message: "Unhandled Promise Rejection",
      reason: event.reason?.message || String(event.reason),
      stack: event.reason?.stack
    });
  });

  console.log("[Axiom] Tracking initialized for project:", apiKey);
})();
