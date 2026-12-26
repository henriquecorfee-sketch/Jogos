// Peças que todos os jogos do hub usam: tela, armazenamento, som, confirmação e baralho sem repetição.
const Base = (() => {
  const app = document.getElementById("app");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  const ler = (k, padrao) => {
    try { return JSON.parse(localStorage.getItem("hub." + k)) ?? padrao; } catch { return padrao; }
  };
  const gravar = (k, v) => { try { localStorage.setItem("hub." + k, JSON.stringify(v)); } catch {} };

  // Uma tela = { html, classe, estilo, acoes }. Botões com data-a="nome" chamam acoes.nome(el).
  let atual = null;
  function tela(t) {
    const mudou = !atual || atual.id !== t.id;
    atual = t;
    app.className = t.classe || "";
    app.style.cssText = t.estilo || "";
    document.body.style.background = t.fundo || "";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t.fundo || "#ffc629");
    app.innerHTML = t.html;
    if (mudou) scrollTo(0, 0);
  }
  app.addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]");
    if (b && !b.disabled) { atual.acoes[b.dataset.a]?.(b); }
  });
  // <form data-f="nome"> chama acoes.nome(form).
  app.addEventListener("submit", (e) => { e.preventDefault(); atual.acoes[e.target.dataset.f]?.(e.target); });
  app.addEventListener("input", (e) => atual.acoes.digitou?.(e.target));

  function confirmar(titulo, texto, sim) {
    const d = document.getElementById("dlg");
    document.getElementById("dlgT").textContent = titulo;
    document.getElementById("dlgP").textContent = texto;
    document.getElementById("dlgS").textContent = sim;
    d.returnValue = "nao";
    d.showModal();
    return new Promise((r) => d.addEventListener("close", () => r(d.returnValue === "sim"), { once: true }));
  }

  // Som: o navegador só libera depois de um toque, por isso prepararSom() roda no botão de começar.
  let ac;
  function prepararSom() {
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch {}
  }
  function bipe(freq = 880, dur = 0.09, quando = 0) {
    if (!ac) return;
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + quando;
    o.type = "square"; o.frequency.value = freq;
    g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur);
  }
  const vibrar = (p) => { try { navigator.vibrate?.(p); } catch {} };

  let trava;
  async function telaAcesa(liga) {
    try {
      if (liga) trava = trava && !trava.released ? trava : await navigator.wakeLock.request("screen");
      else { await trava?.release(); trava = null; }
    } catch {}
  }

  // Cores dos times: c = fundo, e = fundo escuro, t = texto.
  const CORES = [
    { n: "Azul", c: "#1f5fd0", e: "#123f94", t: "#fff" },
    { n: "Vermelho", c: "#d93622", e: "#9c2114", t: "#fff" },
    { n: "Verde", c: "#12805c", e: "#0a5940", t: "#fff" },
    { n: "Roxo", c: "#7b3fc4", e: "#552691", t: "#fff" },
    { n: "Rosa", c: "#d1307f", e: "#961d59", t: "#fff" },
    { n: "Laranja", c: "#ff9a3d", e: "#f07f16", t: "#1f1a2e" },
  ];
  const sortear = (lista) => lista[Math.floor(Math.random() * lista.length)];

  // Memória de cartas usadas. Fica no aparelho; nuvem.js junta com a dos outros aparelhos.
  // Formato: { carta: horário em que saiu }. "zerado" é o último reembaralho.
  function memoria(jogo) {
    const local = ler(jogo + ".usadas", {});
    let zerado = ler(jogo + ".zerado", 0);
    const mudou = [], gravou = [];
    const guardar = () => { gravar(jogo + ".usadas", local); gravar(jogo + ".zerado", zerado); };
    function zerarAte(t) {
      if (!(t > zerado)) return;
      zerado = t;
      for (const k in local) if (local[k] <= t) delete local[k];
    }
    return {
      quando: (id) => (Object.hasOwn(local, id) && local[id] > zerado ? local[id] : 0),
      usar(id) { local[id] = Date.now(); guardar(); gravou.forEach((f) => f()); },
      reembaralhar() {
        // Cobre também cartas marcadas por um aparelho com o relógio adiantado.
        zerarAte(Math.max(Date.now(), ...Object.values(local)));
        guardar(); gravou.forEach((f) => f());
      },
      exportar: () => ({ usadas: { ...local }, zerado }),
      juntar(o) {
        zerarAte(Number(o.zerado) || 0);
        for (const [k, t] of Object.entries(o.usadas || {})) if (typeof t === "number" && t > zerado && !(local[k] >= t)) local[k] = t;
        guardar(); mudou.forEach((f) => f());
      },
      aoMudar: (f) => mudou.push(f),
      aoGravar: (f) => gravou.push(f),
    };
  }

  return { esc, ler, gravar, tela, confirmar, prepararSom, bipe, vibrar, telaAcesa, sortear, memoria, CORES };
})();
