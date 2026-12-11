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
  WHATSAPP_CLICK: 'click_whatsapp',
  PHONE_CLICK: 'phone_click',
  QUOTE_START: 'start_quote',
  QUOTE_SUBMIT: 'submit_quote',
  SEARCH_SUBMIT: 'search_submit',
  SERVICE_VIEW: 'view_service',
  SAFARI_VIEW: 'view_safari_package',
  CONTACT_SUBMIT: 'submit_contact',
  QUALIFIED_LEAD: 'qualified_lead',
  QUOTE_SENT: 'quote_sent',
  BOOKING_CONFIRMED: 'booking_confirmed',
};
