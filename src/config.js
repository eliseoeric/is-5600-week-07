// Relative URLs work through Vite's proxy in local development and Codespaces.
// Set VITE_API_URL to use a separately hosted API.
export const BASE_URL = (import.meta.env.VITE_API_URL || "/api").replace(
  /\/$/,
  ""
);
