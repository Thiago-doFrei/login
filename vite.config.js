import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,  // Porta fixa para o frontend
    host: true   // Permite acesso externo
  }
})