import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ВАЖНО: base должен совпадать с именем репозитория на GitHub.
// Репозиторий называется "portfolio" -> сайт откроется по адресу
// https://n1ceai.github.io/portfolio/
// Если назовёшь репозиторий иначе (например "my-site") — поменяй значение ниже.
export default defineConfig({
  plugins: [react()],
  base: '/ai-designer-portfolio/',
})
