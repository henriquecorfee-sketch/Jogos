const ImagemAcao = (() => {
  const { esc, ler, gravar, tela, confirmar, bipe, vibrar, sortear, CORES } = Base;
  const CATS = { P: "Pessoa, lugar ou animal", O: "Objeto", A: "Ação", D: "Difícil", L: "Lazer" };

  const COR_CAT = { P: "#ffd23f", O: "#7cc0ff", A: "#ff9478", D: "#cba6ff", L: "#7ddba6", M: "#ffffff" };

  // ---------- baralho ----------
  const BARALHO = [];
  {
    const vistas = new Set();
    for (const p of window.PALAVRAS_IA)
      for (const [cat, txt] of Object.entries(p.cartas))
        for (const s of txt.split(",")) {
          const w = s.trim(), id = w.toLowerCase();
          if (w && !vistas.has(id)) { vistas.add(id); BARALHO.push({ id, w, cat }); }
        }
  }
  const mem = Base.memoria("ia");
  Nuvem.ligar("ia", mem);
  const sobra = (cat) => BARALHO.filter((c) => (!cat || c.cat === cat) && !mem.quando(c.id)).length;

  // Tira uma carta inédita. Se a categoria acabou, volta com as que saíram há mais tempo.
  function comprar(cat) {
    const daCat = BARALHO.filter((c) => c.cat === cat);
    const fora = new Set(J.vistas);
    let op = daCat.filter((c) => !mem.quando(c.id) && !fora.has(c.id));
    if (!op.length) op = daCat.filter((c) => !mem.quando(c.id));
    if (!op.length) op = daCat.sort((a, b) => mem.quando(a.id) - mem.quando(b.id)).slice(0, 15);
    const c = sortear(op);
    J.vistas.push(c.id);
    return c;
  }

  // ---------- estado ----------
  const cfg = Object.assign(
    { modo: "desenho", tempo: 60, pulos: 1, formato: "uma", cats: Object.keys(CATS), todos: "as vezes", repete: "passa",
      times: [{ nome: "", gente: "", cor: 0 }, { nome: "", gente: "", cor: 1 }] },
    ler("ia.cfg", {}));
  if (typeof cfg.todos === "boolean") cfg.todos = cfg.todos ? "as vezes" : "nunca";
  let rolando = false;
  let J = ler("ia.partida", null); // partida em andamento
  const salvar = () => { gravar("ia.cfg", cfg); gravar("ia.partida", J); };
  const nome = (t) => t.nome.trim() || `Time ${CORES[t.cor].n}`;
  const gente = (t) => t.gente.split(",").map((s) => s.trim()).filter(Boolean);
  // Cada time tem o próprio rodízio de quem desenha.
  const daVez = (t) => { const g = gente(t); return g.length ? g[J.vezes[J.times.indexOf(t)] % g.length] : ""; };

  // ---------- tabuleiro ----------
  const CASAS = 52; // como no tabuleiro oficial, sem contar início e fim
  const FIM = () => J.casas + 1;
  const mapa = () => `<div class="mapa">${Tabuleiro.desenhar(J.casas, J.times.map((t) => ({ nome: nome(t), cor: CORES[t.cor].c })), J.pos)}</div>`;
  const casaDe = (i) => (J.pos[i] === 0 ? "no início" : J.pos[i] === FIM() ? "chegou ao fim" : `casa ${J.pos[i]} de ${J.casas}`);

  // Dado das categorias: uma letra por face. Mix vale qualquer categoria ligada.
  const NOMES = { ...CATS, M: "Mix" };
  function faces() {
    const ligadas = Object.keys(CATS).filter((c) => cfg.cats.includes(c));
    const base = ligadas.length > 1 ? [...ligadas, "M"] : ligadas;
    return Array.from({ length: 6 }, (_, i) => base[i % base.length]);
  }
  const catDaLetra = (l) => (l === "M" ? sortear(cfg.cats) : l);
  const dadoLetras = (t) => Tabuleiro.dado(t.face || 1, t.faces.map((l, i) => (!t.letra && i === 0 ? { letra: "?", cor: "#fff" } : { letra: l, cor: COR_CAT[l] })));

  // Partida salva por uma versão antiga: mantém os times e leva cada peão à posição equivalente.
  function completar(p) {
    if (!p || typeof p.casas === "number") return p;
    const fim = p.casas ? p.casas.length + 1 : 1;
    p.pos = p.times.map((_, i) => Math.round(((p.pos?.[i] || 0) / fim) * (CASAS + 1)));
    p.vezes = p.vezes || p.times.map(() => p.rodada - 1);
    p.casas = CASAS;
    if (p.turno) { p.turno.faces = faces(); if (p.turno.fase !== "passa") p.turno.letra = p.turno.cat; }
    return p;
  }
  J = completar(J);

  const verbo = (m) => (m === "mimica" ? "faz a mímica" : "desenha");

  // ---------- preparo ----------
  const opcoes = (chave, lista) => `<div class="ops">${lista.map(([v, r]) =>
    `<button data-a="op" data-k="${chave}" data-v="${v}" aria-pressed="${String(cfg[chave]) === String(v)}">${r}</button>`).join("")}</div>`;

  function preparo() {
    tela({
      id: "preparo",
      html: `<main>
  <div class="topo"><button class="leve" data-a="voltar">Voltar</button></div>
  <h1>Imagem & Ação</h1>
  <section class="bloco"><h2>Times</h2>
    ${cfg.times.map((t, i) => `<div class="time" style="--c:${CORES[t.cor].c}">
      <button class="cor" data-a="cor" data-i="${i}" aria-label="Trocar a cor: ${CORES[t.cor].n}"></button>
      <input class="nome" ${cfg.times.length < 3 ? 'style="grid-column:2/-1"' : ""} id="nome${i}" data-i="${i}" data-c="nome" maxlength="24" autocomplete="off" aria-label="Nome do time ${i + 1}" placeholder="Time ${CORES[t.cor].n}" value="${esc(t.nome)}">
      <button class="x" data-a="tira" data-i="${i}" aria-label="Remover time" ${cfg.times.length < 3 ? "disabled hidden" : ""}>×</button>
      <input class="gente" id="gente${i}" data-i="${i}" data-c="gente" autocomplete="off" aria-label="Jogadores do time ${i + 1}" placeholder="Jogadores, separados por vírgula" value="${esc(t.gente)}">
    </div>`).join("")}
    <p class="peq">Com os nomes, o app avisa de quem é a vez. Se preferir, deixe em branco.</p>
    ${cfg.times.length < CORES.length ? `<div class="ops"><button data-a="poe">Adicionar time</button></div>` : ""}
  </section>
  <section class="bloco">
    <h3>Como jogar</h3>${opcoes("modo", [["desenho", "Desenho"], ["mimica", "Mímica"], ["sorteio", "Sortear"]])}
    <h3>Tempo por vez</h3>${opcoes("tempo", [[30, "30 s"], [60, "1 min"], [90, "1 min 30"], [120, "2 min"]])}
    <h3>Palavras por vez</h3>${opcoes("formato", [["uma", "Uma só"], ["varias", "Quantas der"]])}
    <h3>Pulos por vez</h3>${opcoes("pulos", [[0, "Nenhum"], [1, "1"], [3, "3"], [99, "Livre"]])}
    <h3>Quem acerta</h3>${opcoes("repete", [["passa", "Anda e passa a vez"], ["joga", "Anda e joga de novo"]])}
    <h3>Todos jogam</h3>${opcoes("todos", [["nunca", "Nunca"], ["as vezes", "Às vezes"], ["oficial", "Como no oficial"]])}
    <p class="peq">Todos os times disputam a mesma palavra ao mesmo tempo, e quem adivinhar primeiro anda. Sai no sorteio: mais ou menos 1 vez em 7, ou 1 em 3 como no tabuleiro oficial.</p>
  </section>
  <section class="bloco"><h3>Categorias</h3>
    <div class="ops">${Object.entries(CATS).map(([k, r]) => `<button data-a="cat" data-v="${k}" aria-pressed="${cfg.cats.includes(k)}">${r} (${sobra(k)})</button>`).join("")}</div>
    <p class="peq">${sobra()} de ${BARALHO.length} cartas ainda não saíram.</p>
    ${sobra() < BARALHO.length ? `<div class="ops"><button data-a="zerar">Reembaralhar tudo</button></div>` : ""}
  </section>
  <div class="fim"><button class="go" data-a="comecar">Começar partida</button></div>
</main>`,
      acoes: {
        voltar: () => Hub.abrir(),
        digitou(el) { cfg.times[el.dataset.i][el.dataset.c] = el.value; salvar(); },
        cor(b) {
          const t = cfg.times[b.dataset.i], usadas = cfg.times.map((x) => x.cor);
          for (let k = 1; k <= CORES.length; k++) {
            const c = (t.cor + k) % CORES.length;
            if (!usadas.includes(c)) { t.cor = c; break; }
          }
          salvar(); preparo();
        },
        poe() {
          const livre = CORES.findIndex((_, i) => !cfg.times.some((t) => t.cor === i));
          cfg.times.push({ nome: "", gente: "", cor: livre }); salvar(); preparo();
        },
        tira(b) { cfg.times.splice(b.dataset.i, 1); salvar(); preparo(); },
        op(b) {
          const v = b.dataset.v, k = b.dataset.k;
          cfg[k] = ["tempo", "pulos"].includes(k) ? +v : v;
          salvar(); preparo();
        },
        cat(b) {
          const v = b.dataset.v, tem = cfg.cats.includes(v);
          if (tem && cfg.cats.length === 1) return;
          cfg.cats = tem ? cfg.cats.filter((c) => c !== v) : [...cfg.cats, v];
          salvar(); preparo();
        },
        async zerar() {
          if (await confirmar("Reembaralhar tudo?", "As cartas que já saíram voltam para o baralho e podem aparecer de novo.", "Reembaralhar")) {
            mem.reembaralhar(); preparo();
          }
        },
        comecar: novaPartida,
      },
    });
  }

  function novaPartida() {
    Base.prepararSom();
    // historico guarda cada vez jogada (o resumo da vitória sai daqui).
    J = { id: `ia-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, inicio: Date.now(), times: JSON.parse(JSON.stringify(cfg.times)), rodada: 1, vez: 0,
      vezes: cfg.times.map(() => 0), pos: cfg.times.map(() => 0), casas: CASAS, vistas: [], historico: [], turno: null };
    novoTurno();
  }

  // ---------- turno ----------
  function novoTurno() {
    // No oficial, 19 das 52 casas são de "todos jogam". Aqui não há casa marcada: é sorteio.
    const chance = { nunca: 0, "as vezes": 1 / 7, oficial: 19 / 52 }[cfg.todos];
    const todos = J.historico.length > 0 && Math.random() < chance;
    J.turno = {
      fase: "passa", time: J.vez, todos, faces: faces(), face: null, letra: null, cat: null,
      modo: cfg.modo === "sorteio" ? sortear(["desenho", "mimica"]) : cfg.modo,
      tempo: cfg.tempo, resta: cfg.tempo * 1000, fim: null, pulos: cfg.pulos,
      varias: cfg.formato === "varias" && !todos, carta: null, vista: false, itens: [],
    };
    salvar(); mostrar();
  }

  function mostrar() {
    if (!J) return preparo();
    ({ passa, ver: antes, jogo, fim: resultado, dado: telaDado, venceu: vitoria })[J.turno.fase]();
  }

  const casca = (id, miolo, acoes, agua = "") => {
    const c = J.turno.todos ? { c: "#ffc629", e: "#f0a800", t: "#1f1a2e" } : CORES[J.times[J.turno.time].cor];
    tela({
      id, classe: "turno", fundo: c.c, estilo: `--cor:${c.c};--cor2:${c.e};--sobre:${c.t}`,
      html: `${agua}<main>${miolo}</main>`,
      acoes: { sair, ...acoes },
    });
  };
  const topo = (dir = "") => `<div class="topo"><button class="leve" data-a="sair">Encerrar</button><span>${dir}</span></div>`;

  async function sair() {
    if (J.turno.fim) pausar();
    if (!(await confirmar("Encerrar a partida?", "A partida fica sem vencedor. Os times ficam salvos para a próxima.", "Encerrar"))) return;
    // Palavra que o time já viu não volta.
    if (J.turno.carta && J.turno.fase === "jogo") mem.usar(J.turno.carta.id);
    J = null; salvar(); Base.telaAcesa(false); preparo();
  }

  function passa() {
    const t = J.turno, time = J.times[t.time], quem = daVez(time), saiu = !!t.letra;
    const artistas = J.times.map(daVez).filter(Boolean);
    const titulo = t.todos ? "Todos jogam!" : esc(nome(time));
    const linha = t.todos
      ? `${artistas.length ? esc(artistas.join(", ")) : "Uma pessoa de cada time"} ${t.modo === "mimica" ? "na mímica" : "no desenho"}, ao mesmo tempo. Quem adivinhar primeiro anda.`
      : quem ? `${esc(quem)} ${verbo(t.modo)}` : t.modo === "mimica" ? "Vez da mímica" : "Vez do desenho";
    casca("passa", `${topo(`Rodada ${J.rodada}`)}
      <div class="lance">${dadoLetras(t)}<div aria-live="polite"><h1>${titulo}</h1><p>${linha}</p><h2 id="saiu">${saiu ? NOMES[t.letra] : ""}</h2></div></div>
      ${mapa()}
      <div class="fim">${saiu
        ? `<p style="text-align:center">Só quem ${t.modo === "mimica" ? "faz a mímica" : "desenha"} pode olhar a tela.</p><button class="go" data-a="ver">Ver a palavra</button>`
        : `<button class="go" id="rola" data-a="letra">Sortear a categoria</button>`}</div>`,
      { letra: rolarLetra, ver() { t.carta = comprar(t.cat); t.fase = "ver"; salvar(); antes(); } });
  }

  async function rolarLetra() {
    const partida = J, t = J.turno;
    if (rolando || t.letra) return;
    rolando = true;
    // Salvo antes da animação: recarregar a página não dá outro sorteio.
    t.face = 1 + Math.floor(Math.random() * 6);
    t.letra = t.faces[t.face - 1];
    t.cat = catDaLetra(t.letra);
    salvar();
    document.getElementById("rola").disabled = true;
    // A face da frente mostrava "?"; ganha a letra dela com o dado já girando.
    setTimeout(() => {
      const f = document.querySelector("#dado .f1");
      if (f) { f.textContent = t.faces[0]; f.style.background = COR_CAT[t.faces[0]]; }
    }, 200);
    await Tabuleiro.rolar(t.face);
    rolando = false;
    if (J === partida && J.turno === t && document.getElementById("dado")) passa();
  }

  const cartao = () => {
    const t = J.turno;
    return `<button class="carta" data-a="olho" aria-live="polite">${t.vista
      ? `<span class="palavra">${esc(t.carta.w)}</span><span>${CATS[t.cat]}</span>`
      : `<h2>Palavra escondida</h2><span>Toque para ver de novo</span>`}</button>`;
  };
  const botaoPular = () => {
    const p = J.turno.pulos;
    return `<button class="sec" data-a="pular" ${p ? "" : "disabled style='opacity:.5'"}>Pular${p > 0 && p < 50 ? ` (${p})` : ""}</button>`;
  };

  function pular() {
    const t = J.turno;
    if (!t.pulos) return;
    // Pulada não conta como usada: volta ao baralho nas próximas partidas.
    t.itens.push({ id: t.carta.id, w: t.carta.w, cat: t.cat, r: "pulou" });
    if (t.pulos < 50) t.pulos--;
    proxima();
  }
  function proxima() {
    const t = J.turno;
    t.cat = catDaLetra(t.letra);
    t.carta = comprar(t.cat); t.vista = true;
    salvar(); mostrar();
  }

  function antes() {
    const t = J.turno;
    t.vista = true;
    casca("ver", `${topo(`${t.tempo} segundos`)}
      <div class="centro">${cartao()}</div>
      <div class="fim">${botaoPular()}<button class="go" data-a="ja">Começar o tempo</button></div>`,
      { pular, ja() {
        Base.prepararSom(); Base.telaAcesa(true);
        t.fase = "jogo"; t.vista = t.varias; t.fim = Date.now() + t.resta; bipe(660, 0.15);
        salvar(); jogo();
      } });
  }

  function pausar() {
    const t = J.turno;
    t.resta = Math.max(0, t.fim - Date.now()); t.fim = null; salvar(); jogo();
  }

  const segs = () => Math.ceil((J.turno.fim ? Math.max(0, J.turno.fim - Date.now()) : J.turno.resta) / 1000);
  const nivel = () => Math.max(0, (J.turno.fim ? J.turno.fim - Date.now() : J.turno.resta) / (J.turno.tempo * 1000));

  function jogo() {
    const t = J.turno, parado = !t.fim;
    casca("jogo", `${topo(`<button class="leve" data-a="pausa">${parado ? "Continuar" : "Pausar"}</button>`)}
      <div class="centro"><div class="num" id="seg" role="timer">${segs()}</div>${parado ? "<h2>Tempo pausado</h2>" : ""}${cartao()}</div>
      <div class="fim">${t.todos
        ? `<h3 style="text-align:center">Quem acertou?</h3><div class="ops" style="justify-content:center">${J.times.map((x, i) => `<button class="sec" style="background:#fff;color:${CORES[x.cor].t === "#fff" ? CORES[x.cor].c : "#1f1a2e"}" data-a="acertou" data-i="${i}">${esc(nome(x))}</button>`).join("")}</div>${botaoPular()}`
        : `<div class="fila">${botaoPular()}<button class="go" data-a="acertou" data-i="${t.time}">Acertou</button></div>`}</div>`,
      {
        pular, pausa() { if (t.fim) pausar(); else { t.fim = Date.now() + t.resta; salvar(); jogo(); } },
        olho() { t.vista = !t.vista; salvar(); jogo(); },
        acertou(b) {
          registrar(+b.dataset.i); bipe(880, 0.1); bipe(1320, 0.16, 0.1);
          t.varias ? proxima() : encerrar();
        },
      }, `<div class="agua" id="agua" style="transform:scaleY(${nivel()})"></div>`);
  }

  // quem = índice do time que acertou, ou null
  function registrar(quem) {
    const t = J.turno;
    mem.usar(t.carta.id);
    t.itens.push({ id: t.carta.id, w: t.carta.w, cat: t.cat, r: quem === null ? "tempo" : "acertou", quem });
  }
  function encerrar() {
    const t = J.turno;
    t.resta = t.fim ? Math.max(0, t.fim - Date.now()) : t.resta; t.fim = null; t.fase = "fim"; t.carta = null;
    Base.telaAcesa(false); salvar(); resultado();
  }

  let ultimo = 0;
  setInterval(() => {
    const t = J?.turno;
    if (!t || t.fase !== "jogo" || !t.fim) return;
    if (t.fim <= Date.now()) {
      registrar(null); t.acabou = true;
      [0, 0.22, 0.44].forEach((q) => bipe(300, 0.18, q)); vibrar([300, 120, 300]);
      if (document.getElementById("dlg").open) document.getElementById("dlg").close("nao");
      return encerrar();
    }
    const s = segs(), el = document.getElementById("seg");
    if (!el) return;
    if (s !== ultimo) { ultimo = s; el.textContent = s; if (s <= 10) bipe(s <= 3 ? 1040 : 780, 0.06); }
    document.getElementById("agua").style.transform = `scaleY(${nivel()})`;
  }, 200);

  function resultado() {
    const t = J.turno, prox = J.times[(J.vez + 1) % J.times.length];
    const ganhou = t.itens.filter((i) => i.r === "acertou").length;
    const linha = (it, i) => it.r === "pulou"
      ? `<div class="res"><strong>${esc(it.w)}</strong><span>Pulou</span></div>`
      : `<div class="res"><strong>${esc(it.w)}</strong><div class="ops">${(t.todos ? J.times.map((x, k) => [k, nome(x)]) : [[t.time, "Acertou"]])
          .concat([["", t.todos ? "Ninguém" : "Não"]])
          .map(([v, r]) => `<button data-a="muda" data-i="${i}" data-v="${v}" aria-pressed="${it.r === "acertou" ? v === it.quem : v === ""}">${esc(r)}</button>`).join("")}</div></div>`;
    casca("fim", `${topo(`Rodada ${J.rodada}`)}
      <div class="centro"><h1>${t.acabou ? "Acabou o tempo" : ganhou ? "Acertou!" : "Não valeu"}</h1>
        <div class="bloco" style="color:var(--tinta);text-align:left">${t.itens.map(linha).join("")}</div>
        <p>Marcou errado? Corrija aqui.</p></div>
      <div class="fim"><button class="go" data-a="segue">${ganhou ? "Ir para o dado" : `Passar para ${esc(nome(prox))}`}</button></div>`,
      {
        muda(b) {
          const it = t.itens[b.dataset.i];
          if (b.dataset.v === "") { it.r = "tempo"; it.quem = null; } else { it.r = "acertou"; it.quem = +b.dataset.v; }
          salvar(); resultado();
        },
        segue() {
          const jogaram = t.todos ? J.times.map((_, i) => i) : [t.time];
          J.historico.push({ rodada: J.rodada, time: t.time, todos: t.todos, modo: t.modo, itens: t.itens, usou: t.varias ? null : t.tempo * 1000 - t.resta,
            desenhistas: Object.fromEntries(jogaram.map((i) => [i, daVez(J.times[i])])) });
          jogaram.forEach((i) => J.vezes[i]++);
          // Um lance de dado por palavra acertada.
          t.rolagens = t.itens.filter((i) => i.r === "acertou").map((i) => i.quem);
          if (!t.rolagens.length) return passarVez(false);
          t.fase = "dado"; t.lance = null; salvar(); telaDado();
        },
      });
  }

  function passarVez(acertou) {
    if (!(acertou && cfg.repete === "joga" && !J.turno.todos)) {
      J.vez++;
      if (J.vez >= J.times.length) { J.vez = 0; J.rodada++; }
    }
    novoTurno();
  }

  // ---------- dado e chegada ----------
  function telaDado() {
    const t = J.turno, l = t.lance, i = t.rolagens.length ? t.rolagens[0] : l.time;
    const repete = cfg.repete === "joga" && !t.todos, prox = J.times[repete ? J.vez : (J.vez + 1) % J.times.length];
    const c = CORES[J.times[i].cor];
    tela({
      id: "dado", classe: "turno", fundo: c.c, estilo: `--cor:${c.c};--cor2:${c.e};--sobre:${c.t}`,
      html: `<main>${topo(`Rodada ${J.rodada}`)}
        <div class="lance">${Tabuleiro.dado(l?.v || 1)}<div aria-live="polite"><h1 id="saiu">${l ? `Saiu ${l.v}` : esc(nome(J.times[i]))}</h1>
          <p id="caiu">${l ? `${esc(nome(J.times[l.time]))}: ${casaDe(l.time)}` : "Role para andar no tabuleiro"}</p></div></div>
        ${mapa()}
        <div class="fim">${t.rolagens.length
          ? `<button class="go" id="rola" data-a="rolar">${l ? "Rolar de novo" : "Rolar o dado"}${t.rolagens.length > 1 ? ` (faltam ${t.rolagens.length})` : ""}</button>`
          : `<button class="go" data-a="segue">${repete ? `${esc(nome(prox))} joga de novo` : `Passar para ${esc(nome(prox))}`}</button>`}</div></main>`,
      acoes: { sair, rolar, segue: () => passarVez(true) },
    });
  }

  async function rolar() {
    if (rolando) return;
    rolando = true;
    const partida = J, t = J.turno, i = t.rolagens.shift(), v = 1 + Math.floor(Math.random() * 6), antes = [...J.pos];
    // O resultado é salvo antes da animação: recarregar a página não dá outro lance.
    J.pos[i] = Math.min(FIM(), antes[i] + v);
    t.lance = { v, time: i };
    if (J.pos[i] === FIM()) { t.fase = "venceu"; t.vencedor = i; }
    salvar();
    const viva = () => J === partida && !!document.getElementById("dado");
    document.getElementById("rola").disabled = true;
    document.getElementById("saiu").textContent = "Rolando...";
    document.getElementById("caiu").textContent = "";
    await Tabuleiro.rolar(v);
    if (viva()) {
      document.getElementById("saiu").textContent = `Saiu ${v}`;
      await Tabuleiro.andar(i, antes, J.pos[i], FIM() + 1, viva);
    }
    rolando = false;
    if (viva()) mostrar();
  }

  function vitoria() {
    const i = J.turno.vencedor, c = CORES[J.times[i].cor];
    const acertos = J.times.map((_, k) => J.historico.flatMap((h) => h.itens).filter((x) => x.r === "acertou" && x.quem === k).length);
    const ordem = J.times.map((_, k) => k).sort((a, b) => J.pos[b] - J.pos[a]);
    [523, 659, 784, 1047].forEach((f, k) => bipe(f, 0.22, k * 0.14));
    const sairDaqui = () => { J = null; salvar(); };
    tela({
      id: "venceu", classe: "turno", fundo: c.c, estilo: `--cor:${c.c};--cor2:${c.e};--sobre:${c.t}`,
      html: `${Tabuleiro.confete()}
        <main><div class="centro" style="flex:none;padding-top:24px"><h1>${esc(nome(J.times[i]))} venceu!</h1><p>${esc(gente(J.times[i]).join(", "))}</p></div>
        ${mapa()}
        <div class="bloco">${ordem.map((k) => `<div class="res" style="color:var(--tinta)"><strong>${esc(nome(J.times[k]))}</strong><span>${acertos[k]} ${acertos[k] === 1 ? "acerto" : "acertos"}, ${casaDe(k)}</span></div>`).join("")}</div>
        <div class="fim"><button class="go" data-a="revanche">Revanche</button><button class="sec" data-a="inicio">Voltar aos jogos</button></div></main>`,
      acoes: { revanche() { sairDaqui(); novaPartida(); }, inicio() { sairDaqui(); Hub.abrir(); } },
    });
  }

  // Se a página fechou no meio do tempo, volta pausada em vez de perder a vez.
  if (J?.turno?.fim) { J.turno.resta = Math.max(1000, J.turno.fim - Date.now()); J.turno.fim = null; }
  return { abrir: mostrar, sobra: () => sobra(), emAndamento: () => !!J, aoMudarBaralho: mem.aoMudar,
    estado: () => ({ partida: J, cfg }), restaurar(d) { if (!J && d?.partida) { Object.assign(cfg, d.cfg); J = completar(d.partida); } } };
})();
