import { createApp } from "vue";
import App from "./App.vue";
import isBrowser from "@utils/isBrowser";
import "./style.css";

async function bootstrap() {
  if (import.meta.env.DEV && isBrowser()) {
    await import("./mock/browser"); // mock NUI ativo ANTES do mount (só dev/navegador)
  }
  createApp(App).mount("#app");
}

bootstrap();
