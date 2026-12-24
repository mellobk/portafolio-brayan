import { defineConfig } from "vite";
export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: [
        "index.html",
        "flowpay/index.html",
        "ask-brayan/index.html",
        "game-server-control/index.html",
      ],
    },
  },
});
