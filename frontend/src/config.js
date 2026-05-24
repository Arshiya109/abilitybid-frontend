/** API base URL — localhost in dev; set REACT_APP_API_URL on Vercel/Netlify. */
const fromEnv = process.env.REACT_APP_API_URL;
const isLocalhost =
  typeof window !== 'undefined' && /localhost|127\.0\.0\.1/.test(window.location.hostname);

export const API_BASE = fromEnv
  ? fromEnv.replace(/\/api\/?$/, '')
  : isLocalhost
    ? 'http://localhost:5000'
    : '';

export const API_URL = API_BASE ? `${API_BASE}/api` : '/api';
