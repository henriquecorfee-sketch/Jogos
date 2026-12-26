// Segue o Fluxo: o app é o monte de cartas. Cada um escreve a resposta no papel; contar os peixes aqui é opcional.
const SegueOFluxo = (() => {
  const { esc, ler, gravar, tela, confirmar, bipe, vibrar, sortear } = Base;
  const CARDUME = 50; // fichas de peixe da caixa

  // ---------- baralho ----------
  const BARALHO = window.CARTAS_SF.flatMap((p) => p.cartas.trim().split("\n")).map((s) => ({ id: s.trim().toLowerCase(), w: s.trim() }));
  const mem = Base.memoria("sf");
  Nuvem.ligar("sf", mem);
  const sobra = () => BARALHO.filter((c) => !mem.quando(c.id)).length;
  // Tira uma inédita que não apareceu na partida. Sem inéditas, voltam as que saíram há mais tempo.
  function comprar() {
    const fora = new Set(J.vistas);
    let op = BARALHO.filter((c) => !mem.quando(c.id) && !fora.has(c.id));
    if (!op.length) {
      const resto = BARALHO.filter((c) => !fora.has(c.id));
      op = (resto.length ? resto : [...BARALHO]).sort((a, b) => mem.quando(a.id) - mem.quando(b.id)).slice(0, 20);
    }
    const c = sortear(op);
    J.vistas.push(c.id);
    J.carta = c;
  }

  // ---------- estado ----------
  const cfg = Object.assign({ peixes: false, nomes: "", rodadas: 10 }, ler("sf.cfg", {}));
  let J = ler("sf.partida", null);
  const salvar = () => { gravar("sf.cfg", cfg); gravar("sf.partida", J); };
  const nomes = () => [...new Set(cfg.nomes.split(",").map((s) => s.trim()).filter(Boolean))];
  const peixes = (n) => `${n} ${n === 1 ? "peixe" : "peixes"}`;
  const juntar = (l) => (l.length > 1 ? `${l.slice(0, -1).join(", ")} e ${l.at(-1)}` : l[0]);
  const PEIXE = `<svg class="peixe" viewBox="0 0 40 24" aria-hidden="true"><path d="M2 3l9 7Q18 1 28 3q8 2 11 9-3 7-11 9-10 2-17-7l-9 7 3-9z" fill="#ff7a45"/><circle cx="31" cy="10" r="2" fill="#1f1a2e"/></svg>`;

  // ---------- preparo ----------
  const opcoes = (chave, lista) => `<div class="ops">${lista.map(([v, r]) =>
    `<button data-a="op" data-k="${chave}" data-v="${v}" aria-pressed="${String(cfg[chave]) === String(v)}">${r}</button>`).join("")}</div>`;
  const aviso = () => { const n = nomes().length; return n >= 3 ? `${n} jogadores.` : "Escreva pelo menos 3 nomes diferentes."; };
  function preparo() {
    tela({
      id: "sf-preparo",
      html: `<main>
  <div class="topo"><button class="leve" data-a="voltar">Voltar</button></div>
  <h1>Segue o Fluxo</h1>
  <section class="bloco"><h2>Como joga</h2>
    <ul class="regras">
      <li>Separem papel e caneta para cada um.</li>
      <li>Alguém lê a pergunta, e todos escrevem em segredo uma única resposta: a que acham que a maioria vai escrever.</li>
      <li>Todos mostram juntos. Quem ficou fora da resposta mais repetida pega 1 peixe.</li>
      <li>Empate no topo: todas as empatadas se salvam. Ninguém repetiu: todos pegam peixe.</li>
      <li>O grupo decide se respostas parecidas contam como iguais.</li>
      <li>No fim, vence quem tiver menos peixes.</li>
    </ul></section>
  <section class="bloco"><h2>Peixes</h2>
    <div class="ops"><button data-a="modo" data-v="" aria-pressed="${!cfg.peixes}">Só as cartas</button><button data-a="modo" data-v="1" aria-pressed="${cfg.peixes}">Contar no app</button></div>
    ${cfg.peixes ? `<div class="campo"><label for="sfn">Quem joga</label><input id="sfn" autocomplete="off" placeholder="Nomes, separados por vírgula" value="${esc(cfg.nomes)}"></div>
      <p class="peq" id="sfa" role="status">${aviso()}</p>
      <h3>Rodadas</h3>${opcoes("rodadas", [[10, "10"], [12, "12"], [15, "15"]])}`
      : `<p class="peq">Vocês marcam os peixes no papel e param quando quiserem. O manual sugere de 10 a 15 rodadas.</p>`}
    <p class="peq">${sobra()} de ${BARALHO.length} perguntas ainda não saíram.</p>
    ${sobra() < BARALHO.length ? `<div class="ops"><button data-a="zerar">Reembaralhar tudo</button></div>` : ""}
  </section>
  <div class="fim"><button class="go" id="sfc" data-a="comecar" ${cfg.peixes && nomes().length < 3 ? "disabled" : ""}>Começar</button></div>
</main>`,
      acoes: {
        voltar: () => Hub.abrir(),
        digitou(el) {
          cfg.nomes = el.value; salvar();
          document.getElementById("sfa").textContent = aviso();
          document.getElementById("sfc").disabled = nomes().length < 3;
        },
        modo(b) { cfg.peixes = !!b.dataset.v; salvar(); preparo(); },
        op(b) { cfg[b.dataset.k] = +b.dataset.v; salvar(); preparo(); },
        async zerar() {
          if (await confirmar("Reembaralhar tudo?", "As perguntas que já saíram voltam para o baralho e podem aparecer de novo.", "Reembaralhar")) { mem.reembaralhar(); preparo(); }
        },
        comecar: novaPartida,
      },
    });
  }
  function novaPartida() {
    Base.prepararSom(); Base.telaAcesa(true);
    const g = cfg.peixes ? nomes() : null;
    // finais: índices de quem disputa a morte súbita, ou null
    J = { nomes: g, pts: g && g.map(() => 0), total: cfg.rodadas, rodada: 1, finais: null, vistas: [], carta: null, fase: "carta", fora: [], volta: null };
    comprar(); salvar(); mostrar();
  }

  // ---------- partida ----------
  function mostrar() { if (!J) return preparo(); ({ carta, peixe: quemPegou, venceu })[J.fase](); }
  function casca(id, miolo, acoes, extra = "") {
    tela({ id, classe: "turno", fundo: "#08708a", estilo: "--cor:#08708a;--cor2:#05505f;--sobre:#fff", html: `${extra}<main>${miolo}</main>`, acoes: { sair, desfazer, ...acoes } });
  }
  const topo = () => `<div class="topo"><button class="leve" data-a="sair">Encerrar</button>${J.volta ? `<button class="leve" data-a="desfazer">Desfazer</button>` : ""}<span>${!J.nomes ? `Carta ${J.rodada}` : J.finais ? "Morte súbita" : `Rodada ${J.rodada} de ${J.total}`}</span></div>`;
  async function sair() {
    if (!(await confirmar("Encerrar a partida?", J.nomes ? "A partida fica sem vencedor. Os nomes ficam salvos para a próxima." : "Vocês voltam para a tela inicial do jogo.", "Encerrar"))) return;
    J = null; salvar(); Base.telaAcesa(false); preparo();
  }
  // Volta um passo, para um peixe marcado errado.
  function desfazer() { J = JSON.parse(J.volta); salvar(); mostrar(); }

  let contando = false;
  function carta() {
    casca("sf-carta", `${topo()}
      ${J.finais ? `<p class="centro-t">Todos escrevem, mas só ${esc(juntar(J.finais.map((i) => J.nomes[i])))} podem pegar peixe.</p>` : ""}
      <div class="centro"><div class="carta pergunta"><span class="palavra">${esc(J.carta.w)}</span></div><h2 id="sfv" aria-live="assertive"></h2></div>
      <div class="fim"><button class="sec" id="sft" data-a="trocar">Trocar a pergunta</button>
        <button class="go" id="sfg" data-a="virar">Todos escreveram: 1, 2, 3!</button></div>`,
      {
        // Pergunta trocada não conta como usada: volta em outra partida.
        trocar() { if (contando) return; comprar(); salvar(); carta(); },
        virar,
        proxima() { J.rodada++; comprar(); salvar(); carta(); },
      });
  }
  async function virar() {
    if (contando) return;
    contando = true;
    const partida = J, c = J.carta, viva = () => J === partida && J.carta === c && document.getElementById("sfv");
    document.getElementById("sfg").disabled = document.getElementById("sft").disabled = true;
    for (const n of [1, 2, 3]) {
      if (!viva()) break;
      document.getElementById("sfv").textContent = n; bipe(440 + n * 110, 0.12);
      await new Promise((r) => setTimeout(r, 700));
    }
    contando = false;
    if (!viva()) return;
    bipe(1047, 0.3); vibrar(200);
    mem.usar(c.id);
    if (J.nomes) { J.fase = "peixe"; J.fora = []; salvar(); return quemPegou(); }
    document.getElementById("sfv").textContent = "Mostrem as respostas!";
    document.getElementById("sft").hidden = true;
    const g = document.getElementById("sfg");
    g.disabled = false; g.dataset.a = "proxima"; g.textContent = "Próxima pergunta";
  }

  function quemPegou() {
    const jogam = J.finais || J.nomes.map((_, i) => i), todos = J.fora.length === jogam.length;
    casca("sf-peixe", `${topo()}
      <div class="centro" style="flex:none;gap:8px"><h1>Mostrem as respostas!</h1><p>${esc(J.carta.w)}</p></div>
      <section class="bloco"><h2>Quem pegou peixe?</h2><p class="peq">Toque em quem ficou fora da maioria.</p>
        <div class="pega">${jogam.map((i) => `<button data-a="marca" data-i="${i}" aria-pressed="${J.fora.includes(i)}"><strong>${esc(J.nomes[i])}</strong><span>${J.finais ? "" : J.pts[i]} ${PEIXE}${J.fora.includes(i) ? " +1" : ""}</span></button>`).join("")}</div>
        <div class="ops"><button data-a="todos">${todos ? "Desmarcar todos" : "Ninguém repetiu: todos pegam"}</button></div></section>
      <div class="fim"><button class="go" data-a="segue">${J.fora.length ? "Confirmar" : "Ninguém pegou peixe"}</button></div>`,
      {
        marca(b) { const i = +b.dataset.i; J.fora = J.fora.includes(i) ? J.fora.filter((x) => x !== i) : [...J.fora, i]; salvar(); quemPegou(); },
        todos() { J.fora = todos ? [] : [...jogam]; salvar(); quemPegou(); },
        segue() {
          J.volta = null; J.volta = JSON.stringify(J);
          if (J.finais) {
            // Continua quem escapou. Se todos pegaram, ou ninguém pegou, os mesmos seguem.
            const vivos = J.finais.filter((i) => !J.fora.includes(i));
            if (vivos.length) J.finais = vivos;
            if (J.finais.length === 1) J.fase = "venceu";
          } else {
            J.fora.forEach((i) => J.pts[i]++);
            const acabou = J.rodada >= J.total || J.pts.reduce((a, b) => a + b, 0) >= CARDUME;
            if (acabou) {
              const min = Math.min(...J.pts);
              J.finais = J.nomes.map((_, i) => i).filter((i) => J.pts[i] === min);
              J.fase = "venceu";
            }
          }
          if (J.fase !== "venceu") { J.rodada++; J.fase = "carta"; comprar(); }
          J.fora = []; salvar(); mostrar();
        },
      });
  }

  function venceu() {
    const l = J.finais, empate = l.length > 1, min = J.pts[l[0]];
    const ordem = J.nomes.map((_, i) => i).sort((a, b) => J.pts[a] - J.pts[b] || l.includes(b) - l.includes(a));
    [523, 659, 784, 1047].forEach((f, k) => bipe(f, 0.22, k * 0.14));
    const sairDaqui = () => { J = null; salvar(); };
    casca("sf-venceu", `${topo().replace(/<span>.*<\/span>/, "<span></span>")}
      <div class="centro" style="flex:none"><h1>${empate ? "Empate!" : `${esc(J.nomes[l[0]])} venceu!`}</h1><p>${empate ? `${esc(juntar(l.map((i) => J.nomes[i])))} com ${peixes(min)} cada.` : min ? `Só ${peixes(min)}.` : "Nenhum peixe!"}</p></div>
      <div class="bloco">${ordem.map((i) => `<div class="res"><strong>${esc(J.nomes[i])}</strong><span>${peixes(J.pts[i])}</span></div>`).join("")}</div>
      <div class="fim">${empate ? `<button class="go" data-a="subita">Morte súbita</button><button class="sec" data-a="revanche">Nova partida</button>` : `<button class="go" data-a="revanche">Revanche</button>`}<button class="sec" data-a="inicio">Voltar aos jogos</button></div>`,
      {
        subita() { J.volta = null; J.rodada++; J.fase = "carta"; comprar(); salvar(); mostrar(); },
        revanche() { sairDaqui(); novaPartida(); }, inicio() { sairDaqui(); Base.telaAcesa(false); Hub.abrir(); },
      }, empate ? "" : Tabuleiro.confete());
  }

  return { abrir: mostrar, sobra, emAndamento: () => !!J, aoMudarBaralho: mem.aoMudar,
    estado: () => ({ partida: J, cfg }), restaurar(d) { if (!J && d?.partida) { Object.assign(cfg, d.cfg); J = d.partida; } } };
})();
