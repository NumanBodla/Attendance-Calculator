declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export type AnalyticsEventName =
  | 'calc_interact'
  | 'target_preset_click'
  | 'bunk_slider_move'
  | 'excel_formula_copy'
  | 'faq_toggle'
  | 'blog_to_calc_cta_click'
  | 'pwa_install_prompt';

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...params });
    }
  } catch {
    // Analytics must never interrupt user flow
  }
}
