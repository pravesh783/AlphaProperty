export const SITE = {
  name: 'Alpha Grand',
  portalName: 'Property Haven',
  url: 'https://propertyhaven.in',
  location: 'Sector Alpha 2, Greater Noida',
  phoneDisplay: '+91 8882131199',
  phoneHref: 'tel:+918882131199',
  whatsappNumber: '918882131199',
  email: 'contact@havenhubinfra.com',
  reraNumber: 'UPRERAPRJ420809/06/2026',
  patliputraRera: 'UPRERAPRJ422327/10/2024',
  reraUrl: 'https://www.up-rera.in/'
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text =
    message ??
    "Hi, I'm interested in Alpha Grand, Alpha 2, Greater Noida. Please share price & floor plans.";
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
