// Perfil: o mediador segura o celular, lê as dicas e marca quem acertou.
const Perfil = (() => {
  const { esc, ler, gravar, tela, confirmar, bipe, sortear, CORES } = Base;
  const CATS = { P: "Pessoa", L: "Lugar", C: "Coisa", A: "Ano", D: "Digital" };
  const BONUS = [0, 10, 8, 6, 4, 2]; // casas ganhas na cartela-bônus conforme as dicas usadas

  // ---------- baralho ----------
  const BARALHO = window.CARTAS_PF.flatMap((p) => p.cartas).map(([cat, r, d]) => ({ id: r.toLowerCase(), r, cat, dicas: d.split("|").map((s) => s.trim()) }));
  const mem = Base.memoria("pf");
  Nuvem.ligar("pf", mem);
  const sobra = (cat) => BARALHO.filter((c) => (!cat || c.cat === cat) && !mem.quando(c.id)).length;
  const embaralhar = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Sorteia a categoria e tira uma inédita. Sem inéditas em nenhuma, voltam as que saíram há mais tempo.
  function comprar() {
    const valem = BARALHO.filter((c) => cfg.cats.includes(c.cat));
    let op = valem.filter((c) => !mem.quando(c.id) && !G.vistas.includes(c.id));
    if (!op.length) op = valem.filter((c) => !mem.quando(c.id));
    if (!op.length) op = valem.sort((a, b) => mem.quando(a.id) - mem.quando(b.id)).slice(0, 5);
    const cat = sortear([...new Set(op.map((c) => c.cat))]);
    const c = sortear(op.filter((x) => x.cat === cat));
    G.vistas.push(c.id);
    return c;
  }
  // 18 dicas + 2 instruções, em ordem sorteada: a mesma carta nunca sai igual.
  function instrucao() {
    const n = 1 + Math.floor(Math.random() * 5);
    return sortear([{ t: "perca" }, { t: "perca" }, { t: "anda", n }, { t: "anda", n }, { t: "anda", n: -n }, { t: "anda", n: -n }, { t: "escolhe", n }, { t: "escolhe", n: -n }]);
  }
  const montar = (c) => embaralhar([...embaralhar(c.dicas).slice(0, 18).map((x) => ({ t: "dica", x })), instrucao(), instrucao()]);

  // ---------- estado ----------
  const cfg = Object.assign({ cats: Object.keys(CATS), casas: 60, times: [{ nome: "", cor: 0 }, { nome: "", cor: 1 }, { nome: "", cor: 2 }] }, ler("pf.cfg", {}));
  let G = ler("pf.partida", null);
  const salvar = () => { gravar("pf.cfg", cfg); gravar("pf.partida", G); };
  const nome = (t) => t.nome.trim() || CORES[t.cor].n;
  const nm = (i) => esc(nome(G.times[i]));
  const casas = (n) => `${n} ${n === 1 ? "casa" : "casas"}`;
  const FIM = () => G.casas + 1;
  const marcas = () => Array.from({ length: G.casas }, (_, i) => i + 1).filter((i) => i % 10 === 6);
  const mapa = (pos = G.pos) => `<div class="mapa">${Tabuleiro.desenhar(G.casas, G.times.map((t) => ({ nome: nome(t), cor: CORES[t.cor].c })), pos, marcas())}</div>`;
  const onde = (i) => (G.pos[i] === 0 ? "no início" : G.pos[i] === FIM() ? "chegou ao fim" : `casa ${G.pos[i]} de ${G.casas}`);
  const mover = (i, n) => { G.pos[i] = Math.max(0, Math.min(FIM(), G.pos[i] + n)); };
  const seguinte = (i, pula) => { do i = (i + 1) % G.times.length; while (i === pula); return i; };

  // Desfazer guarda um passo, para toque errado do mediador.
  function marcarVolta() { G.volta = null; G.volta = JSON.stringify(G); }
  function desfazer() { G = JSON.parse(G.volta); animar = false; salvar(); mostrar(); }
  let animar = false, escondida = true; // a resposta só aparece quando o mediador toca nela

  // ---------- preparo ----------
  function preparo() {
    tela({
      id: "pf-preparo",
      html: `<main>
  <div class="topo"><button class="leve" data-a="voltar">Voltar</button></div>
  <h1>Perfil</h1>
  <section class="bloco"><h2>Quem joga</h2>
    ${cfg.times.map((t, i) => `<div class="time" style="--c:${CORES[t.cor].c}">
      <button class="cor" data-a="cor" data-i="${i}" aria-label="Trocar a cor: ${CORES[t.cor].n}"></button>
      <input class="nome" ${cfg.times.length < 3 ? 'style="grid-column:2/-1"' : ""} id="pf${i}" data-i="${i}" maxlength="20" autocomplete="off" aria-label="Nome do jogador ou equipe ${i + 1}" placeholder="Jogador ou equipe" value="${esc(t.nome)}">
      ${cfg.times.length < 3 ? "" : `<button class="x" data-a="tira" data-i="${i}" aria-label="Remover">×</button>`}
    </div>`).join("")}
    <p class="peq">Coloquem na ordem da roda, em sentido horário. O primeiro da lista começa como mediador, e o papel passa adiante a cada carta.</p>
    ${cfg.times.length < CORES.length ? `<div class="ops"><button data-a="poe">Adicionar</button></div>` : ""}
  </section>
  <section class="bloco"><h3>Tabuleiro</h3>
    <div class="ops">${[60, 100].map((n) => `<button data-a="casas" data-v="${n}" aria-pressed="${cfg.casas === n}">${n} casas</button>`).join("")}</div>
    <h3>Categorias</h3>
    <div class="ops">${Object.entries(CATS).map(([k, r]) => `<button data-a="cat" data-v="${k}" aria-pressed="${cfg.cats.includes(k)}">${r} (${sobra(k)})</button>`).join("")}</div>
    <p class="peq">${sobra()} de ${BARALHO.length} cartas ainda não saíram.</p>
    ${sobra() < BARALHO.length ? `<div class="ops"><button data-a="zerar">Reembaralhar tudo</button></div>` : ""}
  </section>
  <div class="fim"><button class="go" data-a="comecar">Começar partida</button></div>
</main>`,
      acoes: {
        voltar: () => Hub.abrir(),
        digitou(el) { cfg.times[el.dataset.i].nome = el.value; salvar(); },
        cor(b) {
          const t = cfg.times[b.dataset.i], usadas = cfg.times.map((x) => x.cor);
          for (let k = 1; k <= CORES.length; k++) { const c = (t.cor + k) % CORES.length; if (!usadas.includes(c)) { t.cor = c; break; } }
          salvar(); preparo();
        },
        poe() { cfg.times.push({ nome: "", cor: CORES.findIndex((_, i) => !cfg.times.some((t) => t.cor === i)) }); salvar(); preparo(); },
        tira(b) { cfg.times.splice(b.dataset.i, 1); salvar(); preparo(); },
        casas(b) { cfg.casas = +b.dataset.v; salvar(); preparo(); },
        cat(b) {
          const v = b.dataset.v, tem = cfg.cats.includes(v);
          if (tem && cfg.cats.length === 1) return;
          cfg.cats = tem ? cfg.cats.filter((c) => c !== v) : [...cfg.cats, v];
          salvar(); preparo();
        },
        async zerar() {
          if (await confirmar("Reembaralhar tudo?", "As cartas que já saíram voltam para o baralho e podem aparecer de novo.", "Reembaralhar")) { mem.reembaralhar(); preparo(); }
        },
        comecar: novaPartida,
      },
    });
  }
  function novaPartida() {
    Base.prepararSom(); Base.telaAcesa(true);
    G = { times: JSON.parse(JSON.stringify(cfg.times)), casas: cfg.casas, pos: cfg.times.map(() => 0), acertos: cfg.times.map(() => 0), med: 0, cartas: 0, vistas: [], fase: "mediador", r: null, vencedor: null, volta: null };
    salvar(); mostrar();
  }

  function mostrar() {
    if (!G) return preparo();
    ({ mediador, carta, pontos, venceu })[G.fase]();
  }
  function casca(id, cor, miolo, acoes) {
    const c = CORES[G.times[cor].cor];
    tela({
      id, classe: "turno", fundo: c.c, estilo: `--cor:${c.c};--cor2:${c.e};--sobre:${c.t}`,
      html: `<main><div class="topo"><button class="leve" data-a="sair">Encerrar</button>${G.volta ? `<button class="leve" data-a="desfazer">Desfazer</button>` : ""}</div>${miolo}</main>`,
      acoes: { sair, desfazer, ...acoes },
    });
  }
  async function sair() {
    if (!(await confirmar("Encerrar a partida?", "A partida fica sem vencedor. Os nomes ficam salvos para a próxima.", "Encerrar"))) return;
    G = null; salvar(); Base.telaAcesa(false); preparo();
  }

  // ---------- carta ----------
  function mediador() {
    casca("pf-mediador", G.med, `
      <div class="centro" style="flex:none"><h1>${nm(G.med)} é quem lê</h1><p>Passe o celular para o mediador. Só ele pode olhar a tela durante a carta.</p></div>
      ${mapa()}
      <div class="fim"><button class="go" data-a="pegar">Pegar a carta</button></div>`,
      { pegar() { G.volta = null; abrirCarta(null); } });
  }
  // bonus: índice de quem joga a cartela-bônus, ou null na carta normal
  function abrirCarta(bonus) {
    const c = comprar();
    G.r = { id: c.id, resposta: c.r, cat: c.cat, itens: montar(c), abertas: [], atual: null, azuis: 5, azul: null, bonus, vez: bonus ?? seguinte(G.med), antes: null, fim: null };
    G.fase = "carta"; escondida = true; salvar(); mostrar();
  }

  function abrir(n) {
    const r = G.r;
    if (r.atual !== null || r.abertas.includes(n)) return;
    marcarVolta();
    if (!r.abertas.length) mem.usar(r.id);
    r.abertas.push(n); r.atual = n; r.azul = null;
    const it = r.itens[n - 1];
    bipe(it.t === "dica" ? 660 : 330, 0.1);
    if (it.t === "anda" && andarPorInstrucao(r.vez, it.n)) return;
    salvar(); carta();
  }
  // Devolve true se a instrução levou alguém ao fim.
  function andarPorInstrucao(i, n) {
    const antes = [...G.pos];
    mover(i, n);
    if (G.pos[i] !== FIM()) return false;
    G.r.antes = antes; G.r.fim = { tipo: "instrucao", quem: i }; G.vencedor = i;
    irParaPontos();
    return true;
  }
  function passar() {
    const r = G.r;
    marcarVolta();
    if (r.bonus !== null) return fechar(null);
    if (r.abertas.length === 20) return fechar(null);
    r.vez = seguinte(r.vez, G.med); r.atual = null; r.azul = null;
    salvar(); carta();
  }
  function acertou(i) { marcarVolta(); fechar(i); }

  // Divide os 20 pontos entre quem acertou e o mediador. Ninguém acertou: o mediador leva os 20.
  function fechar(quem) {
    const r = G.r, n = r.abertas.length;
    r.antes = [...G.pos];
    if (quem !== null) G.acertos[quem]++;
    if (r.bonus !== null) {
      const ganho = quem === null ? 0 : BONUS[n];
      if (ganho) mover(quem, ganho);
      r.fim = { tipo: "bonus", quem, ganho, n };
    } else {
      mover(G.med, n);
      if (quem !== null) mover(quem, 20 - n);
      r.fim = { tipo: "carta", quem, ganho: 20 - n, n, bonus: quem !== null && n < 20 && marcas().includes(G.pos[quem]) };
    }
    // Se os dois chegam juntos, vence quem acertou.
    G.vencedor = quem !== null && G.pos[quem] === FIM() ? quem : G.pos[G.med] === FIM() ? G.med : null;
    irParaPontos();
  }
  function irParaPontos() { G.fase = "pontos"; animar = true; salvar(); pontos(); }

  const grande = (n) => (n > 0 ? `Avance ${casas(n)}` : `Volte ${casas(-n)}`);
  function carta() {
    const r = G.r, it = r.atual === null ? null : r.itens[r.atual - 1], ehBonus = r.bonus !== null;
    const outros = G.times.map((_, i) => i);
    const lista = (acao, quais) => `<div class="ops centra">${quais.map((i) => `<button class="sec" data-a="${acao}" data-i="${i}">${nm(i)}</button>`).join("")}</div>`;
    let meio, fim = "";
    if (!it) {
      meio = `<h2 class="centro-t">${nm(r.vez)}, qual número?</h2>
        <div class="nums">${r.itens.map((_, k) => `<button data-a="abrir" data-n="${k + 1}" ${r.abertas.includes(k + 1) ? "disabled" : ""}>${k + 1}</button>`).join("")}</div>`;
      if (!r.abertas.length) fim = `<p class="centro-t">Anuncie a categoria: <strong>${CATS[r.cat]}</strong></p>${ehBonus ? "" : `<button class="sec" data-a="trocar">Trocar de carta</button>`}`;
      else if (ehBonus) fim = `<p class="centro-t">Dica ${r.abertas.length + 1} de 5</p>`;
    } else {
      const texto = { dica: () => esc(it.x), perca: () => "Perca a sua vez", anda: () => grande(it.n), escolhe: () => `Escolha alguém para ${it.n > 0 ? "avançar" : "voltar"} ${casas(Math.abs(it.n))}` }[it.t]();
      const nota = it.t === "anda" ? `${nm(r.vez)}: ${onde(r.vez)}` : it.t === "escolhe" && it.alvo != null ? `${nm(it.alvo)}: ${onde(it.alvo)}` : "";
      meio = `<div class="carta dicona" aria-live="polite"><span class="ficha">${r.atual}</span><span class="palavra">${texto}</span>${nota ? `<span>${nota}</span>` : ""}</div>`;
      if (it.t === "escolhe" && it.alvo == null) fim = `<p class="centro-t">${nm(r.vez)} escolhe:</p>${lista("alvo", outros.filter((i) => i !== r.vez))}`;
      else if (it.t === "perca") fim = `<button class="go" data-a="passar">${ehBonus ? "Fim do bônus" : r.abertas.length === 20 ? "Encerrar a carta" : "Passar a vez"}</button>`;
      else if (r.azul === "quem") fim = `<p class="centro-t">Quem usou a ficha azul?</p>${lista("azulDe", outros.filter((i) => i !== G.med && i !== r.vez))}<button class="leve" data-a="azulNao">Cancelar</button>`;
      else if (r.azul !== null) fim = `<p class="centro-t">Palpite de <strong>${nm(r.azul)}</strong> com a ficha azul</p><div class="fila"><button class="sec" data-a="azulErrou">Errou</button><button class="go" data-a="acertou" data-i="${r.azul}">Acertou</button></div>`;
      else {
        fim = `<p class="centro-t">Palpite de <strong>${nm(r.vez)}</strong></p>
          <div class="fila"><button class="sec" data-a="passar">${ehBonus ? "Errou" : "Errou ou passou"}</button><button class="go" data-a="acertou" data-i="${r.vez}">Acertou</button></div>`;
        if (ehBonus) { if (r.abertas.length < 5) fim += `<button class="sec" data-a="outra">Pedir outra dica</button>`; }
        else if (it.t === "dica" && G.times.length > 2) fim += `<button class="sec azulf" data-a="azul" ${r.azuis ? "" : "disabled"}><i></i>Ficha azul (${r.azuis})</button>`;
      }
    }
    const lidas = r.abertas.filter((n) => n !== r.atual && r.itens[n - 1].t === "dica").reverse();
    casca("pf-carta", r.vez, `
      <button class="resposta" data-a="esconder"><span class="cat">${ehBonus ? "Bônus: " : ""}${CATS[r.cat]}</span>${escondida ? `<span><strong>Resposta escondida</strong><small>Toque para ver</small></span>` : `<span><strong>${esc(r.resposta)}</strong><small>Toque para esconder</small></span>`}</button>
      ${meio}
      <div class="fim">${fim}</div>
      ${lidas.length ? `<section class="bloco lidas"><h3>Dicas já lidas</h3>${lidas.map((n) => `<div class="res"><span class="ficha">${n}</span><span>${esc(r.itens[n - 1].x)}</span></div>`).join("")}</section>` : ""}`,
      {
        esconder() { escondida = !escondida; carta(); },
        trocar() { abrirCarta(null); },
        abrir: (b) => abrir(+b.dataset.n),
        passar, acertou: (b) => acertou(+b.dataset.i),
        outra() { marcarVolta(); r.atual = null; salvar(); carta(); },
        alvo(b) {
          marcarVolta(); it.alvo = +b.dataset.i;
          if (!andarPorInstrucao(it.alvo, it.n)) { salvar(); carta(); }
        },
        azul() { r.azul = "quem"; salvar(); carta(); },
        azulNao() { r.azul = null; salvar(); carta(); },
        azulDe(b) { marcarVolta(); r.azul = +b.dataset.i; r.azuis--; salvar(); carta(); },
        azulErrou() { marcarVolta(); r.azul = null; salvar(); carta(); },
      });
  }

  // ---------- pontos ----------
  async function pontos() {
    const r = G.r, f = r.fim, anda = animar;
    animar = false;
    const linhas = f.tipo === "instrucao" ? [`${nm(f.quem)} chegou ao fim com a instrução da carta.`]
      : f.tipo === "bonus" ? [f.quem === null ? `${nm(r.bonus)} não acertou a cartela-bônus.` : `${nm(f.quem)} acertou com ${f.n} ${f.n === 1 ? "dica" : "dicas"} e anda ${casas(f.ganho)}.`]
      : [f.quem === null ? "Ninguém acertou." : `${nm(f.quem)} acertou e anda ${casas(f.ganho)}.`, `${nm(G.med)}, quem leu, anda ${casas(f.n)}.`];
    const prox = seguinte(G.med);
    const botao = G.vencedor !== null ? ["acabou", "Ver o resultado"] : f.bonus ? ["bonus", "Abrir a cartela-bônus"] : ["proxima", `Próximo a ler: ${nm(prox)}`];
    casca("pf-pontos", f.quem ?? r.bonus ?? G.med, `
      <div class="centro" style="flex:none;gap:8px"><h1>${esc(r.resposta)}</h1>${linhas.map((l) => `<p>${l}</p>`).join("")}</div>
      ${mapa(anda ? r.antes : G.pos)}
      <div class="fim">${f.bonus && !anda ? `<p class="centro-t">${nm(f.quem)} caiu na casa "?": até 5 dicas e um palpite. ${nm(G.med)} continua lendo.</p>` : ""}
        <button class="go" id="segue" data-a="${botao[0]}" ${anda ? "disabled" : ""}>${anda ? "Andando..." : botao[1]}</button></div>`,
      {
        bonus() { G.volta = null; abrirCarta(f.quem); },
        proxima() { G.volta = null; G.cartas++; G.med = prox; G.fase = "mediador"; G.r = null; salvar(); mostrar(); },
        acabou() { G.volta = null; G.cartas++; G.fase = "venceu"; salvar(); mostrar(); },
      });
    if (!anda) return;
    const estado = G, viva = () => G === estado && G.r === r && G.fase === "pontos" && !!document.getElementById("segue");
    const pos = [...r.antes];
    // Quem leu anda primeiro; quem acertou, por último.
    for (const i of [G.med, ...G.times.map((_, k) => k).filter((k) => k !== G.med)]) {
      if (pos[i] === G.pos[i]) continue;
      await Tabuleiro.andar(i, pos, G.pos[i], FIM() + 1, viva);
      pos[i] = G.pos[i];
    }
    if (viva()) pontos();
  }

  function venceu() {
    const i = G.vencedor, c = CORES[G.times[i].cor], ordem = G.times.map((_, k) => k).sort((a, b) => (b === i) - (a === i) || G.pos[b] - G.pos[a]);
    [523, 659, 784, 1047].forEach((f, k) => bipe(f, 0.22, k * 0.14));
    Base.telaAcesa(false);
    const sairDaqui = () => { G = null; salvar(); };
    tela({
      id: "pf-venceu", classe: "turno", fundo: c.c, estilo: `--cor:${c.c};--cor2:${c.e};--sobre:${c.t}`,
      html: `${Tabuleiro.confete()}<main><div class="centro" style="flex:none;padding-top:24px"><h1>${nm(i)} venceu!</h1><p>${G.cartas} ${G.cartas === 1 ? "carta jogada" : "cartas jogadas"}</p></div>
        ${mapa()}
        <div class="bloco">${ordem.map((k) => `<div class="res" style="color:var(--tinta)"><strong>${nm(k)}</strong><span>${G.acertos[k]} ${G.acertos[k] === 1 ? "acerto" : "acertos"}, ${onde(k)}</span></div>`).join("")}</div>
        <div class="fim"><button class="go" data-a="revanche">Revanche</button><button class="sec" data-a="inicio">Voltar aos jogos</button></div></main>`,
      acoes: { revanche() { sairDaqui(); novaPartida(); }, inicio() { sairDaqui(); Hub.abrir(); } },
    });
  }

  return { abrir: mostrar, sobra: () => sobra(), emAndamento: () => !!G, aoMudarBaralho: mem.aoMudar,
    estado: () => ({ partida: G, cfg }), restaurar(d) { if (!G && d?.partida) { Object.assign(cfg, d.cfg); G = d.partida; } } };
})();
