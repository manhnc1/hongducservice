import { defineConfig } from 'astro/config';
// SITE và BASE_PATH đặt qua biến môi trường khi build (xem README).
// Ví dụ GitHub Pages dạng https://<user>.github.io/<repo>/ : BASE_PATH=/<repo>
export default defineConfig({
  site: process.env.SITE || 'https://hongducservice.vn',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
