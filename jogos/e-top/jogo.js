// É Top!?: cada um diz uma resposta do Top 10; quem duvida contesta. Só a contestação dá ponto.
const ETop = (() => {
  const { esc, ler, gravar, tela, confirmar, bipe, vibrar, sortear } = Base;
  const MAX = 10, FORA = -1, PASSOU = -2;
  const CATS = { B: "Brasil", R: "Roça", M: "Mundo", E: "Esporte", C: "Cultura" };
  const FINS = { p5: "5 pontos", p7: "7 pontos", p10: "10 pontos", v2: "2 voltas", v3: "3 voltas" };

  // ---------- baralho ----------
  const BARALHO = window.CARTAS_ET.flatMap((p) => p.cartas.trim().split("\n")).map((l) => {
    const [cat, tema, fonte, itens] = l.split("|").map((s) => s.trim());
    return { id: tema.toLowerCase(), cat, tema, fonte, itens: itens.split(";").map((s) => s.trim()) };
  });
  const mem = Base.memoria("et");
  Nuvem.ligar("et", mem);
  const sobra = () => BARALHO.filter((c) => !mem.quando(c.id)).length;
  // Inédita e que não apareceu na partida, de preferência de outra categoria. Sem inéditas, voltam as mais antigas.
  function comprar() {
    const fora = new Set(J.vistas);
    let op = BARALHO.filter((c) => !mem.quando(c.id) && !fora.has(c.id));
    if (!op.length) {
      const resto = BARALHO.filter((c) => !fora.has(c.id));
      op = (resto.length ? resto : [...BARALHO]).sort((a, b) => mem.quando(a.id) - mem.quando(b.id)).slice(0, 20);
    }
    const outra = op.filter((c) => c.cat !== J.carta?.cat);
    const c = sortear(outra.length ? outra : op);
    J.vistas.push(c.id);
    return c;
  }

  // ---------- estado ----------
  const cfg = Object.assign({ modo: "leitor", fim: "p5", jog: ["", "", "", ""] }, ler("et.cfg", {}));
  let J = ler("et.partida", null);
  let aberta = false; // lista à vista do leitor; recarregar a página esconde
  const salvar = () => { gravar("et.cfg", cfg); gravar("et.partida", J); };
  const modoReal = () => (cfg.jog.length < 3 ? "livre" : cfg.modo);
  const comLeitor = () => J.modo === "leitor";
  const nm = (i) => esc(J.jog[i]);
  const pontos = (n) => `${n} ${n === 1 ? "ponto" : "pontos"}`;
  let ultimoToque = 0;
  const cedo = () => { const n = Date.now(); if (n - ultimoToque < 400) return true; ultimoToque = n; return false; };
  // Próximo da roda; o leitor não palpita.
  const depoisDe = (i) => { let k = (i + 1) % J.jog.length; if (comLeitor() && k === J.leitor) k = (k + 1) % J.jog.length; return k; };
  const palpiteiros = () => J.jog.length - (comLeitor() ? 1 : 0);
  const ultimo = () => J.hist[J.hist.length - 1];
  const ditas = () => J.hist.filter((h) => h.v >= 0).length;
  const travou = () => J.hist.length >= palpiteiros() && J.hist.slice(-palpiteiros()).every((h) => h.v === PASSOU);

  // ---------- preparo ----------
  function preparo() {
    const n = cfg.jog.length, leitor = modoReal() === "leitor";
    tela({
      id: "et-preparo",
      html: `<main>
  <div class="topo"><button class="leve" data-a="voltar">Voltar</button></div>
  <h1>É Top!?</h1>
  <section class="bloco"><h2>Quem joga</h2>
    <p class="peq">Na ordem em que estão sentados, em sentido horário. De 2 a ${MAX} pessoas; os nomes são opcionais.</p>
    ${cfg.jog.map((j, i) => `<div class="etj"><b>${i + 1}</b><input id="etn${i}" data-i="${i}" maxlength="16" autocomplete="off" aria-label="Nome do jogador ${i + 1}" placeholder="Jogador ${i + 1}" value="${esc(j)}"><button class="x" data-a="tira" data-i="${i}" aria-label="Tirar o jogador ${i + 1}" ${n > 2 ? "" : "disabled"}>×</button></div>`).join("")}
    ${n < MAX ? `<div class="ops"><button data-a="mais">+ Adicionar pessoa</button></div>` : ""}
  </section>
  <section class="bloco"><h2>Modo</h2>
    <div class="ops"><button data-a="modo" data-v="leitor" aria-pressed="${leitor}" ${n < 3 ? "disabled" : ""}>Com leitor</button><button data-a="modo" data-v="livre" aria-pressed="${!leitor}">Sem leitor</button></div>
    <p class="peq">${leitor ? "Um por rodada fica com o celular, vê a lista e não palpita. O papel de leitor vai rodando." : `O celular fica na mesa só com o tema, e a lista aparece quando alguém contesta.${n < 3 ? " Com 2 pessoas é sempre assim." : " Todo mundo palpita."}`}</p>
    <h3>Quando acaba</h3>
    <div class="ops">${Object.entries(FINS).map(([k, t]) => `<button data-a="fim" data-v="${k}" aria-pressed="${cfg.fim === k}">${t}</button>`).join("")}</div>
    <p class="peq">${cfg.fim[0] === "p" ? `Vence quem chegar primeiro a ${FINS[cfg.fim]}.` : `São ${cfg.fim[1] * n} cartas: cada um ${leitor ? "lê" : "começa"} ${cfg.fim[1]} vezes. Vence quem tiver mais pontos.`}</p></section>
  <section class="bloco"><h2>Como joga</h2>
    <ol class="regras">
      <li>${leitor ? "O leitor lê só o tema em voz alta." : "Alguém lê o tema em voz alta."} Exemplo: "Países mais populosos do mundo".</li>
      <li>Um de cada vez diz uma resposta que acha que está no Top 10, sem repetir.</li>
      ${leitor ? "<li>O leitor toca no que foi dito e não conta a ninguém se está certo.</li>" : ""}
      <li>Alguém duvidou? Contesta, antes do próximo palpite. Ninguém duvidou, segue a roda.</li>
      <li>O palpite <strong>não estava</strong> na lista: quem contestou ganha 1 ponto.</li>
      <li>O palpite <strong>estava</strong> na lista: quem palpitou ganha 1 ponto e quem contestou perde 1.</li>
    </ol>
    <details><summary>Detalhes</summary><ul class="regras">
      <li>A posição na lista não importa, só estar entre os 10.</li>
      <li>A carta acaba na contestação, ou quando as 10 saem sem ninguém duvidar.</li>
      <li>Ninguém fica com menos de zero. Não sabe? Pode passar.</li>
      <li>Dois contestaram? Vale quem falou primeiro.</li>
      <li>Cada carta mostra de onde veio a lista e de que ano ela é. Vale o que está nela.</li></ul></details>
    <p class="peq">${sobra()} de ${BARALHO.length} cartas ainda não saíram.</p>
    ${sobra() < BARALHO.length ? `<div class="ops"><button data-a="zerar">Reembaralhar tudo</button></div>` : ""}
  </section>
  <div class="fim"><button class="go" data-a="comecar">Começar partida</button></div>
</main>`,
      acoes: {
        voltar: () => Hub.abrir(),
        digitou(el) { cfg.jog[+el.dataset.i] = el.value; salvar(); },
        mais() { if (cfg.jog.length < MAX) cfg.jog.push(""); salvar(); preparo(); document.getElementById("etn" + (cfg.jog.length - 1)).focus(); },
        tira(b) { cfg.jog.splice(+b.dataset.i, 1); salvar(); preparo(); },
        modo(b) { cfg.modo = b.dataset.v; salvar(); preparo(); },
        fim(b) { cfg.fim = b.dataset.v; salvar(); preparo(); },
        async zerar() {
          if (await confirmar("Reembaralhar tudo?", "As cartas que já saíram voltam para o baralho e podem aparecer de novo.", "Reembaralhar")) { mem.reembaralhar(); preparo(); }
        },
        comecar: () => novaPartida(cfg.jog.map((j, i) => j.trim() || `Jogador ${i + 1}`), modoReal(), cfg.fim, 0),
      },
    });
  }

  function novaPartida(jog, modo, fim, leitor) {
    Base.prepararSom(); Base.telaAcesa(true);
    J = { jog, modo, fim, leitor, primeiro: leitor, pts: jog.map(() => 0), feitas: 0, vistas: [], carta: null };
    novaCarta();
  }
  // "leitor" também marca quem começa no modo sem leitor.
  function novaCarta() {
    aberta = false;
    Object.assign(J, { fase: "passa", carta: comprar(), hist: [], alvo: null, ganho: null });
    J.vez = comLeitor() ? depoisDe(J.leitor) : J.leitor;
    salvar(); mostrar();
  }

  // ---------- partida ----------
  function mostrar() { if (!J) return preparo(); ({ passa, jogando, contesta, confere, revela, venceu })[J.fase](); }
  function casca(id, miolo, acoes, extra = "") {
    tela({ id, classe: "turno", fundo: "#232b5c", estilo: "--cor:#232b5c;--cor2:#161c42;--sobre:#fff", html: `${extra}<main class="cn">${miolo}</main>`, acoes: { sair, ...acoes } });
  }
  async function sair() {
    if (!(await confirmar("Encerrar a partida?", "O placar desta partida será perdido.", "Encerrar"))) return;
    J = null; aberta = false; salvar(); Base.telaAcesa(false); preparo();
  }
  const alvoCartas = () => J.fim[1] * J.jog.length;
  const rodada = () => { const n = J.feitas + (J.fase === "revela" ? 0 : 1); return J.fim[0] === "p" ? `Carta ${n}` : n > alvoCartas() ? "Desempate" : `Carta ${n} de ${alvoCartas()}`; };
  const topo = (dir = `<span>${rodada()}</span>`) => `<div class="topo"><button class="leve" data-a="sair">Encerrar</button>${dir}</div>`;
  const ordem = () => J.jog.map((_, i) => i).sort((a, b) => J.pts[b] - J.pts[a] || a - b);
  const placar = () => `<section class="bloco etp"><h3>Placar</h3>${ordem().map((i) => `<div><span>${nm(i)}</span><b>${J.pts[i]}</b></div>`).join("")}</section>`;
  const tema = () => `<div class="ett"><span>Top 10 · ${CATS[J.carta.cat]}</span><h2>${esc(J.carta.tema)}</h2></div>`;
  const recarregou = () => comLeitor() && !aberta;

  function passa() {
    const l = comLeitor();
    casca("et-passa", `${topo()}
      <div class="centro"><p>${J.fim[0] === "p" ? `Vale até ${FINS[J.fim]}` : "Vence quem tiver mais pontos"}</p><h1>${nm(J.leitor)} ${l ? "é quem lê" : "começa"}</h1>
        <p>${l ? `Passe o celular para ${nm(J.leitor)}. Só essa pessoa pode olhar a próxima tela, que tem as respostas. O primeiro palpite é de ${nm(J.vez)}.` : "Deixem o celular no meio da mesa. A próxima tela mostra só o tema."}</p></div>
      ${J.feitas ? placar() : ""}
      <div class="fim"><button class="go" data-a="vai">${l ? "Sou eu, mostrar a carta" : "Mostrar o tema"}</button></div>`,
      { vai() { if (cedo()) return; aberta = true; J.fase = "jogando"; mem.usar(J.carta.id); salvar(); jogando(); } });
  }

  function anota(v) {
    J.hist.push({ j: J.vez, v }); J.vez = depoisDe(J.vez);
    bipe(600, 0.05); // sempre o mesmo som: não entrega se está na lista
    salvar(); jogando();
  }
  const acoesCarta = {
    volta() { if (cedo() || !J.hist.length) return; J.vez = J.hist.pop().j; salvar(); jogando(); },
    troca() { if (cedo() || J.hist.length) return; J.carta = comprar(); mem.usar(J.carta.id); salvar(); jogando(); },
    fecha() { if (cedo()) return; resolver(null); },
    passou() { if (!cedo()) anota(PASSOU); },
  };
  const topoCarta = () => topo(J.hist.length ? `<button class="leve" data-a="volta">Desfazer</button>` : `<button class="leve" data-a="troca">Trocar a carta</button>`);

  function jogando() { return comLeitor() ? leitura() : mesa(); }

  // Tela só do leitor: toca na resposta dita ou em "fora da lista".
  function leitura() {
    if (recarregou()) return casca("et-tampa", `${topo()}<div class="centro"><h1>Só ${nm(J.leitor)} pode olhar</h1><p>A lista está escondida.</p></div>
      <div class="fim"><button class="go" data-a="abre">Mostrar a lista</button></div>`, { abre() { aberta = true; jogando(); } });
    const u = ultimo(), pal = u && u.v !== PASSOU, dono = {}, todas = ditas() === 10;
    J.hist.forEach((h) => { if (h.v >= 0) dono[h.v] = h.j; });
    const recado = !u ? "Leia só o tema. Depois toque no que cada um disser, sem contar se está certo."
      : u.v === PASSOU ? `${nm(u.j)} passou.` : `${nm(u.j)} disse ${u.v === FORA ? "algo fora da lista" : esc(J.carta.itens[u.v])}. Alguém contesta?`;
    casca("et-leitura", `${topoCarta()}${tema()}
      <div class="pistona"><strong>${todas ? "Saíram as 10!" : `Vez de ${nm(J.vez)}`}</strong><span>${ditas()} de 10 já saíram</span></div>
      <div class="etg">${J.carta.itens.map((t, i) => `<button data-a="disse" data-i="${i}" ${i in dono || todas ? "disabled" : ""}><b>${i + 1}</b><span>${esc(t)}${i in dono ? `<small>${nm(dono[i])}</small>` : ""}</span></button>`).join("")}</div>
      <p class="centro-t recado" role="status">${recado}</p>
      <div class="fim">${todas ? "" : `<div class="fila"><button class="sec" data-a="fora">Fora da lista</button><button class="sec" data-a="passou">Passou</button></div>`}
        <button class="go amar" data-a="contestou" ${pal ? "" : "disabled"}>${pal ? `Contestaram ${nm(u.j)}!` : "Contestaram!"}</button>
        ${todas || travou() ? `<button class="sec" data-a="fecha">${todas ? "Ninguém contestou: fechar a carta" : "Todos passaram: fechar a carta"}</button>` : ""}</div>`,
      {
        ...acoesCarta,
        disse(b) { if (!cedo()) anota(+b.dataset.i); },
        fora() { if (!cedo()) anota(FORA); },
        contestou() { if (cedo()) return; J.fase = "contesta"; J.alvo = u.j; salvar(); contesta(); },
      });
  }

  // Sem leitor: o celular fica na mesa e só mostra o tema.
  function mesa() {
    const v = nm(J.vez);
    casca("et-mesa", `${topoCarta()}
      <div class="centro">${tema()}<div><p>Agora é a vez de</p><h1>${v}</h1></div><p class="recado">${J.hist.length ? "Não vale repetir o que já foi dito." : "Diga em voz alta algo que esteja nesse Top 10."}</p></div>
      <div class="fim"><button class="go" data-a="segue">Falou e ninguém contestou</button><button class="go amar" data-a="contestou">Contestar ${v}!</button>
        <div class="fila"><button class="sec" data-a="passou">Passou</button><button class="sec" data-a="fecha">Fechar a carta</button></div></div>`,
      {
        ...acoesCarta,
        segue() { if (!cedo()) anota(FORA); },
        async fecha() {
          if (cedo() || !(await confirmar("Fechar a carta?", "A lista aparece e ninguém ganha ponto. Use quando acharem que as 10 já saíram.", "Fechar"))) return;
          resolver(null);
        },
        contestou() { if (cedo()) return; J.fase = "contesta"; J.alvo = J.vez; salvar(); contesta(); },
      });
  }

  function contesta() {
    const quem = J.jog.map((_, i) => i).filter((i) => i !== J.alvo && !(comLeitor() && i === J.leitor));
    casca("et-contesta", `${topo()}
      <div class="centro"><h1>Quem contestou?</h1><p>O palpite de ${nm(J.alvo)} foi posto em dúvida. Se dois falaram, vale o primeiro.</p>
        <div class="etq">${quem.map((i) => `<button class="sec" data-a="quem" data-i="${i}">${nm(i)}</button>`).join("")}</div></div>
      <div class="fim"><button class="leve" data-a="volta">Ninguém, voltar</button></div>`,
      {
        volta() { if (cedo()) return; aberta = true; J.fase = "jogando"; J.alvo = null; salvar(); jogando(); },
        quem(b) {
          if (cedo()) return;
          J.quem = +b.dataset.i;
          if (comLeitor()) return resolver(ultimo().v >= 0);
          J.fase = "confere"; salvar(); confere();
        },
      });
  }

  const lista = () => {
    const dono = {}; J.hist.forEach((h) => { if (h.v >= 0) dono[h.v] = h.j; });
    return `<section class="bloco"><ol class="etl">${J.carta.itens.map((t, i) => `<li class="${i in dono ? "dita" : ""}"><b>${i + 1}</b><span>${esc(t)}</span>${i in dono ? `<small>${nm(dono[i])}</small>` : ""}</li>`).join("")}</ol><p class="peq">Fonte: ${esc(J.carta.fonte)}</p></section>`;
  };
  function confere() {
    casca("et-confere", `${topo()}${tema()}${lista()}
      <div class="fim"><h2 class="centro-t">O palpite de ${nm(J.alvo)} está na lista?</h2><div class="fila"><button class="sec" data-a="sim">Está</button><button class="sec" data-a="nao">Não está</button></div></div>`,
      { sim() { if (!cedo()) resolver(true); }, nao() { if (!cedo()) resolver(false); } });
  }

  // estava: true ou false depois de uma contestação; null quando a carta fecha sem ninguém contestar.
  function resolver(estava) {
    if (estava === true) { J.pts[J.alvo]++; J.perdeu = J.pts[J.quem] > 0; if (J.perdeu) J.pts[J.quem]--; }
    if (estava === false) J.pts[J.quem]++;
    J.ganho = estava; J.feitas++; J.fase = "revela"; salvar(); revela(true);
  }
  function acabou() {
    const m = Math.max(...J.pts), so = J.pts.filter((p) => p === m).length === 1;
    return so && (J.fim[0] === "p" ? m >= +J.fim.slice(1) : J.feitas >= alvoCartas());
  }
  function revela(novo = false) {
    const g = J.ganho, fim = acabou(), empate = !fim && J.fim[0] === "v" && J.feitas >= alvoCartas();
    casca("et-revela", `${topo()}
      <div class="centro-t" role="status"><h1>${g === null ? "Ninguém contestou" : g ? "Estava na lista!" : "Não estava!"}</h1>
        <p>${g === null ? "A carta fechou sem pontos." : g ? `${nm(J.alvo)} ganha 1 ponto. ${nm(J.quem)} contestou à toa${J.perdeu ? " e perde 1" : ", mas já estava com zero"}.` : `${nm(J.quem)} contestou bem e ganha 1 ponto.`}</p></div>
      ${tema()}${lista()}${placar()}
      ${empate ? `<p class="centro-t"><strong>Empate na frente! Vai mais uma carta.</strong></p>` : ""}
      <div class="fim"><button class="go amar" data-a="segue">${fim ? "Ver o resultado" : "Próxima carta"}</button></div>`,
      {
        segue() {
          if (cedo()) return;
          if (fim) { J.fase = "venceu"; salvar(); return venceu(); }
          J.leitor = (J.leitor + 1) % J.jog.length; novaCarta();
        },
      });
    if (!novo) return;
    if (g === null) bipe(440, 0.2); else if (g) { bipe(660, 0.12); bipe(880, 0.2, 0.12); } else { bipe(320, 0.15); bipe(220, 0.35, 0.15); vibrar(200); }
  }

  function venceu() {
    [523, 659, 784, 1047].forEach((f, k) => bipe(f, 0.22, k * 0.14));
    const g = ordem()[0];
    casca("et-venceu", `<div class="centro"><h1>${nm(g)} é top!</h1><p>${pontos(J.pts[g])} em ${J.feitas} ${J.feitas === 1 ? "carta" : "cartas"}.</p>${placar()}</div>
      <div class="fim"><button class="go amar" data-a="revanche">Jogar de novo</button><button class="sec" data-a="inicio">Voltar aos jogos</button></div>`,
      {
        revanche() { if (!cedo()) novaPartida(J.jog, J.modo, J.fim, (J.primeiro + 1) % J.jog.length); },
        inicio() { J = null; salvar(); Base.telaAcesa(false); Hub.abrir(); },
      }, Tabuleiro.confete());
  }

  return { abrir: mostrar, sobra, emAndamento: () => !!J, aoMudarBaralho: mem.aoMudar,
    estado: () => ({ partida: J, cfg }), restaurar(d) { if (!J && d?.partida) { Object.assign(cfg, d.cfg); J = d.partida; } } };
})();
