/**
 * Safely fires the Google Ads conversion tracking event.
 * Checks for the existence of `gtag` globally before execution.
 */
export const trackWhatsAppClick = () => {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', {
      send_to: 'AW-18308352596/p30TCKzz9cwcENSUjZpE',
      value: 1.0,
      currency: 'INR'
    });
  } else if (typeof gtag === 'function') {
    gtag('event', 'conversion', {
      send_to: 'AW-18308352596/p30TCKzz9cwcENSUjZpE',
      value: 1.0,
      currency: 'INR'
    });
  }
};
