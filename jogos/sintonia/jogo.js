// Sintonia: o Psíquico vê onde está o alvo, fecha a tampa e dá uma dica; o time gira o ponteiro.
// Ângulos em graus: 0 é a ponta esquerda, 90 o topo e 180 a ponta direita.
const Sintonia = (() => {
  const { esc, ler, gravar, tela, confirmar, bipe, vibrar, sortear, CORES } = Base;
  const META = 10, CARTAS_COOP = 7;
  const FATIA = 8; // cada uma das 5 fatias do alvo (2, 3, 4, 3, 2)

  // ---------- baralho ----------
  const BARALHO = window.CARTAS_ST.flatMap((p) => p.cartas.trim().split("\n")).map((l) => {
    const [e, d] = l.split("|").map((s) => s.trim());
    return { id: `${e}|${d}`.toLowerCase(), e, d };
  });
  const mem = Base.memoria("st");
  Nuvem.ligar("st", mem);
  const sobra = () => BARALHO.filter((c) => !mem.quando(c.id)).length;
  // Inédita e que não apareceu na partida. Sem inéditas, voltam as que saíram há mais tempo.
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
  const cfg = Object.assign({ modo: "times", comeca: 0, times: [{ nome: "", gente: "", cor: 5 }, { nome: "", gente: "", cor: 3 }] }, ler("st.cfg", {}));
  let J = ler("st.partida", null);
  let aberta = false;  // tampa aberta para o Psíquico; recarregar a página fecha
  let ocupado = false; // roleta ou tampa em movimento
  const salvar = () => { gravar("st.cfg", cfg); gravar("st.partida", J); };
  const coop = () => J.modo === "coop";
  const nomeDe = (t) => t.nome.trim() || `Time ${CORES[t.cor].n}`;
  const nm = (i) => (coop() ? "Grupo" : esc(nomeDe(J.times[i])));
  const gente = (t) => t.gente.split(",").map((s) => s.trim()).filter(Boolean);
  const psiquico = () => { const g = gente(J.times[J.vez]); return g.length ? esc(g[J.vezes[J.vez] % g.length]) : ""; };
  const pontos = (n) => `${n} ${n === 1 ? "ponto" : "pontos"}`;
  const valor = () => { const d = Math.abs(J.pont - J.alvo) / FATIA; return d <= 0.5 ? 4 : d <= 1.5 ? 3 : d <= 2.5 ? 2 : 0; };
  let ultimoToque = 0;
  const cedo = () => { const n = Date.now(); if (ocupado || n - ultimoToque < 450) return true; ultimoToque = n; return false; };
  const parado = matchMedia("(prefers-reduced-motion:reduce)").matches;
  // Espera a animação e só segue se a tela ainda for a mesma.
  function depois(ms, f) {
    ocupado = true;
    const j = J;
    setTimeout(() => { ocupado = false; if (J && J === j) f(); }, parado ? 0 : ms);
  }

  // ---------- roleta ----------
  const xy = (a, r) => { const g = (a * Math.PI) / 180; return `${(200 - r * Math.cos(g)).toFixed(2)} ${(200 - r * Math.sin(g)).toFixed(2)}`; };
  const fatia = (a, b, cor) => `<path d="M200 200L${xy(a, 170)}A170 170 0 0 1 ${xy(b, 170)}z" fill="${cor}"/>`;
  const TONS = [[2, "#ffc629"], [3, "#ff8a3d"], [4, "#1f5fd0"], [3, "#ff8a3d"], [2, "#ffc629"]];
  const alvoSvg = () => TONS.map(([v, cor], i) => {
    const a = J.alvo + (i - 2.5) * FATIA;
    return `${fatia(a, a + FATIA, cor)}<text transform="translate(${xy(a + FATIA / 2, 150)}) rotate(${a + FATIA / 2 - 90})" text-anchor="middle" dominant-baseline="central" fill="${v === 4 ? "#fff" : "#1f1a2e"}">${v}</text>`;
  }).join("");
  const DENTES = Array.from({ length: 40 }, (_, i) => `<circle cx="${(200 + 186 * Math.cos((i * Math.PI) / 20)).toFixed(1)}" cy="${(200 + 186 * Math.sin((i * Math.PI) / 20)).toFixed(1)}" r="11"/>`).join("");
  // comAlvo: só entra na página quando a tampa vai abrir. pont: null esconde o ponteiro.
  function roleta({ comAlvo = false, abriu = false, pont = null, arrasta = false }) {
    const rotulo = `Roleta de ${esc(J.carta.e)} a ${esc(J.carta.d)}`;
    return `<div class="sint">
      <svg id="str" viewBox="0 0 400 262" class="${abriu ? "abriu" : ""}${arrasta ? " arrasta" : ""}" ${arrasta
        ? `role="slider" tabindex="0" aria-label="Ponteiro. ${rotulo}" aria-valuemin="0" aria-valuemax="180" aria-valuenow="${Math.round(pont)}"`
        : `role="img" aria-label="${rotulo}${comAlvo ? `. Centro do alvo em ${Math.round(J.alvo / 1.8)}% do caminho para a direita` : ", tampa fechada"}"`}>
        <defs><clipPath id="stc"><path d="M30 200A170 170 0 0 1 370 200z"/></clipPath></defs>
        <g class="aro" fill="#fff"><circle cx="200" cy="200" r="186"/>${DENTES}</g>
        <circle cx="200" cy="200" r="181" fill="#1f1a2e"/>
        <g clip-path="url(#stc)">
          <rect x="30" y="30" width="340" height="170" fill="#fff6e0"/>
          <g class="alvo">${comAlvo ? alvoSvg() : ""}</g>
          <g class="tampa"><path d="M28 201A172 172 0 0 1 372 201z" fill="#58c9ad"/><path d="M46 201A154 154 0 0 1 354 201" fill="none" stroke="#46b497" stroke-width="4"/>
            <g fill="none" stroke="#46b497" stroke-width="4" stroke-linecap="round"><path d="M150 150q18-22 0-44M250 150q-18-22 0-44M128 162q30-34 0-68M272 162q-30-34 0-68"/></g></g>
        </g>
        <path d="M19 200h362" stroke="#1f1a2e" stroke-width="5"/>
        ${pont === null ? "" : `<g id="stp" transform="rotate(${pont - 90} 200 200)"><path d="M193 200L197.500 44q2.500-6 5 0L207 200z" fill="#e23d28" stroke="#fff" stroke-width="2.500"/></g>`}
        <circle cx="200" cy="206" r="33" fill="#8f1f12"/><circle cx="200" cy="200" r="33" fill="#e23d28"/><circle cx="200" cy="200" r="21" fill="none" stroke="#ff8a78" stroke-width="3"/>
      </svg>
      <div class="pontas"><strong><i aria-hidden="true">←</i>${esc(J.carta.e)}</strong><strong><i aria-hidden="true">→</i>${esc(J.carta.d)}</strong></div>
    </div>`;
  }
  const svg = () => document.getElementById("str");
  function ligarPonteiro() {
    const s = svg();
    let pego = false, tique = Math.round(J.pont / 6);
    const por = (a) => {
      J.pont = Math.min(180, Math.max(0, Math.round(a * 2) / 2));
      document.getElementById("stp").setAttribute("transform", `rotate(${J.pont - 90} 200 200)`);
      s.setAttribute("aria-valuenow", Math.round(J.pont));
      const t = Math.round(J.pont / 6);
      if (t !== tique) { tique = t; bipe(420, 0.02); }
    };
    const seguir = (e) => {
      const r = s.getBoundingClientRect(), k = 400 / r.width;
      const a = (Math.atan2(200 - (e.clientY - r.top) * k, 200 - (e.clientX - r.left) * k) * 180) / Math.PI;
      por(a < -90 ? 180 : a);
    };
    s.addEventListener("pointerdown", (e) => { pego = true; try { s.setPointerCapture(e.pointerId); } catch {} seguir(e); });
    s.addEventListener("pointermove", (e) => { if (pego) seguir(e); });
    for (const n of ["pointerup", "pointercancel"]) s.addEventListener(n, () => { pego = false; salvar(); });
    s.addEventListener("keydown", (e) => {
      const d = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key];
      if (d) { e.preventDefault(); por(J.pont + d); salvar(); }
    });
    return por;
  }

  // ---------- preparo ----------
  function preparo() {
    const times = cfg.modo === "times", lista = times ? cfg.times : cfg.times.slice(0, 1);
    tela({
      id: "st-preparo",
      html: `<main>
  <div class="topo"><button class="leve" data-a="voltar">Voltar</button></div>
  <h1>Sintonia</h1>
  <section class="bloco"><h2>Modo</h2>
    <div class="ops"><button data-a="modo" data-v="times" aria-pressed="${times}">Dois times</button><button data-a="modo" data-v="coop" aria-pressed="${!times}">Todos juntos</button></div>
    <p class="peq">${times ? `Vence o time que chegar primeiro a ${META} pontos. Bom a partir de 4 pessoas.` : `Para 2 ou 3 pessoas, ou para jogar sem disputa: ${CARTAS_COOP} cartas para fazer o máximo de pontos.`}</p></section>
  <section class="bloco"><h2>${times ? "Times" : "Quem joga"}</h2>
    ${lista.map((t, i) => (times ? `<div class="time" style="--c:${CORES[t.cor].c}">
      <button class="cor" data-a="cor" data-i="${i}" aria-label="Trocar a cor: ${CORES[t.cor].n}"></button>
      <input class="nome" style="grid-column:2/-1" id="st${i}" data-i="${i}" data-c="nome" maxlength="20" autocomplete="off" aria-label="Nome do time ${i + 1}" placeholder="Time ${CORES[t.cor].n}" value="${esc(t.nome)}">` : `<div class="campo">`)
      + `<input class="gente" id="stg${i}" data-i="${i}" data-c="gente" autocomplete="off" aria-label="Jogadores${times ? ` do time ${i + 1}` : ""}" placeholder="Jogadores, separados por vírgula" value="${esc(t.gente)}"></div>`).join("")}
    <p class="peq">Com os nomes, o app avisa quem é o Psíquico da vez. É opcional.</p>
    ${times ? `<h3>Quem começa</h3><div class="ops">${cfg.times.map((t, i) => `<button data-a="comeca" data-i="${i}" id="stq${i}" aria-pressed="${cfg.comeca === i}">${esc(nomeDe(t))}</button>`).join("")}</div><p class="peq">O outro time sai com 1 ponto, para compensar.</p>` : ""}
  </section>
  <section class="bloco"><h2>Como joga</h2>
    <ol class="regras">
      <li>O Psíquico gira a roleta, abre a tampa e vê onde caiu o alvo. Só ele olha.</li>
      <li>Ele fecha a tampa e dá uma dica que combine com aquele ponto entre os dois opostos. Depois, silêncio e cara de paisagem.</li>
      <li>O time discute e gira o ponteiro para onde acha que está o centro do alvo.</li>
      ${times ? "<li>O outro time aposta: o centro está à esquerda ou à direita do ponteiro? Acertou, ganha 1 ponto.</li>" : ""}
      <li>A tampa abre: a fatia onde o ponteiro parou vale 2, 3 ou 4 pontos.${times ? "" : " Na fatia do 4, valem 3 pontos e entra uma carta extra."}</li>
    </ol>
    <details><summary>Sobre a dica</summary><ul class="regras">
      <li>Exemplo: entre Gelado e Pelando, com o alvo um pouco à direita do meio, "banho de piscina aquecida".</li>
      <li>Não use as palavras da carta nem números que entreguem a posição, como "70%".</li>
      <li>Uma ideia só, curta.</li></ul></details>
    <p class="peq">${sobra()} de ${BARALHO.length} cartas ainda não saíram.</p>
    ${sobra() < BARALHO.length ? `<div class="ops"><button data-a="zerar">Reembaralhar tudo</button></div>` : ""}
  </section>
  <div class="fim"><button class="go" data-a="comecar">Começar partida</button></div>
</main>`,
      acoes: {
        voltar: () => Hub.abrir(),
        modo(b) { cfg.modo = b.dataset.v; salvar(); preparo(); },
        comeca(b) { cfg.comeca = +b.dataset.i; salvar(); preparo(); },
        digitou(el) {
          const i = +el.dataset.i; cfg.times[i][el.dataset.c] = el.value; salvar();
          const q = document.getElementById("stq" + i); if (q) q.textContent = nomeDe(cfg.times[i]);
        },
        cor(b) {
          const t = cfg.times[b.dataset.i], usadas = cfg.times.map((x) => x.cor);
          do t.cor = (t.cor + 1) % CORES.length; while (usadas.includes(t.cor));
          salvar(); preparo();
        },
        async zerar() {
          if (await confirmar("Reembaralhar tudo?", "As cartas que já saíram voltam para o baralho e podem aparecer de novo.", "Reembaralhar")) { mem.reembaralhar(); preparo(); }
        },
        comecar: () => novaPartida(cfg.comeca, [0, 0]),
      },
    });
  }

  function novaPartida(comeca, vitorias) {
    Base.prepararSom(); Base.telaAcesa(true);
    const c = cfg.modo === "coop";
    J = { modo: cfg.modo, times: JSON.parse(JSON.stringify(cfg.times)), comeca: c ? 0 : comeca, vez: c ? 0 : comeca, pts: c ? [0, 0] : [0, 1].map((i) => (i === comeca ? 0 : 1)),
      vezes: [0, 0], vistas: [], cartas: CARTAS_COOP, feitas: 0, extra: 0, moscas: 0, vitorias };
    novaRodada();
  }
  function novaRodada() {
    Object.assign(J, { fase: "passa", carta: comprar(), alvo: null, viu: false, pont: 90, dica: "", palp: null, ganho: null });
    aberta = false; salvar(); mostrar();
  }

  // ---------- partida ----------
  function mostrar() { if (!J) return preparo(); ({ passa, psi, time, rival, revela, venceu })[J.fase](); }
  function casca(id, miolo, acoes, cor = J.vez, extra = "") {
    const c = CORES[J.times[cor].cor];
    tela({ id, classe: "turno", fundo: c.c, estilo: `--cor:${c.c};--cor2:${c.e};--sobre:${c.t}`, html: `${extra}<main class="cn">${miolo}</main>`, acoes: { sair, ...acoes } });
  }
  async function sair() {
    if (!(await confirmar("Encerrar a partida?", "O placar desta partida será perdido.", "Encerrar"))) return;
    J = null; aberta = false; salvar(); Base.telaAcesa(false); preparo();
  }
  const placar = () => (coop()
    ? `<div class="duelo um"><div class="ativo"><b style="background:var(--tinta)">${J.pts[0]}</b><span>${J.pts[0] === 1 ? "ponto" : "pontos"}<small>Carta ${Math.min(J.feitas + (J.fase === "revela" ? 0 : 1), J.cartas)} de ${J.cartas}</small></span></div></div>`
    : `<div class="duelo">${[0, 1].map((i) => `<div class="${J.vez === i && J.fase !== "venceu" ? "ativo" : ""}"><b style="background:${CORES[J.times[i].cor].c};color:${CORES[J.times[i].cor].t}">${J.pts[i]}</b><span>${nm(i)}<small>${J.extra ? "desempate" : J.pts[i] >= META ? pontos(J.pts[i]) : J.pts[i] === META - 1 ? "falta 1" : `faltam ${META - J.pts[i]}`}</small></span></div>`).join("")}</div>`);
  const topo = (dir = "") => `<div class="topo"><button class="leve" data-a="sair">Encerrar</button><span>${dir}</span></div>`;

  function passa() {
    const p = psiquico();
    casca("st-passa", `${topo(J.extra ? "Rodada de desempate" : "")}${placar()}
      <div class="centro"><p>${coop() ? "Próxima carta" : `Vez do ${nm(J.vez).replace(/^Time /, "time ")}`}</p>
        <h1>${p ? `${p} é o Psíquico` : "Escolham o Psíquico da vez"}</h1>
        <p>${p ? `Passe o celular para ${p}.` : "Passe o celular para essa pessoa."} Só ela pode olhar a próxima tela.</p></div>
      <div class="fim"><button class="go" data-a="vai">Sou o Psíquico</button></div>`,
      { vai() { if (cedo()) return; J.fase = "psi"; salvar(); psi(); } });
  }

  const norma = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().split(/[^a-z0-9]+/).filter((x) => x.length > 3);
  function dicaRuim(s) {
    if (/\d\s*(%|por cento)/i.test(s)) return "Número que entrega a posição não vale.";
    const carta = new Set(norma(`${J.carta.e} ${J.carta.d}`)), p = norma(s).find((x) => carta.has(x));
    return p ? "Não vale usar palavra que está na carta." : "";
  }

  // Tela do Psíquico: gira, abre a tampa, pensa na dica e fecha.
  function psi() {
    const girou = J.alvo !== null;
    casca("st-psi", `<div class="topo"><h2>Só para o Psíquico</h2><button class="leve" data-a="sair">Encerrar</button></div>
      ${roleta({ comAlvo: aberta, abriu: aberta })}
      <p class="centro-t recado" role="status">${aberta ? "O alvo está aí. Pense em algo que fique nesse ponto entre os dois lados." : !girou ? "Confira a carta e gire a roleta." : "Ninguém mais olhando? Abra a tampa."}</p>
      <div class="fim dica">${aberta ? `<input id="std" maxlength="60" autocomplete="off" aria-label="Dica (opcional)" placeholder="Escreva a dica ou fale em voz alta" value="${esc(J.dica)}">
        <p class="peq centro-t erro" id="ste" role="alert"></p><button class="go" data-a="fecha">Fechar a tampa</button>`
      : girou ? `<button class="go" data-a="abre">Abrir a tampa</button>${J.viu ? "" : `<button class="sec" data-a="gira">Girar de novo</button>`}`
      : `<button class="go" data-a="gira">Girar a roleta</button><button class="sec" data-a="troca">Trocar a carta</button>`}</div>`,
      {
        digitou(el) { J.dica = el.value; salvar(); },
        troca() { if (cedo()) return; J.carta = comprar(); salvar(); psi(); },
        gira() {
          if (cedo() || J.viu) return;
          // A fatia do 4 precisa caber inteira.
          J.alvo = FATIA / 2 + Math.random() * (180 - FATIA); salvar();
          svg().classList.add("girando");
          for (let k = 0, t = 0; k < 16; k++, t += 0.03 + k * 0.006) bipe(520, 0.025, t);
          depois(1300, psi);
        },
        abre() {
          if (cedo()) return;
          aberta = true; J.viu = true; mem.usar(J.carta.id); salvar();
          document.querySelector("#str .alvo").innerHTML = alvoSvg();
          svg().classList.add("abriu"); bipe(660, 0.08); bipe(880, 0.1, 0.09);
          depois(650, psi);
        },
        fecha() {
          if (cedo()) return;
          const e = dicaRuim(J.dica);
          if (e) { document.getElementById("ste").textContent = e; return; }
          aberta = false; J.dica = J.dica.trim(); J.fase = "time"; salvar();
          document.activeElement?.blur();
          svg().classList.remove("abriu"); bipe(440, 0.1);
          depois(650, time);
        },
      });
  }

  const dicona = () => `<div class="pistona centra"><strong>${J.dica ? `“${esc(J.dica)}”` : "Dica falada pelo Psíquico"}</strong></div>`;
  function time() {
    casca("st-time", `${topo()}${placar()}${dicona()}
      ${roleta({ pont: J.pont, arrasta: true })}
      <p class="centro-t recado">Arrastem o ponteiro até onde está o centro do alvo. ${psiquico() || "O Psíquico"} não fala nem faz careta.</p>
      <div class="fim"><div class="ajuste"><button class="sec" data-a="menos" aria-label="Um pouco para a esquerda">←</button><span>Ajuste fino</span><button class="sec" data-a="mais" aria-label="Um pouco para a direita">→</button></div>
        <button class="go" data-a="trava">Travar o ponteiro</button></div>`,
      {
        menos() { por(J.pont - 1); salvar(); }, mais() { por(J.pont + 1); salvar(); },
        trava() { if (cedo()) return; if (coop()) return revelar(); J.fase = "rival"; salvar(); rival(); },
      });
    const por = ligarPonteiro();
  }

  function rival() {
    const r = 1 - J.vez;
    casca("st-rival", `${topo()}${placar()}${dicona()}
      ${roleta({ pont: J.pont })}
      <div class="centro-t"><h2>${nm(r)}: para que lado?</h2><p>Onde está o centro do alvo? Vale 1 ponto.</p></div>
      <div class="fim"><div class="fila lados"><button class="sec" data-a="lado" data-v="E" aria-pressed="${J.palp === "E"}">← Esquerda</button><button class="sec" data-a="lado" data-v="D" aria-pressed="${J.palp === "D"}">Direita →</button></div>
        <button class="go" data-a="abre" ${J.palp ? "" : "disabled"}>Abrir a tampa</button></div>`,
      { lado(b) { J.palp = b.dataset.v; salvar(); rival(); }, abre() { if (!cedo()) revelar(); } }, r);
  }

  function revelar() {
    const v = valor();
    // Dentro da fatia do 4 o centro não está de nenhum lado: o palpite não pontua.
    const lado = !coop() && v !== 4 && J.palp === (J.alvo > J.pont ? "D" : "E") ? 1 : 0;
    J.ganho = { v, lado };
    if (coop()) {
      J.pts[0] += v === 4 ? 3 : v; J.feitas++;
      if (v === 4) { J.cartas++; J.moscas++; }
    } else {
      J.pts[J.vez] += v; J.pts[1 - J.vez] += lado;
      if (J.extra) J.extra--;
    }
    J.fase = "revela"; salvar(); revela(true);
  }
  // Fim: alguém chegou à meta e não há empate. Empatou, cada time joga mais uma rodada.
  const acabou = () => (coop() ? J.feitas >= J.cartas : Math.max(...J.pts) >= META && !J.extra && J.pts[0] !== J.pts[1]);

  function revela(anima = false) {
    const { v, lado } = J.ganho, r = 1 - J.vez;
    const frase = { 4: "Na mosca!", 3: "Quase no centro!", 2: "Pegou na beirada", 0: "Passou longe" }[v];
    const empate = !coop() && !acabou() && Math.max(...J.pts) >= META && !J.extra;
    casca("st-revela", `${topo()}${placar()}${dicona()}
      ${roleta({ comAlvo: true, abriu: !anima, pont: J.pont })}
      <div class="centro-t resultado" role="status"><h1>${frase}</h1>
        <p>${coop() ? (v === 4 ? "+3 pontos e uma carta extra." : `+${pontos(v)}.`)
          : `${nm(J.vez)}: +${v}. ${nm(r)}: +${lado}${lado ? ", acertou o lado" : v === 4 ? ", ponteiro no centro não tem lado" : ", errou o lado"}.`}</p>
        ${empate ? "<p><strong>Empate! Cada time joga mais uma rodada.</strong></p>" : ""}</div>
      <div class="fim"><button class="go" data-a="segue">${acabou() ? "Ver o resultado" : "Próxima rodada"}</button></div>`,
      {
        segue() {
          if (cedo()) return;
          if (acabou()) {
            J.fase = "venceu"; if (!coop()) J.vitorias[J.pts[0] > J.pts[1] ? 0 : 1]++;
            salvar(); return venceu();
          }
          if (empate) J.extra = 2;
          J.vezes[J.vez]++; if (!coop()) J.vez = r;
          novaRodada();
        },
      });
    if (!anima) return;
    const res = document.querySelector(".resultado"), duelo = document.querySelector(".duelo");
    res.style.visibility = duelo.style.visibility = "hidden";
    svg().getBoundingClientRect(); // fecha a tampa na tela antes de animar
    svg().classList.add("abriu");
    depois(800, () => {
      res.style.visibility = duelo.style.visibility = "";
      if (v === 4) { [523, 659, 784, 1047].forEach((f, k) => bipe(f, 0.16, k * 0.1)); vibrar([80, 60, 160]); }
      else if (v) { bipe(660, 0.12); bipe(880, 0.16, 0.12); } else { bipe(220, 0.35); vibrar(200); }
    });
  }

  function venceu() {
    [523, 659, 784, 1047].forEach((f, k) => bipe(f, 0.22, k * 0.14));
    const g = J.pts[0] > J.pts[1] ? 0 : 1, media = J.pts[0] / J.feitas;
    const nota = media >= 2.6 ? "Vocês leem pensamento." : media >= 2 ? "Sintonia fina." : media >= 1.2 ? "Quase na mesma estação." : "Tem chiado nessa linha. Tentem outra!";
    casca("st-venceu", `<div class="centro"><h1>${coop() ? pontos(J.pts[0]) : `${nm(g)} venceu!`}</h1>
      ${coop() ? `<p>${nota}</p><p>${J.feitas} cartas, ${J.moscas} na mosca.</p>` : `${placar()}<p>Partidas: ${nm(0)} ${J.vitorias[0]} x ${J.vitorias[1]} ${nm(1)}</p>`}</div>
      <div class="fim"><button class="go" data-a="revanche">${coop() ? "Jogar de novo" : "Revanche"}</button><button class="sec" data-a="inicio">Voltar aos jogos</button></div>`,
      {
        revanche() { if (cedo()) return; cfg.modo = J.modo; novaPartida(1 - J.comeca, J.vitorias); },
        inicio() { J = null; salvar(); Base.telaAcesa(false); Hub.abrir(); },
      }, coop() ? 0 : g, Tabuleiro.confete());
  }

  return { abrir: mostrar, sobra, emAndamento: () => !!J, aoMudarBaralho: mem.aoMudar,
    estado: () => ({ partida: J, cfg }), restaurar(d) { if (!J && d?.partida) { Object.assign(cfg, d.cfg); J = d.partida; } } };
})();
