import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // 開發時 /api 轉給本機的 Worker（npm run dev:api）
    proxy: { "/api": "http://localhost:8787" },
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: "web",
          environment: "jsdom",
          include: ["src/**/*.test.{js,jsx}"],
          setupFiles: ["./src/test/setup.js"],
          css: false,
        },
      },
      {
        test: {
          name: "api",
          environment: "node",
          include: ["worker/**/*.test.ts"],
          testTimeout: 20000,
        },
      },
    ],
  },
});
