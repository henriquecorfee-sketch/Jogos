// Impostor: todos sabem a palavra (ou recebem a mesma pergunta), menos o impostor. Um celular, passado de mão em mão.
const Impostor = (() => {
  const { esc, ler, gravar, tela, confirmar, bipe, vibrar, sortear } = Base;
  const MIN = 3, MAX = 20;
  const MODOS = { fixo: "Fixo", aleatorio: "Aleatório", caos: "Caos", pers: "Personalizado" };
  const JOGOS_IM = {
    pal: { n: "Impostor", grupos: window.IMPOSTOR_CATS, chave: "palavras", tit: "Categorias", cor: "#c9a0f0" },
    per: { n: "Jogo de perguntas", grupos: window.IMPOSTOR_BARALHOS, chave: "perguntas", tit: "Baralhos", cor: "#62d6bd" },
  };
  const REGRAS = {
    pal: [["categoria", "Mostrar categoria", "Todos veem a categoria da palavra, até o impostor"], ["dica", "Mostrar dica", "Só o impostor recebe uma pista vaga"], ["conhecem", "Os impostores se conhecem", "Cada um vê o nome dos outros"], ["nunca", "O impostor nunca começa", "Quem dá a primeira pista sabe a palavra"]],
    per: [["sabe", "O impostor sabe o seu papel", "Desligado, nem ele desconfia"], ["conhecem", "Os impostores se conhecem", "Precisa da regra de cima ligada"], ["semgrupo", "Pular perguntas “Quem neste grupo”", ""]],
  };

  // ---------- baralho ----------
  const BARALHO = { pal: [], per: [] };
  for (const p of window.CARTAS_IM) {
    for (const [g, x] of Object.entries(p.palavras || {})) for (const i of x.split(";")) {
      const [a, b, img] = i.split(" = ").map((s) => s.trim());
      BARALHO.pal.push({ id: `${g}:${a}`.toLowerCase(), g, a, b, img });
    }
    for (const [g, x] of Object.entries(p.perguntas || {})) for (const l of x.trim().split("\n")) {
      const [a, b] = l.split("|").map((s) => s.trim());
      BARALHO.per.push({ id: `p:${a}`.toLowerCase(), g, a, b });
    }
  }
  const mem = Base.memoria("im");
  Nuvem.ligar("im", mem);
  const TOTAL = BARALHO.pal.length + BARALHO.per.length;
  const sobra = () => [...BARALHO.pal, ...BARALHO.per].filter((c) => !mem.quando(c.id)).length;
  const natal = () => { const d = new Date(), m = d.getMonth(); return m === 11 || (m === 0 && d.getDate() <= 10); };

  // ---------- estado ----------
  const cfg = Object.assign({ jogo: "pal", jog: [], recentes: [], grupos: [], meus: [], imagens: true }, ler("im.cfg", {}));
  cfg.pal = Object.assign({ modo: "fixo", num: 0, min: 1, max: 2, sel: [], categoria: true, dica: true, conhecem: true, nunca: false }, cfg.pal);
  cfg.per = Object.assign({ modo: "fixo", num: 0, min: 1, max: 2, sel: [], sabe: false, conhecem: false, semgrupo: false }, cfg.per);
  let J = ler("im.partida", null);
  let folha = null, viu = false, votos = [], rascunho = "", nova = null, editaRec = false, aviso = "";
  const salvar = () => { gravar("im.cfg", cfg); gravar("im.partida", J); };
  const R = () => cfg[cfg.jogo];
  const lista = (l) => (l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} e ${l[l.length - 1]}`);
  const quantos = (n) => `${n} ${n === 1 ? "impostor" : "impostores"}`;
  let ultimoToque = 0;
  const cedo = () => { const n = Date.now(); if (n - ultimoToque < 400) return true; ultimoToque = n; return false; };

  // 0 em num quer dizer "o recomendado para este tanto de gente".
  const gente = () => Math.max(MIN, cfg.jog.length);
  const recomendado = (n = gente()) => (n < 6 ? 1 : n < 9 ? 2 : n < 13 ? 3 : 4);
  const limita = (v, a, b) => Math.min(b, Math.max(a, v));
  const fixo = () => limita(R().num || recomendado(), 1, gente() - 1);
  function faixa() {
    const r = R(), n = gente();
    if (r.modo === "fixo") return [fixo(), fixo()];
    if (r.modo === "aleatorio") return [1, Math.max(2, Math.floor(n / 2))];
    if (r.modo === "caos") return [0, n];
    const a = limita(r.min, 1, n - 1);
    return [a, limita(r.max, a, n - 1)];
  }
  const vale = (k) => R()[k] && !(cfg.jogo === "per" && k === "conhecem" && !R().sabe);
  const ativas = () => REGRAS[cfg.jogo].filter(([k]) => vale(k)).length;

  // Categorias à venda no menu: as do jogo (Natal só na época) e as criadas pela pessoa.
  const grupos = (t = cfg.jogo) => [
    ...cfg.meus.filter((m) => m.t === t).map((m) => ({ k: m.k, n: m.n, meu: true })),
    ...Object.entries(JOGOS_IM[t].grupos).filter(([, g]) => !g.epoca || natal()).map(([k, g]) => ({ k, ...g })),
  ];
  const escolhidos = () => grupos().filter((g) => R().sel.includes(g.k));
  // Nada marcado = tudo, menos os baralhos de adultos e os infantis, que repetem palavras.
  const emJogo = () => { const e = escolhidos(); return e.length ? e : grupos().filter((g) => !g.adulto && !g.familia); };
  const cartasMinhas = (m) => m.itens.map((l) => { const [a, b] = l.split("|").map((s) => s.trim()); return { id: `${m.k}:${l}`.toLowerCase(), g: m.k, a, b: b || "" }; });
  function comprar() {
    const ks = emJogo().map((g) => g.k), t = cfg.jogo;
    let op = [...BARALHO[t], ...cfg.meus.filter((m) => m.t === t).flatMap(cartasMinhas)].filter((c) => ks.includes(c.g));
    if (t === "per" && R().semgrupo) { const s = op.filter((c) => !/neste grupo/i.test(c.a + c.b)); if (s.length) op = s; }
    const novas = op.filter((c) => !mem.quando(c.id));
    if (novas.length) { const g = sortear([...new Set(novas.map((c) => c.g))]); op = novas.filter((c) => c.g === g); }
    else op = op.sort((a, b) => mem.quando(a.id) - mem.quando(b.id)).slice(0, Math.max(1, Math.min(10, op.length >> 1)));
    const c = sortear(op);
    return { ...c, cat: grupos().find((g) => g.k === c.g).n };
  }
  function embaralhar(l) { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [l[i], l[k]] = [l[k], l[i]]; } return l; }

  // ---------- desenho ----------
  const ico = (d) => `<svg class="imi" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const I = { volta: "M15 5l-7 7 7 7", x: "M6 6l12 12M18 6L6 18", mais: "M12 5v14M5 12h14", menos: "M5 12h14", vai: "M9 5l7 7-7 7", gente: "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 3.200 2.700 3.500 5.500" };
  const PAPEIS = [["#ff8fb8", "#fff3c9"], ["#62d6bd", "#fdf1dc"], ["#c9a0f0", "#5b2d91"], ["#ffc629", "#e2542f"], ["#7fb6ff", "#fdf1dc"], ["#ff9a5c", "#7b2f5c"], ["#a7e36b", "#2f6b52"]];
  function chapeu(i) {
    const [a, b] = PAPEIS[i % PAPEIS.length], g = [-10, 8, -4, 12][i % 4];
    const enfeite = [`<path d="M13 21l15 5M11 29l20 5" stroke="${b}" stroke-width="4"/>`, `<g fill="${b}"><circle cx="18" cy="19" r="2.500"/><circle cx="15" cy="29" r="2.500"/><circle cx="24" cy="28" r="2.500"/></g>`, `<path d="M20 6L20 36L31 36z" fill="${b}"/>`][i % 3];
    return `<svg class="imch" viewBox="0 0 40 42" aria-hidden="true"><g transform="rotate(${g} 20 24)"><path d="M20 6L31 36H9z" fill="${a}"/><clipPath id="imc${i}"><path d="M20 6L31 36H9z"/></clipPath><g clip-path="url(#imc${i})">${enfeite}</g><circle cx="20" cy="6" r="3.500" fill="${b}"/><rect x="7" y="34" width="26" height="4" rx="2" fill="${b}"/></g></svg>`;
  }
  const trio = (a, b, c) => `<div class="imtrio" aria-hidden="true"><span>${a}</span><span>${b}</span><span>${c}</span></div>`;

  function casca(id, miolo, acoes, extra = "") {
    const t = J ? J.t : cfg.jogo, rol = document.querySelector(".imfolha")?.scrollTop, abre = folha && !document.querySelector(".imfolha");
    tela({ id, classe: `turno impo ${t}`, fundo: "#0e0a18", estilo: `--cor:#0e0a18;--cor2:#0e0a18;--sobre:#f6f1ff;--im:${JOGOS_IM[t].cor}`, html: `<main ${extra ? "inert" : ""}>${miolo}</main>${extra}`, acoes });
    const f = document.querySelector(".imfolha");
    if (f && !abre) f.scrollTop = rol || 0;
    if (abre && f) { f.classList.add("sobe"); f.focus({ preventScroll: true }); }
  }
  const cabeca = (t, dir = "", sub = "") => `<div class="imcab"><button class="imb" data-a="volta" aria-label="Voltar">${ico(I.volta)}</button><div><h1>${t}</h1>${sub ? `<p>${sub}</p>` : ""}</div>${dir}</div>`;

  // ---------- menu ----------
  function menu(foco) {
    if (folha === "cats") return telaCats();
    const n = cfg.jog.length, [a, b] = faixa(), e = escolhidos();
    const rec = cfg.recentes.filter((r) => !cfg.jog.includes(r));
    casca("im-menu", `${cabeca(JOGOS_IM[cfg.jogo].n, `<button class="imb" data-a="abre" data-v="ajuda" aria-label="Como joga">?</button>`)}
      <div class="imseg">${Object.entries({ pal: "Impostor", per: "Perguntas" }).map(([k, t]) => `<button data-a="jogo" data-v="${k}" aria-pressed="${cfg.jogo === k}">${t}</button>`).join("")}</div>
      <section><div class="imtit"><h2>${n} ${n === 1 ? "jogador" : "jogadores"}</h2><button data-a="abre" data-v="grupos">${ico(I.gente)} Grupos</button></div>
        <div class="imjog">${cfg.jog.map((j, i) => `<div><span>${esc(j)}</span>${chapeu(i)}<button data-a="tira" data-i="${i}" aria-label="Tirar ${esc(j)}">${ico(I.x)}</button></div>`).join("")}</div>
        ${n < MAX ? `<form class="impoe" data-f="poe"><input id="imnome" maxlength="14" autocomplete="off" autocapitalize="words" enterkeyhint="done" aria-label="Nome do jogador" placeholder="Adicionar jogador"><button class="imb" aria-label="Adicionar">${ico(I.mais)}</button></form>` : ""}
        <p class="imaviso" role="status">${aviso || (n < MIN ? `Coloque pelo menos ${MIN} pessoas, na ordem da roda.` : "")}</p></section>
      ${rec.length ? `<section><div class="imtit"><h2>Recentes</h2><button data-a="editar">${editaRec ? "Pronto" : "Editar"}</button></div>
        <div class="imrec">${rec.slice(0, editaRec ? 30 : 9).map((r) => `<button data-a="${editaRec ? "esquece" : "chama"}" data-n="${esc(r)}" aria-label="${editaRec ? "Apagar" : "Adicionar"} ${esc(r)}">${ico(editaRec ? I.x : I.mais)}${esc(r)}</button>`).join("")}</div></section>` : ""}
      <div class="fim"><div class="imtres">
          <button data-a="abre" data-v="regras"><b>${R().modo === "caos" ? "?" : a === b ? a : `${a}–${b}`}</b><span>${b === 1 ? "Impostor" : "Impostores"}</span></button>
          <button data-a="abre" data-v="cats"><b class="${e.length ? "" : "p"}">${e.length || "Tudo"}</b><span>${JOGOS_IM[cfg.jogo].tit}</span></button>
          <button data-a="abre" data-v="regras"><b>${ativas()}</b><span>${ativas() === 1 ? "regra ativa" : "regras ativas"}</span></button></div></div>
      <div class="fim grude" style="margin-top:0"><button class="go" data-a="comecar" ${n < MIN ? "disabled" : ""}>Iniciar jogo</button></div>`, { ...acoesMenu, volta: () => Hub.abrir() }, folha ? montaFolha() : "");
    if (foco) document.getElementById("imnome")?.focus();
  }
  const refaz = () => { salvar(); menu(); };
  function poe(nome) {
    nome = nome.trim().replace(/\s+/g, " ").slice(0, 14); aviso = "";
    if (!nome) return false;
    if (cfg.jog.some((j) => j.toLowerCase() === nome.toLowerCase())) { aviso = "Esse nome já está na roda."; return false; }
    if (cfg.jog.length >= MAX) return false;
    cfg.jog.push(nome); lembra([nome]);
    return true;
  }
  const lembra = (l) => { cfg.recentes = [...l, ...cfg.recentes.filter((r) => !l.includes(r))].slice(0, 30); };
  const acoesMenu = {
    jogo(b) { cfg.jogo = b.dataset.v; refaz(); },
    poe(f) { poe(f.querySelector("input").value); salvar(); menu(true); },
    tira(b) { aviso = ""; cfg.jog.splice(+b.dataset.i, 1); refaz(); },
    chama(b) { poe(b.dataset.n); refaz(); },
    esquece(b) { cfg.recentes = cfg.recentes.filter((r) => r !== b.dataset.n); if (!cfg.recentes.some((r) => !cfg.jog.includes(r))) editaRec = false; refaz(); },
    editar() { editaRec = !editaRec; menu(); },
    abre(b) { folha = b.dataset.v; nova = null; aviso = ""; menu(); if (folha === "cats") scrollTo(0, 0); },
    fecha() { folha = nova ? "cats" : null; nova = null; aviso = ""; refaz(); },
    modo(b) { R().modo = b.dataset.v; refaz(); },
    passo(b) {
      const r = R(), d = +b.dataset.d, n = gente(), [a, z] = faixa();
      if (b.dataset.k === "num") r.num = limita(fixo() + d, 1, n - 1);
      if (b.dataset.k === "min") { r.min = limita(a + d, 1, n - 1); r.max = Math.max(z, r.min); }
      if (b.dataset.k === "max") { r.max = limita(z + d, 1, n - 1); r.min = Math.min(a, r.max); }
      refaz();
    },
    regra(b) { R()[b.dataset.k] = !R()[b.dataset.k]; refaz(); },
    guarda(f) {
      const n = f.querySelector("input").value.trim().slice(0, 20) || lista(cfg.jog.slice(0, 2)).slice(0, 20);
      cfg.grupos = [{ n, jog: [...cfg.jog] }, ...cfg.grupos.filter((g) => g.n !== n)].slice(0, 12); refaz();
    },
    usa(b) { cfg.jog = [...cfg.grupos[+b.dataset.i].jog]; lembra(cfg.jog); folha = null; refaz(); },
    async apagaGrupo(b) { const i = +b.dataset.i; if (await confirmar("Apagar o grupo?", `O grupo “${cfg.grupos[i].n}” sai da lista.`, "Apagar")) { cfg.grupos.splice(i, 1); refaz(); } },
    comecar() { if (!cedo() && cfg.jog.length >= MIN) novaPartida(); },
  };

  function montaFolha() {
    const pronto = (t, fim) => `<div class="imtopo"><h2>${t}</h2><button data-a="fecha">${fim}</button></div>`;
    let h = "";
    if (folha === "ajuda") h = cfg.jogo === "pal"
      ? `${pronto("Impostor", "Entendi!")}${trio("Violão", "?", "Violão")}<ol class="impassos"><li>Passem o celular. Todos veem a mesma palavra, menos o impostor.</li><li>Na sua vez, diga uma pista de uma só palavra. Nem óbvia demais, nem estranha demais.</li><li>Conversem e votem juntos. Se errarem, o impostor ganha.</li></ol>`
      : `${pronto("Jogo de perguntas", "Entendi!")}${trio("Praia", "Cama", "Serra")}<ol class="impassos"><li>Todos recebem a mesma pergunta. O impostor recebe outra, parecida.</li><li>Cada um escreve a resposta em segredo, no celular.</li><li>A pergunta verdadeira aparece com todas as respostas. Expliquem as suas e votem.</li></ol>`;
    if (folha === "regras") {
      const r = R(), [a, b] = faixa(), n = gente();
      const passo = (k, t, v, selo = "") => `<div class="impasso"><div><strong>${t}</strong>${selo ? `<small>${selo}</small>` : ""}</div><button class="imb" data-a="passo" data-k="${k}" data-d="-1" aria-label="Menos: ${t}" ${v <= 1 ? "disabled" : ""}>${ico(I.menos)}</button><output>${v}</output><button class="imb" data-a="passo" data-k="${k}" data-d="1" aria-label="Mais: ${t}" ${v >= n - 1 ? "disabled" : ""}>${ico(I.mais)}</button></div>`;
      h = `${pronto("Regras do impostor", "Pronto")}<div class="immodos">${Object.entries(MODOS).map(([k, t]) => `<button data-a="modo" data-v="${k}" aria-pressed="${r.modo === k}">${t}</button>`).join("")}</div>
        ${r.modo === "fixo" ? passo("num", "Impostores", a, a === recomendado() ? "Recomendado" : "") : r.modo === "pers" ? passo("min", "No mínimo", a) + passo("max", "No máximo", b) : `<p class="imexp">${r.modo === "caos" ? "Vale tudo: pode não ter nenhum impostor, ou todo mundo ser." : `O app sorteia de ${a} a ${b} impostores, e ninguém sabe quantos são.`}</p>`}
        <div class="imregras">${REGRAS[cfg.jogo].map(([k, t, s]) => { const trava = k === "conhecem" && cfg.jogo === "per" && !r.sabe; return `<button role="switch" data-a="regra" data-k="${k}" aria-checked="${!!vale(k)}" ${trava ? "disabled" : ""}><span><strong>${t}</strong>${s ? `<small>${s}</small>` : ""}</span><i></i></button>`; }).join("")}</div>`;
    }
    if (folha === "grupos") h = `${pronto("Grupos", "Pronto")}${cfg.jog.length >= MIN ? `<form class="impoe" data-f="guarda"><input maxlength="20" autocomplete="off" aria-label="Nome do grupo" placeholder="Salvar esta roda como..."><button class="imb" aria-label="Salvar grupo">${ico(I.mais)}</button></form>` : ""}
      ${cfg.grupos.length ? `<div class="imgr">${cfg.grupos.map((g, i) => `<div><button data-a="usa" data-i="${i}"><strong>${esc(g.n)}</strong><small>${esc(g.jog.join(", "))}</small></button><button class="imb" data-a="apagaGrupo" data-i="${i}" aria-label="Apagar ${esc(g.n)}">${ico(I.x)}</button></div>`).join("")}</div>` : `<p class="imexp">Salve a sua turma para não digitar os nomes toda vez.${cfg.jog.length < MIN ? ` Coloque ${MIN} pessoas na roda primeiro.` : ""}</p>`}`;
    return `<div class="imfundo" data-a="fecha"></div><section class="imfolha" role="dialog" aria-modal="true" tabindex="-1">${h}</section>`;
  }

  // ---------- categorias ----------
  function telaCats() {
    const t = JOGOS_IM[cfg.jogo], g = grupos(), e = escolhidos(), pal = cfg.jogo === "pal";
    if (nova) return telaNova();
    const bloco = (l) => `<div class="imcats">${l.map((c) => `<div><button data-a="cat" data-k="${c.k}" aria-pressed="${R().sel.includes(c.k)}"><i aria-hidden="true">${esc([...c.n][0].toUpperCase())}</i>${c.epoca ? "<small>Até 10 de jan.</small>" : ""}<span>${esc(c.n)}</span>${c.selo ? `<em>${c.selo}</em>` : ""}</button>${c.meu ? `<button class="imed" data-a="mexe" data-k="${c.k}">Editar</button>` : ""}</div>`).join("")}</div>`;
    const comuns = g.filter((c) => !c.meu && !c.familia && !c.adulto), fam = g.filter((c) => c.familia), adu = g.filter((c) => c.adulto);
    casca("im-cats", `${cabeca(pal ? "Categorias" : "Baralhos de perguntas", "", e.length ? `Selecionados: ${e.length}` : `Nada marcado: pode sair qualquer um${pal ? ", menos os do modo família" : ", menos os de adultos"}`)}
      <section><h2>Suas criações</h2>${bloco(g.filter((c) => c.meu))}<button class="imcria" data-a="cria">${ico(I.mais)} Criar ${pal ? "categoria" : "baralho"}</button></section>
      <section><div class="imtit"><h2>${pal ? "Palavras" : "Perguntas"}</h2><button data-a="todas">${e.length ? "Limpar" : "Marcar todos"}</button></div>${bloco(comuns)}</section>
      ${fam.length ? `<section><h2>Modo família</h2><p class="peq">Palavras fáceis, para jogar com crianças.</p><div class="imregras"><button role="switch" data-a="imagens" aria-checked="${cfg.imagens}"><span><strong>Mostrar desenhos</strong><small>Para quem ainda não lê</small></span><i></i></button></div>${bloco(fam)}</section>` : ""}
      ${adu.length ? `<section><h2>Para adultos</h2><p class="peq">Só entram no jogo se você marcar.</p>${bloco(adu)}</section>` : ""}
      <section><p class="peq">${sobra()} de ${TOTAL} palavras e perguntas ainda não saíram.</p>${sobra() < TOTAL ? `<button class="imcria" data-a="zerar">Reembaralhar tudo</button>` : ""}</section>
      <div class="fim grude"><button class="go" data-a="volta">Pronto</button></div>`, {
      volta() { folha = null; refaz(); scrollTo(0, 0); },
      cat(b) { const s = R().sel, k = b.dataset.k; R().sel = s.includes(k) ? s.filter((x) => x !== k) : [...s, k]; refaz(); },
      todas() { R().sel = e.length ? [] : g.filter((c) => !c.familia && !c.adulto).map((c) => c.k); refaz(); },
      imagens() { cfg.imagens = !cfg.imagens; refaz(); },
      cria() { nova = { k: "", n: "", itens: "" }; menu(); scrollTo(0, 0); },
      mexe(b) { const m = cfg.meus.find((x) => x.k === b.dataset.k); nova = { k: m.k, n: m.n, itens: m.itens.join("\n") }; menu(); scrollTo(0, 0); },
      async zerar() { if (await confirmar("Reembaralhar tudo?", "As palavras e perguntas que já saíram podem aparecer de novo.", "Reembaralhar")) { mem.reembaralhar(); menu(); } },
    });
  }
  function telaNova() {
    const pal = cfg.jogo === "pal", sai = () => { nova = null; aviso = ""; refaz(); scrollTo(0, 0); };
    casca("im-nova", `${cabeca(nova.k ? "Editar" : pal ? "Nova categoria" : "Novo baralho")}
      <form class="imnova" data-f="grava"><label>Nome<input id="imnn" data-k="n" maxlength="24" autocomplete="off" value="${esc(nova.n)}"></label>
      <label>${pal ? "Palavras, uma por linha" : "Perguntas, um par por linha"}<textarea id="imni" data-k="itens" rows="9" placeholder="${pal ? "Tio Zeca\nSítio | dica: domingo" : "Pergunta de todos? | Pergunta do impostor?"}">${esc(nova.itens)}</textarea></label>
      <p class="peq">${pal ? "Se quiser dar uma dica ao impostor, escreva depois de uma barra: Sítio | domingo." : "Separe com uma barra: O que você come no almoço? | O que você come no jantar?"}</p>
      <p class="imaviso" role="alert">${aviso}</p><button class="go">Salvar</button>${nova.k ? `<button type="button" class="imcria" data-a="apaga">Apagar</button>` : ""}</form>`, {
      volta: sai,
      digitou(el) { nova[el.dataset.k] = el.value; },
      grava() {
        const itens = [...new Set(nova.itens.split("\n").map((l) => l.trim().slice(0, 200)).filter((l) => l.split("|")[0].trim()))];
        aviso = !nova.n.trim() ? "Dê um nome." : itens.length < 3 ? "Escreva pelo menos 3 linhas." : !pal && itens.some((l) => !l.split("|")[1]?.trim()) ? "Cada linha precisa de duas perguntas, separadas por uma barra |." : "";
        if (aviso) return telaNova();
        const m = { k: nova.k || "meu" + Date.now(), t: cfg.jogo, n: nova.n.trim(), itens };
        if (nova.k) cfg.meus = cfg.meus.map((x) => (x.k === m.k ? m : x)); else { cfg.meus.push(m); R().sel.push(m.k); }
        sai();
      },
      async apaga() { if (await confirmar("Apagar?", `“${nova.n}” sai das suas criações.`, "Apagar")) { const k = nova.k; cfg.meus = cfg.meus.filter((m) => m.k !== k); R().sel = R().sel.filter((x) => x !== k); sai(); } },
    });
  }

  // ---------- partida ----------
  function novaPartida() {
    Base.prepararSom(); Base.telaAcesa(true);
    const n = cfg.jog.length, r = R(), [a, b] = faixa(), q = a + Math.floor(Math.random() * (b - a + 1));
    const imp = embaralhar(cfg.jog.map((_, i) => i)).slice(0, q).sort((x, y) => x - y), carta = comprar();
    const limpos = cfg.jog.map((_, i) => i).filter((i) => !imp.includes(i));
    mem.usar(carta.id);
    J = { t: cfg.jogo, jog: [...cfg.jog], imp, carta, vez: 0, fase: "passa", fixo: a === b, resp: [], votos: [],
      primeiro: sortear(cfg.jogo === "pal" && r.nunca && limpos.length ? limpos : cfg.jog.map((_, i) => i)),
      regras: Object.fromEntries(REGRAS[cfg.jogo].map(([k]) => [k, !!vale(k)])), imagens: cfg.imagens };
    folha = null; viu = false; votos = []; rascunho = "";
    lembra(cfg.jog); salvar(); mostrar();
  }
  function mostrar() { if (!J) return menu(); ({ passa, conversa, votar, fim })[J.fase](); }
  const nm = (i) => esc(J.jog[i]);
  async function sair() {
    if (!(await confirmar("Encerrar a rodada?", "Os papéis desta rodada serão perdidos.", "Encerrar"))) return;
    J = null; viu = false; rascunho = ""; Base.telaAcesa(false); refaz();
  }
  const barra = (dir) => `<div class="topo"><button class="leve" data-a="sair">Encerrar</button><span>${dir}</span></div>`;

  // O cartão tem o mesmo tamanho e a mesma cor para todos: de longe, não dá para saber quem é o impostor.
  function segredo() {
    const i = J.vez, eu = J.imp.includes(i), c = J.carta, g = J.regras, outros = J.imp.filter((x) => x !== i);
    const mates = eu && g.conhecem && J.imp.length ? `<p>${outros.length ? `${outros.length > 1 ? "Os outros impostores são" : "O outro impostor é"} ${lista(outros.map(nm))}.` : "Você é o único impostor."}</p>` : "";
    if (J.t === "per") return `${g.sabe ? `<small>${eu ? "Você é o impostor" : "Você não é o impostor"}</small>` : ""}<strong class="q">${esc(eu ? c.b : c.a)}</strong>${mates}`;
    const cat = g.categoria ? `<small>${esc(c.cat)}</small>` : "";
    return eu ? `${cat}<strong>Você é o impostor</strong>${g.dica && c.b ? `<p>Dica: ${esc(c.b.replace(/^dica:\s*/i, ""))}</p>` : ""}${mates}` : `${cat}${c.img && J.imagens ? `<span class="imemo">${c.img}</span>` : ""}<strong>${esc(c.a)}</strong>`;
  }
  function passa() {
    const ult = J.vez === J.jog.length - 1, per = J.t === "per";
    casca("im-passa" + J.vez, `${barra(`${J.vez + 1} de ${J.jog.length}`)}
      <div class="centro"><div class="imquem">${chapeu(J.vez)}<p>${viu ? "Só você pode olhar" : "Passe o celular para"}</p><h1>${nm(J.vez)}</h1></div>
        ${viu ? `<div class="imcarta aberta" role="status">${segredo()}</div>` : `<button class="imcarta" data-a="ver"><b aria-hidden="true">?</b><span>Toque para ver ${per ? "a sua pergunta" : "o seu papel"}</span></button>`}
        ${viu && per ? `<form class="impoe" data-f="pronto"><input id="imresp" maxlength="60" autocomplete="off" enterkeyhint="done" aria-label="Sua resposta" placeholder="Sua resposta" value="${esc(rascunho)}"></form>` : ""}</div>
      <div class="fim">${viu ? `<button class="go" data-a="pronto" ${per && !rascunho.trim() ? "disabled" : ""}>${ult ? "Esconder e começar" : "Esconder e passar"}</button>` : ""}</div>`, {
      sair,
      ver() { if (cedo()) return; viu = true; rascunho = ""; passa(); },
      digitou(el) { rascunho = el.value; document.querySelector(".go").disabled = !rascunho.trim(); },
      pronto() {
        if (per && !rascunho.trim()) return;
        if (cedo()) return;
        if (per) J.resp.push(rascunho.trim());
        viu = false; rascunho = "";
        if (ult) { J.fase = "conversa"; bipe(660, 0.1); bipe(880, 0.15, 0.1); } else J.vez++;
        salvar(); mostrar();
      },
    });
  }
  const sorte = () => (J.fixo ? `Há ${quantos(J.imp.length)} na roda.` : "Ninguém sabe quantos impostores há.");
  const respostas = () => `<div class="imresp">${J.resp.map((r, i) => `<div><span>${nm(i)}</span><strong>${esc(r)}</strong></div>`).join("")}</div>`;
  function conversa() {
    const per = J.t === "per";
    casca("im-conversa", `${barra(J.fixo ? quantos(J.imp.length) : "Quantidade secreta")}
      ${per ? `<div class="imperg"><small>A pergunta era</small><h2>${esc(J.carta.a)}</h2></div>${respostas()}<p class="centro-t">Cada um explica a sua resposta. ${sorte()}</p>`
        : `<div class="centro"><div class="imquem">${chapeu(J.primeiro)}<p>Quem começa é</p><h1>${nm(J.primeiro)}</h1></div>${J.regras.categoria ? `<p>Categoria: <strong>${esc(J.carta.cat)}</strong></p>` : ""}<p>Cada um diz uma pista de uma só palavra, seguindo a roda. Deem quantas voltas quiserem. ${sorte()}</p></div>`}
      <div class="fim"><button class="go" data-a="vai">Votar</button></div>`, { sair, vai() { if (cedo()) return; votos = []; J.fase = "votar"; salvar(); votar(); } });
  }
  function votar() {
    const q = J.imp.length, falta = J.fixo ? q - votos.length : 0;
    casca("im-votar", `<div class="topo"><button class="leve" data-a="conversar">Conversar mais</button><button class="leve" data-a="sair">Encerrar</button></div>
      <div><h1>Quem é ${q === 1 && J.fixo ? "o impostor" : "impostor"}?</h1><p>${J.fixo ? `Decidam juntos e marquem ${q === 1 ? "1 pessoa" : `${q} pessoas`}.` : "Decidam juntos e marquem todos os que vocês acham. A quantidade é secreta."}</p></div>
      <div class="imvoto">${J.jog.map((_, i) => `<button data-a="marca" data-i="${i}" aria-pressed="${votos.includes(i)}">${chapeu(i)}<span>${nm(i)}${J.t === "per" ? `<small>${esc(J.resp[i])}</small>` : ""}</span></button>`).join("")}</div>
      <div class="fim"><button class="go" data-a="revela" ${J.fixo && falta ? "disabled" : ""}>${!J.fixo && !votos.length ? "Ninguém é impostor" : falta > 0 ? `Falta marcar ${falta}` : "Revelar"}</button></div>`, {
      sair,
      conversar() { if (cedo()) return; J.fase = "conversa"; salvar(); conversa(); },
      marca(b) {
        const i = +b.dataset.i;
        if (votos.includes(i)) votos = votos.filter((x) => x !== i);
        else { if (J.fixo && votos.length >= q) votos.shift(); votos.push(i); }
        votar();
      },
      revela() {
        if (cedo() || (J.fixo && votos.length !== q)) return;
        J.votos = [...votos].sort((a, b) => a - b); J.fase = "fim"; salvar();
        if (ganhou()) [523, 659, 784, 1047].forEach((f, k) => bipe(f, 0.18, k * 0.12)); else { bipe(300, 0.2); bipe(200, 0.4, 0.2); vibrar(200); }
        fim();
      },
    });
  }
  const ganhou = () => J.votos.length === J.imp.length && J.votos.every((v) => J.imp.includes(v));
  function fim() {
    const g = ganhou(), n = J.imp.length, todos = n === J.jog.length, per = J.t === "per", c = J.carta;
    casca("im-fim", `<div class="centro"><p>${g ? "Vocês acertaram" : "Vocês erraram"}</p><h1>${n === 0 ? (g ? "O grupo ganhou!" : "Não havia impostor!") : g ? "O grupo ganhou!" : n === 1 ? "O impostor ganhou!" : "Os impostores ganharam!"}</h1>
        <div class="imcarta aberta"><small>${n === 0 ? "Ninguém era impostor" : todos ? "Todo mundo era impostor" : n === 1 ? "O impostor era" : "Os impostores eram"}</small>${n && !todos ? `<strong>${lista(J.imp.map(nm))}</strong>` : ""}
          ${per ? `<p>Pergunta de todos:<br><b>${esc(c.a)}</b></p><p>Pergunta do impostor:<br><b>${esc(c.b)}</b></p>` : `<p>A palavra era <b>${esc(c.a)}</b></p>`}</div>
        <p>${J.votos.length ? `Vocês marcaram ${lista(J.votos.map(nm))}.` : "Vocês não marcaram ninguém."}</p></div>
      <div class="fim"><button class="go" data-a="outra">Jogar de novo</button><button class="sec" data-a="muda">Mudar jogadores ou regras</button></div>`, {
      outra() { if (!cedo()) { cfg.jogo = J.t; novaPartida(); } },
      muda() { if (cedo()) return; J = null; Base.telaAcesa(false); refaz(); },
    });
  }

  const abrir = () => { folha = null; nova = null; viu = false; votos = []; aviso = ""; mostrar(); };
  return { abrir, sobra, emAndamento: () => !!J, aoMudarBaralho: mem.aoMudar,
    estado: () => ({ partida: J, cfg }), restaurar(d) { if (!J && d?.partida) { Object.assign(cfg, d.cfg); J = d.partida; } } };
})();
