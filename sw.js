// Faz o app abrir sem internet e trocar de versão por inteiro.
// Cada versão fica completa na sua própria caixa: ou entram todos os arquivos novos, ou continuam todos os antigos.
const VERSAO = "corfes-v-", FONTES = "corfes-fontes";
const daqui = (u) => new URL(u, self.registration.scope).href;
const PRONTA = daqui("versao-pronta"); // só existe na caixa que terminou de baixar
const donos = new Map(); // página aberta → versão com que ela abriu

async function versoes() {
  const nomes = (await caches.keys()).filter((n) => n.startsWith(VERSAO)).sort().reverse(), boas = [];
  for (const n of nomes) if (await (await caches.open(n)).match(PRONTA)) boas.push(n);
  return boas;
}

const ligacoes = (html) => [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1].replaceAll("&amp;", "&"));

// Baixa tudo o que o index.html usa (jogo novo entra sozinho). Se nada mudou, fica com a versão guardada.
let emCurso = null;
const atualizar = () => (emCurso ||= baixar().finally(() => { emCurso = null; }));
async function baixar() {
  const busca = async (u) => {
    const r = await fetch(u, { cache: "no-cache" });
    if (!r.ok) throw new Error("não veio: " + u);
    // Sem a validade de 10 minutos do GitHub: com ela, o navegador reusa o arquivo velho da memória e mistura versões.
    return new Response(await r.arrayBuffer(), { headers: { "content-type": r.headers.get("content-type") || "", "cache-control": "no-store" } });
  };
  const pagina = await busca(daqui("./")), html = await pagina.clone().text();
  const locais = ligacoes(html).filter((l) => !/^https?:/.test(l));
  const urls = [...new Set([...locais, "icones/icone-512.png"].map(daqui))];
  const novos = [[daqui("./"), pagina], ...(await Promise.all(urls.map(async (u) => [u, await busca(u)])))];

  const [atual] = await versoes();
  if (atual) {
    const c = await caches.open(atual);
    const iguais = await Promise.all(novos.map(async ([u, r]) => {
      const velho = await c.match(u);
      if (!velho) return false;
      const [a, b] = (await Promise.all([velho.arrayBuffer(), r.clone().arrayBuffer()])).map((x) => new Uint8Array(x));
      return a.length === b.length && a.every((x, i) => x === b[i]);
    }));
    if (iguais.every(Boolean)) return atual;
  }
  const nome = VERSAO + Date.now(), c = await caches.open(nome);
  await Promise.all(novos.map(([u, r]) => c.put(u, r)));
  await c.put(PRONTA, new Response("ok"));
  // A anterior fica, para a página que ainda estiver aberta com ela.
  const fica = [nome, atual];
  for (const n of await caches.keys()) if (n.startsWith(VERSAO) && !fica.includes(n)) await caches.delete(n);
  return nome;
}

// Se as fontes falharem, o app usa a letra do aparelho e tenta de novo na próxima vez.
async function guardarFontes(versao) {
  try {
    const html = await (await (await caches.open(versao)).match(daqui("./"))).text(), c = await caches.open(FONTES);
    for (const l of ligacoes(html).filter((x) => x.startsWith("https://fonts.googleapis.com/"))) {
      if (await c.match(l)) continue;
      const css = await fetch(l), texto = await css.clone().text();
      await c.addAll([...new Set([...texto.matchAll(/\/\* latin \*\/[^}]*url\((https:[^)]+)\)/g)].map((m) => m[1]))]);
      await c.put(l, css);
    }
  } catch {}
}

self.addEventListener("install", (e) => e.waitUntil(atualizar().then(guardarFontes).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.delete("corfes-games").then(() => self.clients.claim())));

// Com internet, abre já na versão nova; se ela demorar, abre a guardada e a nova entra na próxima vez.
async function abrir(e) {
  const [atual] = await versoes(), nova = atualizar();
  e.waitUntil(nova.then(guardarFontes).catch(() => {}));
  const espera = new Promise((ok) => setTimeout(() => ok(atual), 2500));
  let nome;
  try { nome = await (atual ? Promise.race([nova, espera]) : nova); } catch { nome = atual; }
  const r = nome && (await (await caches.open(nome)).match(daqui("./")));
  if (!r) return fetch(e.request);
  donos.set(e.resultingClientId, nome);
  return r;
}
async function arquivo(e) {
  const nome = donos.get(e.clientId) || (await versoes())[0];
  return (nome && (await (await caches.open(nome)).match(e.request.url))) || fetch(e.request);
}

self.addEventListener("fetch", (e) => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== "GET") return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.match(q.url).then((r) => r || fetch(q)));
    return;
  }
  // "reload" é o conserto do fim do index.html, que precisa ir direto à internet.
  if (!q.url.startsWith(self.registration.scope) || q.cache === "reload") return;
  e.respondWith(q.mode === "navigate" ? abrir(e) : arquivo(e));
});
