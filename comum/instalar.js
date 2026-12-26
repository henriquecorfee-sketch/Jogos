// App instalável: liga o uso sem internet e mostra, na tela inicial, como pôr o ícone no celular.
// Dentro do artifact do Claude nada disso existe, e o arquivo não faz nada.
const Instalar = (() => {
  const site = !window.claude && window.isSecureContext && "serviceWorker" in navigator;
  const instalado = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const android = /Android/.test(navigator.userAgent);
  let convite = null;
  if (site) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
    // Pede para o navegador não apagar a memória das cartas usadas.
    navigator.storage?.persist?.().catch(() => {});
    addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); convite = e; if (document.querySelector(".jogo")) Hub.abrir(); });
    addEventListener("appinstalled", () => { convite = null; Base.gravar("instalado", true); if (document.querySelector(".jogo")) Hub.abrir(); });
  }
  const cartao = () => {
    if (!site || instalado || Base.ler("instalado", false) || !(convite || iphone || android)) return "";
    const passos = convite ? "" : iphone
      ? "<p>No Safari, toque no botão de compartilhar e escolha <strong>Adicionar à Tela de Início</strong>.</p>"
      : "<p>No Chrome, abra o menu de três pontinhos e escolha <strong>Adicionar à tela inicial</strong>.</p>";
    return `<section class="bloco instala"><img src="icones/icone-192.png" width="56" height="56" alt=""><div><h3>Instale no celular</h3>${passos || "<p>Abre em tela cheia e funciona sem internet.</p>"}</div>${convite ? `<button class="go" data-a="instalar">Instalar</button>` : ""}</section>`;
  };
  async function pedir() { const c = convite; convite = null; await c?.prompt(); Hub.abrir(); }
  return { cartao, pedir };
})();
