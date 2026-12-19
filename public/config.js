// Runtime API configuration for split frontend/backend deployments.
// - On localhost/127.0.0.1, uses same-origin ('').
// - On Cloudflare Pages (.pages.dev), routes API requests to the Railway Docker backend.
window.CERTIFLOW_CONFIG = {
  API_BASE_URL: ['localhost', '127.0.0.1'].includes(window.location.hostname)
    ? ''
    : 'https://api-production-6c7323c4.up.railway.app'
};
