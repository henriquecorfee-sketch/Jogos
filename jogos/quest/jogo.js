// Quest: aposte uma ficha de 1 a 5 antes de ouvir a pergunta; acertou, o peão anda esse tanto.
const Quest = (() => {
  const { esc, ler, gravar, tela, confirmar, bipe, vibrar, sortear, CORES } = Base;
  const TEMAS = {
    S: { n: "Sociedade", c: "#7b3fc4", t: "#fff" }, A: { n: "Artes e Entretenimento", c: "#d93622", t: "#fff" }, V: { n: "Variedades", c: "#80631a", t: "#fff" },
    C: { n: "Ciência e Tecnologia", c: "#1b78b8", t: "#fff" }, M: { n: "Mundo", c: "#ffb01f", t: "#1f1a2e" }, E: { n: "Esportes", c: "#23803a", t: "#fff" },
  };
  const LETRAS = Object.keys(TEMAS), FICHAS = [1, 2, 3, 4, 5], MAX = 6;
  const TAMANHOS = { 25: "Curta", 35: "Média", 50: "Longa" };

  // ---------- perguntas ----------
  const BARALHO = window.CARTAS_QT.flatMap((p) => Object.entries(p.temas).flatMap(([t, x]) => x.trim().split("\n").map((l) => {
    const [q, r] = l.split(" = ");
    return { id: q.toLowerCase(), t, q, r };
  })));
  const mem = Base.memoria("qt");
  Nuvem.ligar("qt", mem);
  const sobra = () => BARALHO.filter((c) => !mem.quando(c.id)).length;
  function comprar(t) {
    const fora = new Set(J.vistas), doTema = BARALHO.filter((c) => c.t === t);
    let op = doTema.filter((c) => !mem.quando(c.id) && !fora.has(c.id));
    if (!op.length) {
      const resto = doTema.filter((c) => !fora.has(c.id));
      op = (resto.length ? resto : [...doTema]).sort((a, b) => mem.quando(a.id) - mem.quando(b.id)).slice(0, 20);
    }
    const c = sortear(op);
    J.vistas.push(c.id); mem.usar(c.id);
    return c;
  }

  // ---------- estado ----------
  const cfg = Object.assign({ casas: 25, jog: [{ nome: "", cor: 0 }, { nome: "", cor: 1 }] }, ler("qt.cfg", {}));
  let J = ler("qt.partida", null);
  let escolha = null; // ficha tocada e ainda não confirmada; não fica salva
  const salvar = () => { gravar("qt.cfg", cfg); gravar("qt.partida", J); };
  const nomeDe = (j) => j.nome.trim() || CORES[j.cor].n;
  const nm = (i) => esc(nomeDe(J.jog[i]));
  const FIM = () => J.casas + 1;
  const final = () => J.pos[J.vez] === FIM();
  const leitor = () => (J.vez + 1) % J.jog.length;
  const casas = (n) => `${n} ${n === 1 ? "casa" : "casas"}`;
  let ultimoToque = 0;
  const cedo = () => { const n = Date.now(); if (n - ultimoToque < 400) return true; ultimoToque = n; return false; };

  // Cada grupo de 6 casas traz os 6 temas; de 5 em 5, a casa tem dois.
  function trilha(n) {
    const t = [];
    while (t.length < n) {
      const g = LETRAS.map((l) => [Math.random(), l]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
      if (g[0] === t[t.length - 1]?.[0]) g.push(g.shift());
      t.push(...g);
    }
    return t.slice(0, n).map((l, i) => ((i + 1) % 5 ? l : l + sortear(LETRAS.filter((x) => x !== l))));
  }
  const mapa = (pos = J.pos) => `<div class="mapa">${Tabuleiro.desenhar(J.casas, J.jog.map((j) => ({ nome: nomeDe(j), cor: CORES[j.cor].c })), pos, [], J.trilha.map((x) => [...x].map((l) => ({ l, ...TEMAS[l] }))))}</div>`;
  const etiqueta = (t) => `<span class="qtt" style="background:${TEMAS[t].c};color:${TEMAS[t].t}">${TEMAS[t].n}</span>`;

  // ---------- preparo ----------
  function preparo() {
    const n = cfg.jog.length;
    tela({
      id: "qt-preparo",
      html: `<main>
  <div class="topo"><button class="leve" data-a="voltar">Voltar</button></div>
  <h1>Quest</h1>
  <section class="bloco"><h2>Quem joga</h2>
    <p class="peq">De 2 a ${MAX} peões, na ordem da roda. Cada peão pode ser uma pessoa, uma dupla ou um time.</p>
    ${cfg.jog.map((j, i) => `<div class="time" style="--c:${CORES[j.cor].c}"><button class="cor" data-a="cor" data-i="${i}" aria-label="Trocar a cor: ${CORES[j.cor].n}"></button>
      <input class="nome" id="qtn${i}" data-i="${i}" maxlength="16" autocomplete="off" aria-label="Nome do peão ${i + 1}" placeholder="${CORES[j.cor].n}" value="${esc(j.nome)}"><button class="x" data-a="tira" data-i="${i}" aria-label="Tirar ${esc(nomeDe(j))}" ${n > 2 ? "" : "disabled"}>×</button></div>`).join("")}
    ${n < MAX ? `<div class="ops"><button data-a="mais">+ Adicionar peão</button></div>` : ""}
    <h3>Tamanho da trilha</h3>
    <div class="ops">${Object.entries(TAMANHOS).map(([k, t]) => `<button data-a="casas" data-v="${k}" aria-pressed="${cfg.casas === +k}">${t}, ${k} casas</button>`).join("")}</div></section>
  <section class="bloco"><h2>Como joga</h2>
    <ol class="regras">
      <li>A cor da casa manda no tema da pergunta. No Início, você escolhe.</li>
      <li>Antes de ouvir a pergunta, aposte em segredo uma ficha de 1 a 5.</li>
      <li>Quem está à esquerda pega o celular e lê a pergunta em voz alta.</li>
      <li><strong>Acertou:</strong> a ficha aparece e o peão anda esse número.</li>
      <li><strong>Errou:</strong> o peão fica, a ficha se perde, e a próxima pergunta é do mesmo tema.</li>
      <li>No Fim, os outros escolhem o tema da pergunta decisiva. Acertou, venceu.</li>
    </ol>
    <details><summary>Fichas e temas</summary><ul class="regras">
      <li>Cada ficha só volta quando as 5 forem usadas. Guarde o 5 para o tema que você domina.</li>
      <li>Na casa de duas cores, você escolhe um dos dois temas.</li>
      <li>Passou do Fim? O peão para nele.</li>
      <li>Resposta quase certa? O grupo decide.</li></ul>
      <div class="qtl">${LETRAS.map(etiqueta).join("")}</div></details>
    <p class="peq">${sobra()} de ${BARALHO.length} perguntas ainda não saíram.</p>
    ${sobra() < BARALHO.length ? `<div class="ops"><button data-a="zerar">Reembaralhar tudo</button></div>` : ""}
  </section>
  <div class="fim"><button class="go" data-a="comecar">Começar partida</button></div>
</main>`,
      acoes: {
        voltar: () => Hub.abrir(),
        digitou(el) { cfg.jog[+el.dataset.i].nome = el.value; salvar(); },
        mais() { cfg.jog.push({ nome: "", cor: CORES.findIndex((_, c) => !cfg.jog.some((j) => j.cor === c)) }); salvar(); preparo(); },
        tira(b) { cfg.jog.splice(+b.dataset.i, 1); salvar(); preparo(); },
        cor(b) {
          const j = cfg.jog[+b.dataset.i], usadas = cfg.jog.map((x) => x.cor);
          if (usadas.length === CORES.length) return;
          do j.cor = (j.cor + 1) % CORES.length; while (usadas.includes(j.cor));
          salvar(); preparo();
        },
        casas(b) { cfg.casas = +b.dataset.v; salvar(); preparo(); },
        async zerar() {
          if (await confirmar("Reembaralhar tudo?", "As perguntas que já saíram voltam para o baralho e podem aparecer de novo.", "Reembaralhar")) { mem.reembaralhar(); preparo(); }
        },
        comecar: () => novaPartida(JSON.parse(JSON.stringify(cfg.jog)), cfg.casas, 0),
      },
    });
  }
  function novaPartida(jog, n, comeca) {
    Base.prepararSom(); Base.telaAcesa(true);
    J = { jog, casas: n, trilha: trilha(n), comeca, vez: comeca, pos: jog.map(() => 0), fichas: jog.map(() => [...FICHAS]), preso: jog.map(() => null), vistas: [], feitas: 0 };
    novaVez();
  }
  function novaVez() {
    escolha = null;
    Object.assign(J, { fase: "aposta", ficha: null, perg: null, abriu: false, ganho: null, volta: null });
    const op = opcoes(); J.tema = op.length === 1 ? op[0] : null;
    salvar(); mostrar();
  }
  const opcoes = () => (final() ? LETRAS : J.preso[J.vez] ? [J.preso[J.vez]] : J.pos[J.vez] === 0 ? LETRAS : [...J.trilha[J.pos[J.vez] - 1]]);

  // ---------- partida ----------
  function mostrar() { if (!J) return preparo(); ({ aposta, passa, pergunta, resultado, venceu })[J.fase](); }
  function casca(id, miolo, acoes, extra = "") {
    const c = CORES[J.jog[J.vez].cor];
    tela({ id, classe: "turno", fundo: c.c, estilo: `--cor:${c.c};--cor2:${c.e};--sobre:${c.t}`, html: `${extra}<main class="cn">${miolo}</main>`, acoes: { sair, ...acoes } });
  }
  async function sair() {
    if (!(await confirmar("Encerrar a partida?", "O tabuleiro desta partida será perdido.", "Encerrar"))) return;
    J = null; salvar(); Base.telaAcesa(false); preparo();
  }
  const topo = (dir = "") => `<div class="topo"><button class="leve" data-a="sair">Encerrar</button>${dir}</div>`;
  const falta = () => { const n = FIM() - J.pos[J.vez]; return n === 0 ? "no Fim" : `${n === 1 ? "falta" : "faltam"} ${casas(n)}`; };

  function aposta() {
    const f = final(), op = opcoes(), livres = J.fichas[J.vez];
    const recado = f ? "Pergunta decisiva! Os outros escolhem o tema, em comum acordo." : J.preso[J.vez] ? "Você errou na última vez: o tema continua o mesmo." : op.length === 6 ? "Escolha o tema que quiser." : op.length === 2 ? "Casa de duas cores: escolha um dos temas." : "";
    casca("qt-aposta", `${topo(`<span class="qtv"><strong>Vez de ${nm(J.vez)}</strong> ${falta()}</span>`)}
      ${mapa()}
      ${recado ? `<p class="centro-t recado">${recado}</p>` : ""}
      <div class="qtl">${op.length === 1 ? etiqueta(op[0]) : op.map((t) => `<button class="qtt" data-a="tema" data-t="${t}" aria-pressed="${J.tema === t}" style="background:${TEMAS[t].c};color:${TEMAS[t].t}">${TEMAS[t].n}</button>`).join("")}</div>
      <div class="fim">${f ? "" : `<p class="centro-t">Aposte uma ficha, sem mostrar a ninguém:</p>
        <div class="qtf">${FICHAS.map((n) => `<button data-a="ficha" data-n="${n}" aria-label="Ficha ${n}${livres.includes(n) ? "" : ", já usada"}" aria-pressed="${escolha === n}" ${livres.includes(n) ? "" : "disabled"}>${n}</button>`).join("")}</div>`}
        <button class="go" data-a="vai" ${J.tema && (f || escolha) ? "" : "disabled"}>${f ? "Sortear a pergunta" : "Apostar e esconder"}</button></div>`,
      {
        tema(b) { J.tema = b.dataset.t; salvar(); aposta(); },
        ficha(b) { escolha = +b.dataset.n; aposta(); },
        vai() {
          if (cedo() || !J.tema) return;
          J.ficha = f ? 0 : escolha; escolha = null; J.fase = "passa"; salvar(); passa();
        },
      });
  }
  function passa() {
    const l = nm(leitor());
    casca("qt-passa", `${topo(`<button class="leve" data-a="volta">Mudar</button>`)}
      <div class="centro"><p>${J.ficha ? "Ficha apostada e escondida." : `${nm(J.vez)} responde para vencer.`}</p><h1>Passe o celular para ${l}</h1><p>${l} lê a pergunta em voz alta. ${nm(J.vez)} responde sem olhar a tela.</p>
        <div class="qtl">${etiqueta(J.tema)}</div></div>
      <div class="fim"><button class="go" data-a="vai">Ver a pergunta</button></div>`,
      {
        volta() { if (cedo()) return; J.fase = "aposta"; J.ficha = null; salvar(); aposta(); },
        vai() { if (cedo()) return; J.perg = comprar(J.tema); J.fase = "pergunta"; salvar(); pergunta(); },
      });
  }
  function pergunta() {
    casca("qt-pergunta", `${topo(J.abriu ? "" : `<button class="leve" data-a="troca">Trocar a pergunta</button>`)}
      <div class="centro"><div class="qtl">${etiqueta(J.tema)}</div><p>${nm(leitor())} lê, ${nm(J.vez)} responde${J.ficha ? "" : " para vencer"}</p>
        <div class="carta pergunta"><span class="palavra">${esc(J.perg.q)}</span></div>
        <div role="status">${J.abriu ? `<div class="resposta qtr"><strong>${esc(J.perg.r)}</strong></div>` : ""}</div></div>
      <div class="fim">${J.abriu ? `<div class="fila"><button class="sec" data-a="errou">Errou</button><button class="go" data-a="acertou">Acertou</button></div>` : `<button class="go" data-a="abre">Já respondeu: ver a resposta</button>`}</div>`,
      {
        troca() { if (cedo()) return; J.perg = comprar(J.tema); salvar(); pergunta(); },
        abre() { if (cedo()) return; J.abriu = true; salvar(); pergunta(); },
        acertou() { if (!cedo()) resolver(true); }, errou() { if (!cedo()) resolver(false); },
      });
  }

  function resolver(certo) {
    const v = J.vez, era = final();
    J.volta = null; J.volta = JSON.stringify(J);
    J.antes = [...J.pos]; J.ganho = certo; J.feitas++;
    if (!era) {
      J.fichas[v] = J.fichas[v].filter((n) => n !== J.ficha);
      J.renovou = !J.fichas[v].length;
      if (J.renovou) J.fichas[v] = [...FICHAS];
      J.preso[v] = certo ? null : J.tema;
      if (certo) J.pos[v] = Math.min(FIM(), J.pos[v] + J.ficha);
    } else J.renovou = false;
    J.fase = era && certo ? "venceu" : "resultado";
    salvar();
    if (J.fase === "venceu") return venceu();
    resultado(true);
  }
  function corrige() { if (cedo()) return; J = JSON.parse(J.volta); salvar(); mostrar(); }

  async function resultado(novo = false) {
    const v = J.vez, anda = novo && J.ganho, era = !J.ficha, chegou = J.pos[v] === FIM();
    casca("qt-resultado", `${topo(`<button class="leve" data-a="corrige">Corrigir</button>`)}
      <div class="qtg">${era ? "" : `<b class="qtb">${J.ficha}</b>`}<div role="status"><h1>${J.ganho ? "Acertou!" : "Errou"}</h1>
        <p>${era ? `${nm(v)} continua no Fim e tenta de novo na próxima vez.` : J.ganho ? `${nm(v)} apostou ${J.ficha} e ${chegou ? "chegou ao Fim!" : `anda ${casas(J.ficha)}.`}` : `${nm(v)} tinha apostado ${J.ficha} e perde a ficha. Na próxima vez, o tema é o mesmo.`}</p></div></div>
      ${mapa(anda ? J.antes : J.pos)}
      <p class="centro-t recado">${chegou && !era ? "Na próxima vez, os outros escolhem o tema da pergunta decisiva." : J.renovou ? `${nm(v)} usou as 5 fichas e recebe todas de volta.` : era ? "" : `Fichas que ainda tem: ${J.fichas[v].join(", ")}.`}</p>
      <div class="fim"><button class="go" data-a="segue">Vez de ${nm(leitor())}</button></div>`,
      { corrige, segue() { if (cedo()) return; J.vez = leitor(); novaVez(); } });
    if (!novo) return;
    if (!J.ganho) { bipe(320, 0.15); bipe(220, 0.35, 0.15); vibrar(200); return; }
    bipe(660, 0.12); bipe(880, 0.2, 0.12);
    const svg = document.querySelector(".tab");
    await Tabuleiro.andar(v, J.antes, J.pos[v], FIM() + 1, () => svg.isConnected);
  }

  function venceu() {
    [523, 659, 784, 1047].forEach((f, k) => bipe(f, 0.22, k * 0.14));
    casca("qt-venceu", `<div class="topo"><button class="leve" data-a="corrige">Corrigir</button></div><div class="centro"><h1>${nm(J.vez)} venceu!</h1><p>${J.feitas} perguntas na partida.</p>${mapa()}</div>
      <div class="fim"><button class="go" data-a="revanche">Jogar de novo</button><button class="sec" data-a="inicio">Voltar aos jogos</button></div>`,
      {
        corrige,
        revanche() { if (!cedo()) novaPartida(J.jog, J.casas, (J.comeca + 1) % J.jog.length); },
        inicio() { J = null; salvar(); Base.telaAcesa(false); Hub.abrir(); },
      }, Tabuleiro.confete());
  }

  return { abrir: mostrar, sobra, emAndamento: () => !!J, aoMudarBaralho: mem.aoMudar,
    estado: () => ({ partida: J, cfg }), restaurar(d) { if (!J && d?.partida) { Object.assign(cfg, d.cfg); J = d.partida; } } };
})();
