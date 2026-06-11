import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const CAREER_START = new Date('2022-10-01');

function experienceYears(): string {
  const diff = (Date.now() - CAREER_START.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
  return `${diff.toFixed(1)}+`;
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'inject-experience',
      transformIndexHtml(html) {
        return html.replace(/%EXPERIENCE_YEARS%/g, experienceYears());
      },
    },
  ],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
