// Dev server proxy: the app calls a relative /api, forwarded to the backend in API_TARGET (.env).
try {
  process.loadEnvFile('.env');
} catch {
  // no .env: use the default below
}

export default {
  '/api': { target: process.env.API_TARGET ?? 'http://localhost:3000', secure: false },
};
