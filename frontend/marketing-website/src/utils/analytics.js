/**
 * Lightweight analytics event helper.
 * Safe no-op until GA4/GTM is approved and configured via VITE_GA_MEASUREMENT_ID.
 * Distinguishes clicks vs enquiries — never treats WhatsApp click as a sale.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, ...params, ts: Date.now() });
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  } catch {
    /* ignore analytics failures */
  }
}

export const AnalyticsEvents = {
  WHATSAPP_CLICK: 'whatsapp_click',
  PHONE_CLICK: 'phone_click',
  QUOTE_START: 'quote_form_start',
  QUOTE_SUBMIT: 'quote_form_submit',
  SEARCH_SUBMIT: 'search_submit',
  SERVICE_VIEW: 'service_page_view',
};
