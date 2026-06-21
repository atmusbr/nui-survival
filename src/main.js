import { createApp } from "vue";
import isBrowser from "@utils/isBrowser";
import "./style.css";
import App from "./App.vue";

async function bootstrap() {
  // Mock só em dev no navegador; patcha o fetch ANTES do mount (registerTheme
  // roda no onMounted). Em produção o branch some do bundle.
  if (import.meta.env.DEV && isBrowser()) {
    await import("./mock/browser");
  }
  createApp(App).mount("#app");
}

bootstrap();
