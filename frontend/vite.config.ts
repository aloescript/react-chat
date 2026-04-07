import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  // Загружаем переменные окружения на основе текущего режима (development/production)
  // process.cwd() указывает на корень проекта
  const env = loadEnv(mode, process.cwd());

  return {
    plugins: [tailwindcss(), reactRouter()],
    build: {
      outDir: "dist",
    },
    resolve: {
      tsconfigPaths: true,
    },
    server: {
      port: 5173, // можно поменять порт фронтенда
      proxy: {
        // Все запросы начинающиеся с /api будут перенаправлены
        api: {
          target: "http://0.0.0.0:5001",
          changeOrigin: true,
          secure: false,
        },
      },
    },
  };
});
