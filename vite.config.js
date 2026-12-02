import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    open: true,
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
    strictPort: true,
    open: true,
  },
  build: {
    rollupOptions: {
      input: {
        home: "index.html",
        about: "pages/about.html",
        projects: "pages/projects.html",
        creative: "pages/creative.html",
        skills: "pages/skills.html",
        experience: "pages/experience.html",
        leadership: "pages/leadership.html",
        education: "pages/education.html",
        certificates: "pages/certificates.html",
        contact: "pages/contact.html",
      },
    },
  },
});
