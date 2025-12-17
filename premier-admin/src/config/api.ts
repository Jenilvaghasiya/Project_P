export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8787';

export const API_ENDPOINTS = {
  navigation: `${API_BASE_URL}/api/navigation`,
  features: `${API_BASE_URL}/api/features`,
  hero: `${API_BASE_URL}/api/hero`,
  contact: `${API_BASE_URL}/api/contact`,
  contactInfo: `${API_BASE_URL}/api/contact-info`,
  contactSection: `${API_BASE_URL}/api/contact-section`,
  contactSubmissions: `${API_BASE_URL}/api/contact-submissions`,
  footer: `${API_BASE_URL}/api/footer-cta`,
  footerLinks: `${API_BASE_URL}/api/footer-links`,
  services: `${API_BASE_URL}/api/services`,
  whatwedo: `${API_BASE_URL}/api/whatwedo-section`,
  settings: `${API_BASE_URL}/api/site-settings`,
  upload: `${API_BASE_URL}/api/upload`,
  websiteData: `${API_BASE_URL}/api/website-data`,
  admin: `${API_BASE_URL}/admin`
};