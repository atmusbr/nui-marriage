/**
 * Mock de ambiente NUI (FiveM) para rodar no navegador durante o dev.
 *
 * Fora do jogo o client nunca dispara os `SendNUIMessage` e não há cena de
 * fundo. Esta NUI (resultado do pedido de casamento) não faz `fetch`/tema —
 * só escuta os eventos `Accept`/`Reject` (payload = nome, string). Então o
 * mock só: stub do resource name, fundo/favicon e seed dos eventos.
 *
 * Todo o corpo fica atrás de `import.meta.env.DEV && isBrowser()`: em produção
 * (`vite build`) vira código morto e some do bundle, e dentro do CEF do FiveM
 * não ativa.
 */
import isBrowser from "@utils/isBrowser";

if (import.meta.env.DEV && isBrowser()) {
  const BACKGROUND_URL = "https://atmusbr.github.io/background-blur.jpg";
  const FAVICON_URL = "https://atmusbr.github.io/favicon.png";

  // 1) Stub do resource name (não usado por esta NUI, mas mantém paridade).
  if (typeof window.GetParentResourceName !== "function") {
    window.GetParentResourceName = () => "marriage";
  }

  // 2) Favicon + fundo (simula a cena do jogo atrás da NUI transparente).
  const applyAssets = () => {
    let icon = document.querySelector("link[rel~='icon']");
    if (!icon) {
      icon = document.createElement("link");
      icon.rel = "icon";
      document.head.appendChild(icon);
    }
    icon.href = FAVICON_URL;

    const s = document.body.style;
    s.backgroundImage = `url("${BACKGROUND_URL}")`;
    s.backgroundSize = "cover";
    s.backgroundPosition = "center";
    s.backgroundRepeat = "no-repeat";
  };
  if (document.body) applyAssets();
  else document.addEventListener("DOMContentLoaded", applyAssets);

  // 3) Helpers de teste no console (window.nui). `name` = nome do par.
  const send = (Action, Payload) =>
    window.postMessage({ Action, Payload }, "*");

  window.nui = {
    send,
    accept: (name = "Maria") => send("Accept", name),
    reject: (name = "Maria") => send("Reject", name),
  };

  const seed = () => {
    send("Accept", "Maria");

    console.log(
      [
        "%c[mock] Helpers de teste (window.nui):",
        "  nui.accept('Nome')                     // tela de pedido aceito (some em 6.5s)",
        "  nui.reject('Nome')                     // tela de pedido rejeitado (some em 5s)",
        "  nui.send('Accept', 'Nome')             // evento cru",
      ].join("\n"),
      "font-weight:bold",
    );
  };

  // Espera o mount/listeners (useNuiEvent registra no onMounted).
  setTimeout(seed, 50);
}
