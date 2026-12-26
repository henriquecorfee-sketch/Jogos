// Faz o app abrir sem internet. Com internet, busca sempre a versão nova; se a rede demorar, usa a guardada.
const CACHE = "corfes-games";
const daqui = (u) => new URL(u, self.registration.scope).href;

// Guarda tudo o que o index.html usa. Jogo novo entra sozinho, sem lista para manter.
async function guardarTudo() {
  const c = await caches.open(CACHE);
  const pagina = await fetch(daqui("./"), { cache: "no-cache" });
  if (!pagina.ok) throw new Error("sem página");
  const html = await pagina.clone().text();
  await c.put(daqui("./"), pagina);
  const links = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1].replaceAll("&amp;", "&"));
  const locais = links.filter((l) => !/^https?:/.test(l));
  await c.addAll([...new Set([...locais, "icones/icone-512.png"])].map((l) => new Request(daqui(l), { cache: "no-cache" })));
  // Fontes: se falharem, o app usa a letra do aparelho.
  for (const l of links.filter((x) => x.startsWith("https://fonts.googleapis.com/"))) {
    try {
      const css = await fetch(l);
      const texto = await css.clone().text();
      await c.put(l, css);
      await c.addAll([...new Set([...texto.matchAll(/\/\* latin \*\/[^}]*url\((https:[^)]+)\)/g)].map((m) => m[1]))]);
    } catch {}
  }
}
self.addEventListener("install", (e) => e.waitUntil(guardarTudo().then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (e) => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== "GET") return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.match(q.url).then((r) => r || fetch(q)));
    return;
  }
  if (!q.url.startsWith(self.registration.scope)) return;
  const chave = q.mode === "navigate" ? daqui("./") : q.url;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), salvo = await c.match(chave);
    const rede = fetch(chave, { cache: "no-cache" }).then(async (r) => { if (r.ok) await c.put(chave, r.clone()); return r; });
    if (!salvo) return rede;
    e.waitUntil(rede.catch(() => {}));
    const espera = new Promise((ok) => setTimeout(() => ok(salvo), 2500));
    return Promise.race([rede.then((r) => (r.ok ? r : salvo), () => salvo), espera]);
  })());
});
