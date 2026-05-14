export const CONFIG = {
  API_BASE: '/.netlify/functions',
  POLL_INTERVAL: 30000,
  RETRY_MAX: 3,
  RETRY_DELAY: 1000,
  LISTINGS_PER_PAGE: 6,
  CAROUSEL_INTERVAL: 4500,
  CACHE_KEY: 'luxoria_cache',
  CACHE_TTL: 15000,
  AUTH_USER_KEY: 'luxoria_user',
  AUTH_TOKEN_KEY: 'luxoria_token',
  PROPERTIES_LOCAL_KEY: 'luxoria_properties',
  CREDENTIALS: {
    username: 'luxoria.india',
    password: 'luxoria@123'
  },
  FALLBACK_IMAGE: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22%3E%3Crect fill=%22%2312121e%22 width=%22400%22 height=%22300%22/%3E%3Ctext fill=%22%23707080%22 font-family=%22Inter%22 font-size=%2216%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3ELuxoria Estate%3C/text%3E%3C/svg%3E'
};
