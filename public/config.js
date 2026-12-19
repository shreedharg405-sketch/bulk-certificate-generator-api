// Runtime API configuration for split frontend/backend deployments.
// - Leave API_BASE_URL empty ('') when serving frontend and backend from the same origin (e.g. http://localhost:3000).
// - When hosting public/ on Cloudflare Pages (.pages.dev), set API_BASE_URL to your deployed backend URL,
//   for example: 'https://certiflow-api.onrender.com' (no trailing slash).
window.CERTIFLOW_CONFIG = {
  API_BASE_URL: ''
};
