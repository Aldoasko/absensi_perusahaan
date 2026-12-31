/** Semua permintaan /api/* diteruskan ke backend Express. */
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:4000';

module.exports = {
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${BACKEND_URL}/api/:path*` }];
  },
};
