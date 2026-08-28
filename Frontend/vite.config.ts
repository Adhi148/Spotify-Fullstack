import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // Replace with your desired IP address
    port: 6173 // Replace with your desired port
  },
  define: {
    global: 'window'
  }
});
