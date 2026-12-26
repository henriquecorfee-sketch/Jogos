// Codenames: o celular da mesa mostra o tabuleiro. A carta-chave sai de um código de 4 números,
// então o espião mestre a vê no próprio celular sem conexão entre os aparelhos.
const Codenames = (() => {
  const { esc, ler, gravar, tela, confirmar, bipe, vibrar, CORES } = Base;
  const TIMES = { V: CORES[1], A: CORES[0] };
  const outro = (t) => (t === "V" ? "A" : "V");
  const LIVRE = 99; // pista sem limite de palpites

  // ---------- baralho ----------
  const BARALHO = window.PALAVRAS_CN.flatMap((p) => p.cartas.split(",")).map((s) => ({ id: s.trim().toLowerCase(), w: s.trim() }));
  const mem = Base.memoria("cn");
  Nuvem.ligar("cn", mem);
  const sobra = () => BARALHO.filter((c) => !mem.quando(c.id)).length;
  const embaralhar = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // 25 inéditas. Se faltar, completa com as que saíram há mais tempo.
  function sortearGrade() {
    const novas = embaralhar(BARALHO.filter((c) => !mem.quando(c.id)));
    const velhas = BARALHO.filter((c) => mem.quando(c.id)).sort((a, b) => mem.quando(a.id) - mem.quando(b.id));
    return embaralhar([...novas, ...velhas].slice(0, 25));
  }

  // ---------- carta-chave ----------
  // O mesmo código dá a mesma chave em qualquer aparelho. Não mude esta conta: aparelhos com versões diferentes discordariam.
  function chaveDe(codigo) {
    let s = Math.imul(codigo, 2654435761) >>> 0;
    const r = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const comeca = r() < 0.5 ? "V" : "A";
    const lista = [...Array(9).fill(comeca), ...Array(8).fill(outro(comeca)), ...Array(7).fill("N"), "X"];
    return { comeca, mapa: embaralhar(lista, r) };
  }
  const SINAL = { V: "V", A: "A", N: "", X: "✕" };
  const NOME = { V: "agente vermelho", A: "agente azul", N: "civil", X: "assassino" };
  const LEGENDA = `<div class="legenda"><span><i class="cV">V</i>Vermelho</span><span><i class="cA">A</i>Azul</span><span><i class="cN"></i>Civil</span><span><i class="cX">✕</i>Assassino</span></div>`;

  // ---------- estado ----------
  const cfg = Object.assign({ modo: "times" }, ler("cn.cfg", {}));
  let J = ler("cn.partida", null);
  let espiando = false; // chave aberta no celular da mesa
  const salvar = () => { gravar("cn.cfg", cfg); gravar("cn.partida", J); };
  const mapa = () => chaveDe(J.codigo).mapa;
  const faltam = (t) => mapa().filter((c, i) => c === t && !J.abertas.includes(i)).length;
  const coop = () => J.modo === "coop";
  const tam = (w) => (w.length > 7 ? " g2" : w.length > 6 ? " g1" : "");

  // ---------- preparo ----------
  function preparo(erro = "") {
    tela({
      id: "cn-preparo",
      html: `<main>
  <div class="topo"><button class="leve" data-a="voltar">Voltar</button></div>
  <h1>Codenames</h1>
  <section class="bloco"><h2>Nova partida</h2>
    <div class="ops"><button data-a="modo" data-v="times" aria-pressed="${cfg.modo === "times"}">Dois times</button><button data-a="modo" data-v="coop" aria-pressed="${cfg.modo === "coop"}">Juntos contra o app</button></div>
    <p class="peq">${cfg.modo === "times"
      ? "Dividam-se em Vermelho e Azul e escolham um espião mestre em cada time. Em 3 pessoas, dois são espiões e a terceira adivinha para os dois."
      : "Para 2 pessoas ou um time só: um é o espião mestre, os outros adivinham. Ao fim de cada vez, o app cobre uma palavra do adversário."}</p>
    <button class="go" data-a="comecar">Montar o tabuleiro</button>
  </section>
  <section class="bloco"><h2>Sou espião mestre</h2>
    <p class="peq">Digite o código que aparece no celular da mesa para ver a chave aqui, no seu.</p>
    <form data-f="ver" class="fila"><input class="cod" id="cnc" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" aria-label="Código da chave" placeholder="0000"><button class="sec escuro">Ver a chave</button></form>
    <p class="peq erro" role="alert">${erro}</p>
  </section>
  <section class="bloco"><h2>Como joga</h2>
    <ul class="regras">
      <li>O espião mestre diz uma palavra e um número: "Árvore, 2". O número é quantas palavras do tabuleiro têm a ver com a pista.</li>
      <li>O time toca nas palavras que acha que são suas. Precisa dar ao menos 1 palpite e pode dar até o número mais 1.</li>
      <li>Civil ou agente adversário encerra a vez. Assassino faz perder na hora.</li>
      <li>Vence quem achar primeiro todos os seus agentes.</li>
    </ul>
    <details><summary>O que o espião não pode</summary><ul class="regras">
      <li>Dizer palavra que está no tabuleiro, parte dela ou da mesma família.</li>
      <li>Falar da posição, do número de letras ou da letra inicial.</li>
      <li>Usar gestos, caretas ou o tom de voz.</li>
      <li>Usar outro idioma, a menos que o grupo combine.</li></ul></details>
    <p class="peq">${sobra()} de ${BARALHO.length} palavras ainda não saíram.</p>
    ${sobra() < BARALHO.length ? `<div class="ops"><button data-a="zerar">Reembaralhar tudo</button></div>` : ""}
  </section>
</main>`,
      acoes: {
        voltar: () => Hub.abrir(),
        modo(b) { cfg.modo = b.dataset.v; salvar(); preparo(); },
        ver() {
          const v = document.getElementById("cnc").value.trim();
          if (/^[1-9]\d{3}$/.test(v)) return soChave(+v);
          preparo("O código tem 4 números e não começa com zero.");
        },
        async zerar() {
          if (await confirmar("Reembaralhar tudo?", "As palavras que já saíram voltam para o baralho e podem aparecer de novo.", "Reembaralhar")) { mem.reembaralhar(); preparo(); }
        },
        comecar: () => novaPartida({ V: 0, A: 0 }),
      },
    });
  }
  // Celular do espião: só as cores, como a carta-chave de verdade.
  function soChave(codigo) {
    const { comeca, mapa } = chaveDe(codigo), t = TIMES[comeca];
    Base.telaAcesa(true);
    tela({
      id: "cn-chave", classe: "turno", fundo: "#1f1a2e", estilo: "--cor:#1f1a2e;--cor2:#1f1a2e;--sobre:#fff",
      html: `<main class="cn"><div class="topo"><button class="leve" data-a="fechar">Fechar a chave</button><span>Código ${codigo}</span></div>
        <div class="centro" style="flex:none;gap:6px"><h1>Chave secreta</h1><p>O ${t.n} começa e tem 9 agentes.</p></div>
        <div class="grade chave">${mapa.map((c, i) => `<div class="cel c${c}" role="img" aria-label="Linha ${Math.floor(i / 5) + 1}, coluna ${i % 5 + 1}: ${NOME[c]}">${SINAL[c]}</div>`).join("")}</div>
        ${LEGENDA}
        <p class="centro-t">Segure o celular na mesma posição do celular da mesa: a linha de cima aqui é a de cima lá.</p></main>`,
      acoes: { fechar() { Base.telaAcesa(false); preparo(); } },
    });
  }

  function novaPartida(vitorias) {
    Base.prepararSom(); Base.telaAcesa(true);
    const codigo = 1000 + Math.floor(Math.random() * 9000), { comeca } = chaveDe(codigo);
    J = { modo: cfg.modo, codigo, palavras: sortearGrade(), abertas: [], comeca, vez: comeca, fase: "chave", pista: { w: "", n: 1 }, palpites: 0,
      sel: null, historico: [], msg: "", venc: null, motivo: "", vitorias };
    espiando = false; salvar(); mostrar();
  }

  // ---------- partida ----------
  function mostrar() { if (!J) return preparo(); if (espiando) return espiar(); ({ chave, pista, palpite, venceu })[J.fase](); }
  function casca(id, miolo, acoes, extra = "", cor = J.vez) {
    const c = TIMES[cor];
    tela({ id, classe: "turno", fundo: c.c, estilo: `--cor:${c.c};--cor2:${c.e};--sobre:${c.t}`, html: `${extra}<main class="cn">${miolo}</main>`, acoes: { sair, chave: pedirChave, ...acoes } });
  }
  async function sair() {
    if (!(await confirmar("Encerrar a partida?", "Este tabuleiro e a chave dele serão descartados.", "Encerrar"))) return;
    J = null; espiando = false; salvar(); Base.telaAcesa(false); preparo();
  }
  async function pedirChave() {
    if (!(await confirmar("Você é espião mestre?", "A chave mostra a cor de todas as palavras. Vire o celular para os agentes não verem.", "Ver a chave"))) return;
    espiando = true; espiar();
  }
  const topo = (chave = true) => `<div class="topo"><button class="leve" data-a="sair">Encerrar</button>${chave ? `<button class="leve" data-a="chave">Chave ${J.codigo}</button>` : ""}</div>`;
  const placar = () => `<div class="duelo">${["V", "A"].map((t) => `<div class="${J.vez === t && J.fase !== "venceu" ? "ativo" : ""}"><b style="background:${TIMES[t].c}">${faltam(t)}</b><span>${TIMES[t].n}${coop() && t !== J.comeca ? " (app)" : ""}<small>${faltam(t) === 1 ? "falta 1" : `faltam ${faltam(t)}`}</small></span></div>`).join("")}</div>`;
  // modo: "ver" mostra só as reveladas; "tocar" deixa escolher; "tudo" mostra todas as cores.
  function grade(modo) {
    const m = mapa();
    return `<div class="grade">${J.palavras.map((p, i) => {
      const aberta = J.abertas.includes(i), cor = aberta || modo === "tudo";
      const classe = `cel${tam(p.w)}${cor ? ` c${m[i]}` : ""}${aberta ? " aberta" : ""}${modo === "tocar" && J.sel === i ? " sel" : ""}`;
      const rotulo = cor ? ` aria-label="${esc(p.w)}, ${NOME[m[i]]}${aberta ? ", já revelada" : ""}"` : "";
      return modo === "tocar" && !aberta ? `<button class="${classe}" data-a="toca" data-i="${i}" aria-pressed="${J.sel === i}">${esc(p.w)}</button>`
        : `<div class="${classe}"${cor ? ` role="img"${rotulo}` : ""}>${esc(p.w)}${cor && m[i] === "X" ? "<em>✕</em>" : ""}</div>`;
    }).join("")}</div>`;
  }

  function espiar() {
    tela({
      id: "cn-espiar", classe: "turno", fundo: "#1f1a2e", estilo: "--cor:#1f1a2e;--cor2:#1f1a2e;--sobre:#fff",
      html: `<main class="cn"><div class="topo"><h2>Só para espiões</h2><span>Código ${J.codigo}</span></div>
        ${grade("tudo")}${LEGENDA}
        <p class="centro-t">Tire uma foto para consultar durante a partida, sem pegar o celular da mesa.</p>
        <div class="fim"><button class="sec" data-a="esconde">Esconder a chave</button></div></main>`,
      acoes: { esconde() { espiando = false; mostrar(); } },
    });
  }

  function chave() {
    casca("cn-codigo", `${topo(false)}
      <div class="centro" style="flex:none;gap:8px"><h1>${coop() ? `Vocês são o ${TIMES[J.vez].n}` : `O ${TIMES[J.vez].n} começa`}</h1><p>${coop() ? "O espião mestre precisa" : "Os dois espiões mestres precisam"} ver a chave.</p></div>
      <section class="bloco"><h2>No celular do espião</h2><p>Abra o app, entre em Codenames e digite:</p><div class="codigo">${J.codigo}</div></section>
      <section class="bloco"><h2>Só tem este celular?</h2><p>${coop() ? "O espião abre" : "Os espiões abrem"} a chave aqui, longe dos outros, e ${coop() ? "tira" : "tiram"} uma foto.</p><button class="sec escuro" data-a="chave">Ver a chave aqui</button></section>
      <div class="fim"><button class="go" data-a="pronto">Mostrar o tabuleiro</button></div>`,
      { pronto() { J.fase = "pista"; salvar(); mostrar(); } });
  }

  const norma = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  // Pega o caso claro: pista igual, contida ou que contém uma palavra ainda visível. O resto o grupo julga.
  function invalida(w) {
    if (!w) return "";
    if (/\s/.test(w)) return "A pista tem que ser uma única palavra.";
    const a = norma(w), p = J.palavras.find((x, i) => {
      const b = norma(x.w);
      return !J.abertas.includes(i) && (a === b || (Math.min(a.length, b.length) > 3 && (a.includes(b) || b.includes(a))));
    });
    return p ? `Não pode: "${p.w}" está no tabuleiro.` : "";
  }
  const numero = (n) => (n === LIVRE ? "sem limite" : n);
  const anteriores = () => {
    const h = J.historico.filter((x) => x.time === J.vez && x !== J.historico.at(J.fase === "palpite" ? -1 : J.historico.length));
    return h.length ? `<p class="peq centro-t">Pistas anteriores: ${h.map((x) => `${x.w ? esc(x.w) : "sem palavra"} (${numero(x.n)})`).join(", ")}</p>` : "";
  };

  function pista(erro = "") {
    const n = J.pista.n;
    casca("cn-pista", `${topo()}${placar()}
      <p class="centro-t recado" role="status">${J.msg ? `${esc(J.msg)} ` : ""}<strong>${TIMES[J.vez].n}: o espião mestre dá a pista.</strong></p>
      ${grade("ver")}
      <form data-f="dar" class="fim dica">
        <input id="cnp" maxlength="24" autocomplete="off" aria-label="Palavra da pista (opcional)" placeholder="Palavra da pista (opcional)" value="${esc(J.pista.w)}">
        <div class="passo"><button type="button" data-a="menos" aria-label="Diminuir" ${n === 0 ? "disabled" : ""}>−</button><output aria-live="polite">${n === LIVRE ? "∞" : n}</output><button type="button" data-a="mais" aria-label="Aumentar" ${n >= 9 ? "disabled" : ""}>+</button><button type="button" data-a="livre" aria-pressed="${n === LIVRE}">Sem limite</button></div>
        <p class="peq centro-t erro" role="alert">${erro}</p>
        <button class="go">Dar a pista</button></form>${anteriores()}`,
      {
        digitou(el) { J.pista.w = el.value; salvar(); },
        menos() { J.pista.n = n === LIVRE ? 9 : n - 1; salvar(); pista(); },
        mais() { J.pista.n = n + 1; salvar(); pista(); },
        livre() { J.pista.n = n === LIVRE ? 1 : LIVRE; salvar(); pista(); },
        dar() {
          const w = J.pista.w.trim(), e = invalida(w);
          if (e) return pista(e);
          if (!J.historico.length) J.palavras.forEach((p) => mem.usar(p.id));
          J.historico.push({ time: J.vez, w, n });
          J.fase = "palpite"; J.palpites = 0; J.sel = null; J.msg = ""; salvar(); palpite();
        },
      });
  }

  // Com 0 ou sem limite, o time palpita quantas vezes quiser.
  const limite = () => { const n = J.historico.at(-1).n; return n === 0 || n === LIVRE ? Infinity : n + 1; };
  function palpite() {
    const h = J.historico.at(-1), max = limite();
    casca("cn-palpite", `${topo()}${placar()}
      <div class="pistona"><strong>${h.w ? esc(h.w) : "Pista"}: ${numero(h.n)}</strong><span>${max === Infinity ? `Palpite ${J.palpites + 1}, sem limite` : `Palpite ${J.palpites + 1} de ${max}`}</span></div>
      ${grade("tocar")}
      <p class="centro-t recado" role="status">${J.msg ? esc(J.msg) : J.sel === null ? "Toquem na palavra escolhida." : ""}</p>
      <div class="fim">${J.sel !== null ? `<button class="go" data-a="confirma">Confirmar ${esc(J.palavras[J.sel].w)}</button>` : ""}
        ${J.palpites ? `<button class="sec" data-a="para">Parar e passar a vez</button>` : `<button class="sec" data-a="corrige">Corrigir a pista</button>`}</div>${anteriores()}`,
      {
        toca(b) { const i = +b.dataset.i; J.sel = J.sel === i ? null : i; J.msg = ""; salvar(); palpite(); },
        confirma: revelar,
        para() { passarVez(`${TIMES[J.vez].n} parou.`); },
        corrige() { const u = J.historico.pop(); J.pista = { w: u.w, n: u.n }; J.fase = "pista"; J.sel = null; J.msg = ""; salvar(); pista(); },
      });
  }

  function revelar() {
    const i = J.sel, c = mapa()[i], w = J.palavras[i].w, eu = J.vez;
    J.abertas.push(i); J.sel = null; J.palpites++;
    if (c === "X") { [220, 165, 110].forEach((f, k) => bipe(f, 0.35, k * 0.25)); vibrar([400, 100, 400]); return fim(outro(eu), `${TIMES[eu].n} tocou no assassino: ${w}.`); }
    const dono = "VA".includes(c) ? c : null;
    if (dono && !faltam(dono)) return fim(dono, dono === eu ? "Todos os agentes encontrados." : `${TIMES[eu].n} revelou o último agente adversário: ${w}.`);
    if (c === eu) {
      bipe(880, 0.1); bipe(1320, 0.16, 0.1);
      if (J.palpites >= limite()) return passarVez(`${w} é ${NOME[eu]}. Acabaram os palpites.`);
      J.msg = `${w} é do time! Podem continuar ou parar.`; salvar(); return palpite();
    }
    bipe(220, 0.35); vibrar(200);
    passarVez(`${w} era ${NOME[c]}.`);
  }
  function passarVez(msg) {
    J.msg = msg; J.pista = { w: "", n: 1 }; J.sel = null; J.fase = "pista";
    if (coop()) {
      // O adversário simulado cobre uma palavra dele por vez.
      const rival = outro(J.comeca), op = mapa().map((c, i) => (c === rival && !J.abertas.includes(i) ? i : -1)).filter((i) => i >= 0);
      const k = Base.sortear(op);
      J.abertas.push(k);
      J.msg += ` O adversário achou ${J.palavras[k].w}.`;
      if (op.length === 1) return fim(rival, "O adversário achou todos os agentes dele.");
    } else J.vez = outro(J.vez);
    salvar(); mostrar();
  }
  function fim(venc, motivo) { J.fase = "venceu"; J.venc = venc; J.motivo = motivo; J.vitorias[venc]++; salvar(); mostrar(); }

  function venceu() {
    const v = J.venc, perdeu = coop() && v !== J.comeca;
    if (!perdeu) [523, 659, 784, 1047].forEach((f, k) => bipe(f, 0.22, k * 0.14));
    const vit = J.vitorias;
    casca("cn-venceu", `<div class="centro" style="flex:none;gap:8px;padding-top:14px"><h1>${coop() ? (perdeu ? "Não foi dessa vez" : "Vocês venceram!") : `${TIMES[v].n} venceu!`}</h1><p>${esc(J.motivo)}</p></div>
      ${grade("tudo")}
      <p class="centro-t">${coop() ? (perdeu ? `Faltavam ${faltam(J.comeca)} agentes.` : `O adversário ainda tinha ${faltam(outro(J.comeca))} por achar.`) : `Partidas: Vermelho ${vit.V} x ${vit.A} Azul`}</p>
      <div class="fim"><button class="go" data-a="revanche">Revanche</button><button class="sec" data-a="inicio">Voltar aos jogos</button></div>`,
      { revanche() { cfg.modo = J.modo; novaPartida(J.vitorias); }, inicio() { J = null; salvar(); Base.telaAcesa(false); Hub.abrir(); } }, perdeu ? "" : Tabuleiro.confete(), v);
  }

  return { abrir: mostrar, sobra, emAndamento: () => !!J, aoMudarBaralho: mem.aoMudar,
    estado: () => ({ partida: J, cfg }), restaurar(d) { if (!J && d?.partida) { Object.assign(cfg, d.cfg); J = d.partida; } } };
})();
