// Trilha em zigue-zague, peões e dado 3D. Serve para qualquer jogo do hub.
const Tabuleiro = (() => {
  const { bipe, esc } = Base;
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const calmo = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const P = 60, L = 58; // largura e altura de cada casa no desenho
  const colunas = (n) => (n <= 56 ? 7 : n <= 64 ? 8 : 10);

  const linhas = (n) => Math.ceil(n / colunas(n));
  // Vai e volta de baixo para cima, com as casas em leve onda.
  function centro(i, n) {
    const COL = colunas(n), l = Math.floor(i / COL), k = i % COL, c = l % 2 ? COL - 1 - k : k;
    return [c * P + P / 2, (linhas(n) - 1 - l) * L + 32 + (c % 2 ? 7 : -3)];
  }
  const hexa = (x, y, r) => [0, 60, 120, 180, 240, 300].map((g) => `${(x + r * Math.cos((g * Math.PI) / 180)).toFixed(1)},${(y + r * Math.sin((g * Math.PI) / 180)).toFixed(1)}`).join(" ");
  // Peões na mesma casa ficam lado a lado.
  function lugar(i, pos, n) {
    const juntos = pos.map((p, k) => [p, k]).filter(([p]) => p === pos[i]).map(([, k]) => k);
    const k = juntos.indexOf(i), q = juntos.length, fila = q > 3 ? 3 : q;
    const [x, y] = centro(pos[i], n);
    return [x + ((k % 3) - (fila - 1) / 2) * 17, y + (q > 3 ? (k < 3 ? -9 : 11) : 0)];
  }
  const mudar = (i, pos, n) => { const [x, y] = lugar(i, pos, n); return `translate(${x}px,${y}px)`; };

  function casaTema(x, y, [a, b]) {
    const letra = (t, dy, s) => `<text x="${x}" y="${y + dy}" text-anchor="middle" font-size="${s}" fill="${t.t}">${t.l}</text>`;
    return `<polygon points="${hexa(x, y + 3, 24)}" fill="#1f1a2e" opacity=".22"/><polygon points="${hexa(x, y, 24)}" fill="${a.c}"/>
      ${b ? `<polygon points="${hexa(x, y, 24).split(" ").slice(0, 4).join(" ")}" fill="${b.c}"/>` : ""}<polygon points="${hexa(x, y, 24)}" fill="none" stroke="#fff" stroke-width="2.500"/>
      ${b ? letra(a, -4, 15) + letra(b, 15, 15) : letra(a, 8, 23)}`;
  }

  // casas: quantas há entre o início e o fim. times: [{ cor, nome }]. pos: casa de cada time (0 = início).
  // marcas: números das casas especiais "?".
  // temas: por casa, um ou dois { l: letra, c: cor, t: cor da letra }, no lugar do amarelo.
  function desenhar(casas, times, pos, marcas = [], temas = null) {
    const n = casas + 2;
    const pts = Array.from({ length: n }, (_, i) => centro(i, n));
    const casa = ([x, y], i) => {
      const ponta = i === 0 ? "Início" : i === n - 1 ? "Fim" : "";
      if (temas && !ponta) return casaTema(x, y, temas[i - 1]);
      return `<polygon points="${hexa(x, y + 3, 24)}" fill="#1f1a2e" opacity=".22"/>
        <polygon points="${hexa(x, y, 24)}" fill="${ponta ? "#1f1a2e" : marcas.includes(i) ? "#1f5fd0" : "#ffc629"}" stroke="#fff" stroke-width="2.500"/>
        ${ponta ? `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" fill="#fff">${ponta}</text>` : marcas.includes(i) ? `<text x="${x}" y="${y + 9}" text-anchor="middle" font-size="26" fill="#fff">?</text>` : `<polygon points="${hexa(x, y, 16)}" fill="#ffdb73"/>`}`;
    };
    const ordem = times.map((_, i) => i);
    return `<svg class="tab" viewBox="0 0 ${colunas(n) * P} ${linhas(n) * L + 16}" role="img" aria-label="${esc(times.map((t, i) => `${t.nome}: ${pos[i] === 0 ? "início" : pos[i] === n - 1 ? "fim" : `casa ${pos[i]}`}`).join(". "))}">
      <polyline points="${pts.map((p) => p.join()).join(" ")}" fill="none" stroke="#e23d28" stroke-width="9" stroke-linejoin="round"/>
      ${pts.map(casa).join("")}
      ${ordem.map((i) => `<g class="peao" id="peao${i}" style="transform:${mudar(i, pos, n)}">
        <ellipse cy="16" rx="13" ry="4.5" fill="#1f1a2e" opacity=".35"/>
        <path d="M-12 15Q-12 11-7 9-4 2-4.500-3A9.500 9.500 0 1 1 4.500-3Q4 2 7 9 12 11 12 15z" fill="${times[i].cor}" stroke="#fff" stroke-width="2.500" stroke-linejoin="round"/>
        <circle cx="-3" cy="-14" r="2.500" fill="#fff" opacity=".7"/></g>`).join("")}
    </svg>`;
  }

  // Anda casa por casa. viva() diz se a tela ainda é a mesma.
  async function andar(i, pos, ate, n, viva) {
    const p = [...pos];
    const g = document.getElementById("peao" + i);
    g?.parentNode.appendChild(g);
    const passo = Math.abs(ate - p[i]) > 6 ? 170 : 300;
    while (p[i] !== ate && viva()) {
      p[i] += Math.sign(ate - p[i]);
      p.forEach((_, k) => { const el = document.getElementById("peao" + k); if (el) el.style.transform = mudar(k, p, n); });
      bipe(420 + (p[i] % 40) * 12, 0.07);
      await espera(calmo() ? 60 : passo);
    }
  }

  const PONTOS = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  const GIRO = { 1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180] };
  const girar = (v, voltas = 0) => `rotateX(${GIRO[v][0] + 360 * voltas}deg) rotateY(${GIRO[v][1] + 360 * voltas}deg)`;
  // faces: seis { letra, cor } no lugar dos pontos, para o dado das categorias.
  const dado = (v = 1, faces = null) => `<div class="mesa" aria-hidden="true"><div class="dado" id="dado" style="transform:${girar(v)}">
    ${[1, 2, 3, 4, 5, 6].map((f) => faces ? `<div class="face letra f${f}" style="background:${faces[f - 1].cor}">${esc(faces[f - 1].letra)}</div>` : `<div class="face f${f}">${Array.from({ length: 9 }, (_, k) => `<i${PONTOS[f].includes(k + 1) ? ' class="p"' : ""}></i>`).join("")}</div>`).join("")}
  </div></div>`;

  async function rolar(v) {
    const d = document.getElementById("dado");
    if (!d) return;
    if (!calmo()) {
      d.parentNode.classList.add("pula");
      d.style.transform = girar(v, 3);
      [0, 0.12, 0.26, 0.42, 0.62, 0.86].forEach((q) => bipe(180 + Math.random() * 120, 0.04, q));
      await espera(1350);
    } else d.style.transform = girar(v);
    bipe(700, 0.12);
    await espera(350);
  }
  const confete = () => `<div class="confete" aria-hidden="true">${Array.from({ length: 36 }, (_, k) => `<i style="left:${(k * 37) % 100}%;background:${["#ffc629", "#fff", "#ff9478", "#7ddba6"][k % 4]};--d:${(k % 12) * 0.18}s"></i>`).join("")}</div>`;
  return { desenhar, andar, dado, rolar, confete };
})();
