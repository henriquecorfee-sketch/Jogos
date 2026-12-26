// Não Pode: explique a palavra sem dizer as 5 proibidas. O explicador segura o celular e o fiscal olha junto.
const NaoPode = (() => {
  const { esc, ler, gravar, tela, confirmar, bipe, vibrar, sortear, CORES } = Base;

  // ---------- baralho ----------
  const BARALHO = window.CARTAS_NP.flatMap((p) => p.cartas.trim().split("\n")).map((l) => {
    const [w, resto] = l.split(":");
    return { id: w.trim().toLowerCase(), w: w.trim(), p: resto.split(",").map((s) => s.trim()) };
  });
  const mem = Base.memoria("np");
  Nuvem.ligar("np", mem);
  const sobra = () => BARALHO.filter((c) => !mem.quando(c.id)).length;
  // Tira uma inédita que ainda não apareceu na partida. Sem inéditas, voltam as que saíram há mais tempo.
  function comprar() {
    const fora = new Set(J.vistas);
    let op = BARALHO.filter((c) => !mem.quando(c.id) && !fora.has(c.id));
    if (!op.length) {
      const resto = BARALHO.filter((c) => !fora.has(c.id));
      op = (resto.length ? resto : [...BARALHO]).sort((a, b) => mem.quando(a.id) - mem.quando(b.id)).slice(0, 20);
    }
    const c = sortear(op);
    J.vistas.push(c.id);
    return c;
  }

  // ---------- estado ----------
  const MODOS = { times: "Times", trio: "Três jogadores", dupla: "A dois" };
  const vazio = (n) => Array.from({ length: n }, (_, cor) => ({ nome: "", gente: "", cor }));
  const cfg = Object.assign({ modo: "times", tempo: 60, voltas: 1, meta: 7,
    // Na primeira vez aproveita os times já cadastrados no Imagem & Ação.
    grupos: { times: JSON.parse(JSON.stringify(ler("ia.cfg", null)?.times || vazio(2))), trio: vazio(3), dupla: vazio(2) } }, ler("np.cfg", {}));
  let J = ler("np.partida", null);
  const salvar = () => { gravar("np.cfg", cfg); gravar("np.partida", J); };
  const nomeEm = (modo, t, i) => t.nome.trim() || (modo === "times" ? `Time ${CORES[t.cor].n}` : `Jogador ${i + 1}`);
  const nm = (i) => esc(nomeEm(J.modo, J.grupo[i], i));
  const gente = (t) => t.gente.split(",").map((s) => s.trim()).filter(Boolean);
  const daVez = (i) => { const g = gente(J.grupo[i]); return g.length ? esc(g[J.vezes[i] % g.length]) : ""; };
  const pontos = (n) => `${n} ${n === 1 ? "ponto" : "pontos"}`;
  // Todos explicam o mesmo número de vezes: o maior time manda. Sem nomes, conta 3 pessoas.
  const rodadas = () => cfg.voltas * Math.max(...cfg.grupos.times.map((t) => gente(t).length || 3));
  const conta = () => `A partida terá ${rodadas()} rodadas, cada time explicando uma vez em cada.${cfg.grupos.times.some((t) => !gente(t).length) ? " Time sem nomes conta como 3 pessoas." : ""}`;

  // Um segundo toque sem querer não pode valer para a carta seguinte.
  let ultimoToque = 0;
  const cedo = () => { const n = Date.now(); if (n - ultimoToque < 450) return true; ultimoToque = n; return false; };

  const REGRAS = `<ul class="regras">
    <li>Dizer uma das 5 palavras proibidas.</li>
    <li>Dizer parte ou variação da palavra principal ou das proibidas: plural, diminutivo, mesma família.</li>
    <li>Fazer mímica, gestos ou apontar.</li>
    <li>Imitar sons, cantarolar, soletrar ou traduzir para outro idioma.</li></ul>`;

  // ---------- preparo ----------
  const opcoes = (chave, lista) => `<div class="ops">${lista.map(([v, r]) =>
    `<button data-a="op" data-k="${chave}" data-v="${v}" aria-pressed="${String(cfg[chave]) === String(v)}">${r}</button>`).join("")}</div>`;
  function preparo() {
    const m = cfg.modo, g = cfg.grupos[m], times = m === "times", tira = times && g.length > 2;
    const expl = { times: "Um jogador explica para o próprio time. Alguém do time adversário senta ao lado e fiscaliza.",
      trio: "Um explica para os outros dois. Quem acertar primeiro ganha o ponto e explica a próxima.",
      dupla: "Um explica, o outro adivinha, e depois trocam. Sem placar." }[m];
    tela({
      id: "np-preparo",
      html: `<main>
  <div class="topo"><button class="leve" data-a="voltar">Voltar</button></div>
  <h1>Não Pode</h1>
  <section class="bloco"><h2>Modo</h2>${opcoes("modo", Object.entries(MODOS))}<p class="peq">${expl}</p></section>
  <section class="bloco"><h2>${times ? "Times" : "Quem joga"}</h2>
    ${g.map((t, i) => `<div class="time" style="--c:${CORES[t.cor].c}">
      <button class="cor" data-a="cor" data-i="${i}" aria-label="Trocar a cor: ${CORES[t.cor].n}"></button>
      <input class="nome" ${tira ? "" : 'style="grid-column:2/-1"'} id="np${i}" data-i="${i}" data-c="nome" maxlength="20" autocomplete="off" aria-label="Nome ${times ? "do time" : "do jogador"} ${i + 1}" placeholder="${nomeEm(m, { nome: "", cor: t.cor }, i)}" value="${esc(t.nome)}">
      ${tira ? `<button class="x" data-a="tira" data-i="${i}" aria-label="Remover time">×</button>` : ""}
      ${times ? `<input class="gente" id="npg${i}" data-i="${i}" data-c="gente" autocomplete="off" aria-label="Jogadores do time ${i + 1}" placeholder="Jogadores, separados por vírgula" value="${esc(t.gente)}">` : ""}
    </div>`).join("")}
    ${times ? `<p class="peq">Com os nomes, o app avisa quem explica e quem fiscaliza.</p>${g.length < CORES.length ? `<div class="ops"><button data-a="poe">Adicionar time</button></div>` : ""}` : ""}
  </section>
  <section class="bloco">
    <h3>Tempo por vez</h3>${opcoes("tempo", [[30, "30 s (rápido)"], [60, "1 min"], [90, "1 min 30"]])}
    ${times ? `<h3>Cada pessoa explica</h3>${opcoes("voltas", [[1, "1 vez"], [2, "2 vezes"], [3, "3 vezes"]])}<p class="peq" id="conta">${conta()}</p>` : ""}
    ${m === "trio" ? `<h3>Vence quem fizer</h3>${opcoes("meta", [[5, "5 pontos"], [7, "7 pontos"], [10, "10 pontos"]])}` : ""}
  </section>
  <section class="bloco"><h2>O que não pode</h2>${REGRAS}
    <p class="peq">${sobra()} de ${BARALHO.length} cartas ainda não saíram.</p>
    ${sobra() < BARALHO.length ? `<div class="ops"><button data-a="zerar">Reembaralhar tudo</button></div>` : ""}
  </section>
  <div class="fim"><button class="go" data-a="comecar">Começar partida</button></div>
</main>`,
      acoes: {
        voltar: () => Hub.abrir(),
        digitou(el) { g[el.dataset.i][el.dataset.c] = el.value; salvar(); if (times) document.getElementById("conta").textContent = conta(); },
        cor(b) {
          const t = g[b.dataset.i], usadas = g.map((x) => x.cor);
          for (let k = 1; k <= CORES.length; k++) { const c = (t.cor + k) % CORES.length; if (!usadas.includes(c)) { t.cor = c; break; } }
          salvar(); preparo();
        },
        poe() { g.push({ nome: "", gente: "", cor: CORES.findIndex((_, i) => !g.some((t) => t.cor === i)) }); salvar(); preparo(); },
        tira(b) { g.splice(b.dataset.i, 1); salvar(); preparo(); },
        op(b) { const k = b.dataset.k; cfg[k] = k === "modo" ? b.dataset.v : +b.dataset.v; salvar(); preparo(); },
        async zerar() {
          if (await confirmar("Reembaralhar tudo?", "As cartas que já saíram voltam para o baralho e podem aparecer de novo.", "Reembaralhar")) { mem.reembaralhar(); preparo(); }
        },
        comecar: novaPartida,
      },
    });
  }
  function novaPartida() {
    Base.prepararSom();
    const grupo = JSON.parse(JSON.stringify(cfg.grupos[cfg.modo]));
    J = { modo: cfg.modo, grupo, tempo: cfg.tempo, total: rodadas(), meta: cfg.meta, pts: grupo.map(() => 0), vezes: grupo.map(() => 0),
      vez: 0, rodada: 1, vistas: [], turno: null };
    novoTurno();
  }

  // ---------- turno ----------
  function novoTurno() {
    J.turno = { fase: "passa", quem: J.vez, resta: J.tempo * 1000, fim: null, carta: null, itens: [], acabou: false };
    salvar(); mostrar();
  }
  function mostrar() {
    if (!J) return preparo();
    ({ passa, jogo, fim: resultado, venceu })[J.turno.fase]();
  }
  function casca(id, i, miolo, acoes, extra = "") {
    const c = CORES[J.grupo[i].cor];
    tela({ id, classe: "turno", fundo: c.c, estilo: `--cor:${c.c};--cor2:${c.e};--sobre:${c.t}`, html: `${extra}<main>${miolo}</main>`, acoes: { sair, ...acoes } });
  }
  const topo = (dir = "") => `<div class="topo"><button class="leve" data-a="sair">Encerrar</button><span>${dir}</span></div>`;
  const situacao = () => (J.modo === "times" ? (J.rodada > J.total ? "Desempate" : `Rodada ${J.rodada} de ${J.total}`) : J.modo === "trio" ? `Até ${pontos(J.meta)}` : "");
  const placar = () => (J.modo === "dupla" ? "" : `<div class="bloco placar">${J.grupo.map((t, i) => `<div class="res"><span class="ficha" style="background:${CORES[t.cor].c};color:${CORES[t.cor].t}">${J.pts[i]}</span><strong>${nm(i)}</strong></div>`).join("")}</div>`);
  async function sair() {
    if (J.turno.fim) pausar();
    if (!(await confirmar("Encerrar a partida?", J.modo === "dupla" ? "Os nomes ficam salvos para a próxima." : "A partida fica sem vencedor. Os nomes ficam salvos para a próxima.", "Encerrar"))) return;
    if (J.turno.carta) mem.usar(J.turno.carta.id);
    J = null; salvar(); Base.telaAcesa(false); preparo();
  }

  function passa() {
    const i = J.turno.quem, adv = (i + 1) % J.grupo.length, quem = J.modo === "times" ? daVez(i) : "";
    const outros = J.grupo.map((_, k) => k).filter((k) => k !== i).map(nm);
    const texto = J.modo === "times" ? `${quem ? `${quem} explica` : "Uma pessoa explica"} para o time. O fiscal é ${daVez(adv) ? `${daVez(adv)} (${nm(adv)})` : `alguém do outro time (${nm(adv)})`}: sente ao lado e olhe a tela junto.`
      : J.modo === "trio" ? `Explique para ${outros.join(" e ")}. Quem acertar primeiro leva o ponto.` : `Explique para ${outros[0]}.`;
    casca("np-passa", i, `${topo(situacao())}
      <div class="centro" style="flex:none"><h1>${J.modo === "times" ? `Vez: ${nm(i)}` : `${nm(i)} explica`}</h1><p>${texto}</p></div>
      ${placar()}
      <details class="bloco"><summary>O que não pode</summary>${REGRAS}</details>
      <div class="fim"><p class="centro-t">O tempo começa junto com a primeira carta.</p><button class="go" data-a="ja">Começar</button></div>`,
      { ja() {
        if (cedo()) return;
        const t = J.turno;
        Base.prepararSom(); Base.telaAcesa(true); bipe(660, 0.15);
        t.fase = "jogo"; t.carta = comprar(); t.fim = Date.now() + t.resta;
        salvar(); jogo();
      } });
  }

  const falta = () => { const t = J.turno; return Math.max(0, t.fim ? t.fim - Date.now() : t.resta); };
  const segs = () => Math.ceil(falta() / 1000);
  const nivel = () => falta() / (J.tempo * 1000);
  function pausar() { const t = J.turno; t.resta = falta(); t.fim = null; salvar(); jogo(); }

  // aviso: mostra "Não pode!" por um instante sobre a carta nova, que já está valendo.
  function jogo(aviso = false) {
    const t = J.turno, parado = !t.fim, c = t.carta;
    const outros = J.grupo.map((_, k) => k).filter((k) => k !== t.quem);
    const botoes = parado ? `<button class="go" data-a="pausa">Continuar</button>`
      : `${J.modo === "trio" ? `<p class="centro-t">Quem acertou?</p><div class="fila">${outros.map((k) => `<button class="go" data-a="acertou" data-i="${k}">${nm(k)}</button>`).join("")}</div>
          <div class="fila"><button class="sec" data-a="pular">Pular</button><button class="sec proibe" data-a="naopode">Não pode!</button></div>`
        : `<div class="fila"><button class="sec" data-a="pular">Pular</button><button class="go" data-a="acertou" data-i="${J.modo === "times" ? t.quem : outros[0]}">Acertou</button></div>
          <button class="sec proibe" data-a="naopode">Não pode!</button>`}`;
    casca("np-jogo", t.quem, `${topo(parado ? "" : `<button class="leve" data-a="pausa">Pausar</button>`)}
      <div class="num npt" id="npseg" role="timer">${segs()}</div>
      ${parado ? `<div class="carta"><h2>Tempo pausado</h2><span>A carta volta quando você continuar.</span></div>`
        : `<div class="npc" aria-live="polite"><strong class="palavra">${esc(c.w)}</strong><ul>${c.p.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>${aviso ? `<div class="aviso">Não pode!</div>` : ""}</div>`}
      <div class="fim">${botoes}</div>`,
      {
        pausa() { if (t.fim) pausar(); else { t.fim = Date.now() + t.resta; salvar(); jogo(); } },
        acertou(b) {
          if (cedo()) return;
          bipe(880, 0.1); bipe(1320, 0.16, 0.1);
          anotar("acertou", +b.dataset.i);
          if (J.modo === "trio") encerrar(); else proxima();
        },
        pular() { if (cedo()) return; bipe(500, 0.07); anotar("pulou"); proxima(); },
        naopode() { if (cedo()) return; bipe(180, 0.35); vibrar(200); anotar("naopode"); proxima(true); },
      }, `<div class="agua" id="npagua" style="transform:scaleY(${nivel()})"></div>`);
  }
  // Carta pulada não conta como usada: volta ao baralho nas próximas partidas.
  function anotar(r, quem = null) {
    const t = J.turno;
    if (r !== "pulou") mem.usar(t.carta.id);
    t.itens.push({ w: t.carta.w, p: t.carta.p, r, quem });
  }
  function proxima(aviso) { J.turno.carta = comprar(); salvar(); jogo(aviso); }
  function encerrar() {
    const t = J.turno;
    t.fim = null; t.carta = null; t.fase = "fim"; ultimoToque = Date.now();
    Base.telaAcesa(false); salvar(); resultado();
  }

  let ultimo = 0;
  setInterval(() => {
    const t = J?.turno;
    if (!t || t.fase !== "jogo" || !t.fim) return;
    const el = document.getElementById("npseg");
    if (!el) return;
    if (t.fim <= Date.now()) {
      anotar("tempo"); t.acabou = true;
      [0, 0.22, 0.44].forEach((q) => bipe(300, 0.18, q)); vibrar([300, 120, 300]);
      return encerrar();
    }
    const s = segs();
    if (s !== ultimo) { ultimo = s; el.textContent = s; if (s <= 10) bipe(s <= 3 ? 1040 : 780, 0.06); }
    document.getElementById("npagua").style.transform = `scaleY(${nivel()})`;
  }, 200);

  function resultado() {
    const t = J.turno, certos = t.itens.filter((x) => x.r === "acertou"), trio = J.modo === "trio";
    const outros = J.grupo.map((_, k) => k).filter((k) => k !== t.quem), alvo = J.modo === "times" ? t.quem : outros[0];
    const ROT = { pulou: "Pulou", naopode: "Não pode", tempo: "Acabou o tempo", acertou: "Acertou" };
    const linha = (it, i) => {
      // No trio só a última carta pode ter dado ponto.
      const muda = !trio || i === t.itens.length - 1;
      const ops = trio ? [...outros.map((k) => [k, nm(k)]), ["", "Ninguém"]] : [[alvo, "Valeu"], ["", "Não valeu"]];
      return `<div class="res npr"><span><strong>${esc(it.w)}</strong><small>${ROT[it.r]}. Proibidas: ${it.p.map(esc).join(", ")}</small></span>
        ${muda ? `<div class="ops">${ops.map(([v, r]) => `<button data-a="muda" data-i="${i}" data-v="${v}" aria-pressed="${it.r === "acertou" ? v === it.quem : v === ""}">${r}</button>`).join("")}</div>` : ""}</div>`;
    };
    const quem = trio && certos.length ? certos[0].quem : (J.vez + 1) % J.grupo.length;
    const titulo = trio ? (certos.length ? `Ponto de ${nm(certos[0].quem)}!` : "Ninguém acertou") : J.modo === "times" ? `${certos.length ? "+" : ""}${pontos(certos.length)}` : `${certos.length} ${certos.length === 1 ? "acerto" : "acertos"}`;
    const ultima = J.modo === "times" && J.vez === J.grupo.length - 1 && J.rodada >= J.total;
    const vence = trio && certos.length && J.pts[quem] + 1 >= J.meta;
    casca("np-fim", trio && certos.length ? quem : t.quem, `${topo(situacao())}
      <div class="centro" style="flex:none;gap:6px"><h1>${titulo}</h1>${t.acabou ? "<p>Acabou o tempo.</p>" : ""}</div>
      <div class="bloco">${t.itens.map(linha).join("")}</div>
      <p class="centro-t">Marcou errado? Corrija aqui.</p>
      <div class="fim"><button class="go" data-a="segue">${ultima || vence ? "Ver o resultado" : `Passar para ${nm(quem)}`}</button></div>`,
      {
        muda(b) {
          const it = t.itens[b.dataset.i];
          // Guarda o motivo original, para voltar a ele se a correção for desfeita.
          if (b.dataset.v === "") { if (it.r === "acertou") { it.r = it.antes || "naopode"; it.quem = null; } }
          else { if (it.r !== "acertou") it.antes = it.r; it.r = "acertou"; it.quem = +b.dataset.v; }
          salvar(); resultado();
        },
        segue() {
          if (cedo()) return;
          certos.forEach((x) => J.pts[x.quem]++);
          J.vezes[t.quem]++;
          if (vence) return ganhou([quem]);
          J.vez = quem;
          if (J.modo !== "trio" && quem === 0) J.rodada++;
          if (ultima) { const max = Math.max(...J.pts); return ganhou(J.pts.flatMap((p, i) => (p === max ? [i] : []))); }
          novoTurno();
        },
      });
  }
  function ganhou(lista) { J.turno = { fase: "venceu", lista }; salvar(); venceu(); }

  function venceu() {
    const l = J.turno.lista, empate = l.length > 1;
    [523, 659, 784, 1047].forEach((f, k) => bipe(f, 0.22, k * 0.14));
    const sairDaqui = () => { J = null; salvar(); };
    const nomes = l.map(nm);
    casca("np-venceu", l[0], `<div class="centro" style="flex:none;padding-top:24px"><h1>${empate ? "Empate!" : `${nomes[0]} venceu!`}</h1>${empate ? `<p>${nomes.slice(0, -1).join(", ")} e ${nomes.at(-1)} com ${pontos(J.pts[l[0]])}</p>` : `<p>${pontos(J.pts[l[0]])}</p>`}</div>
      ${placar()}
      <div class="fim">${empate ? `<button class="go" data-a="desempate">Mais uma rodada</button><button class="sec" data-a="revanche">Nova partida</button>` : `<button class="go" data-a="revanche">Revanche</button>`}<button class="sec" data-a="inicio">Voltar aos jogos</button></div>`,
      { desempate: () => novoTurno(), revanche() { sairDaqui(); novaPartida(); }, inicio() { sairDaqui(); Hub.abrir(); } }, empate ? "" : Tabuleiro.confete());
  }

  // Se a página fechou no meio do tempo, volta pausada em vez de perder a vez.
  function parar() { const t = J?.turno; if (t?.fim) { t.resta = Math.max(1000, t.fim - Date.now()); t.fim = null; } }
  parar();
  return { abrir: mostrar, sobra, emAndamento: () => !!J, aoMudarBaralho: mem.aoMudar,
    estado: () => ({ partida: J, cfg }), restaurar(d) { if (!J && d?.partida) { Object.assign(cfg, d.cfg); J = d.partida; parar(); } } };
})();
