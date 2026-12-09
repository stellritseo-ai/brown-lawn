import { track } from "@vercel/analytics";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackPageView(path: string, title?: string) {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", "page_view", {
        page_path: path,
        page_title: title || document.title,
        page_location: window.location.href,
      });
    }
  } catch {
    // Non-blocking analytics
  }
}

export function trackPhoneClick(source: string) {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", "phone_click", {
        event_category: "conversion",
        event_label: source,
        phone_number: "(662) 571-1048",
        page_path: window.location.pathname,
      });
    }
    track("phone_click", { source, path: window.location.pathname });
  } catch {
    // Non-blocking analytics
  }
}

export function trackEmailClick(source: string) {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", "email_click", {
        event_category: "conversion",
        event_label: source,
        page_path: window.location.pathname,
      });
    }
    track("email_click", { source, path: window.location.pathname });
  } catch {
    // Non-blocking analytics
  }
}

export function trackQuoteSubmission(source: string, service?: string) {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", {
        event_category: "conversion",
        event_label: source,
        service: service || "General Inquiry",
        page_path: window.location.pathname,
      });
    }
    track("quote_submit", {
      source,
      service: (service || "General Inquiry").slice(0, 100),
      path: window.location.pathname,
    });
  } catch {
    // Non-blocking analytics
  }
}
