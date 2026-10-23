
type AnalyticsParams = Record<string, string | number | boolean>;

export function trackEvent(
  eventName: string,
  params: AnalyticsParams = {},
) {
  if (typeof window === "undefined") return;

  const gtag = (
    window as Window & {
      gtag?: (
        command: string,
        eventName: string,
        params?: AnalyticsParams,
      ) => void;
    }
  ).gtag;

  if (typeof gtag === "function") {
    gtag("event", eventName, params);
  }
}
