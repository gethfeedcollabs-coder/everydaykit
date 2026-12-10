import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // The month the site was built (0 = January), so the pre-built homepage and the browser start out the same.
  define: { __BUILD_MONTH__: JSON.stringify(new Date().getMonth()) },
});
