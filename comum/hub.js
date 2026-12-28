// Tela inicial. Jogo novo: crie jogos/<nome>/jogo.js com as mesmas funções do Perfil, ponha em JOGOS e desenhe o cartão.
const JOGOS = { ia: ImagemAcao, pf: Perfil, np: NaoPode, sf: SegueOFluxo, cn: Codenames, st: Sintonia, et: ETop, qt: Quest, im: Impostor };
const ir = (k) => { Base.gravar("aberto", k); JOGOS[k].abrir(); };
const Hub = {
  abrir() {
    Base.gravar("aberto", null);
    const n = ImagemAcao.sobra();
    Base.tela({
      id: "hub",
      html: `<main>
  <div class="topo"><h1>Corfe's Games</h1><claude-share></claude-share></div>
  ${Instalar.cartao()}
  <button class="jogo" data-a="ia" aria-label="Jogar Imagem & Ação">
    <svg viewBox="0 0 600 380" aria-hidden="true">
      <rect width="600" height="380" fill="#e23d28"/>
      <path d="M0 300Q160 250 330 290T600 262V380H0z" fill="#b92c1b"/>
      <g transform="rotate(-7 250 190)">
        <rect x="88" y="52" width="330" height="290" rx="6" fill="#8f1f12"/>
        <rect x="76" y="38" width="330" height="290" rx="6" fill="#fff"/>
        <path d="M76 262l330 24v36q0 6-6 6H82q-6 0-6-6z" fill="#f1edf6"/>
        <g fill="none" stroke="#1f1a2e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">
          <path d="M166 142l-8-58 44 32q36-12 72 0l44-32-8 58q20 74-36 98-36 12-72 0-56-24-36-98z"/>
          <path d="M206 166v14M270 166v14M230 200l8 8 8-8M238 208q-4 18-22 12M238 208q4 18 22 12"/>
          <path d="M150 188l-40-8M152 206l-40 8M326 188l40-8"/>
        </g>
      </g>
      <g transform="translate(372 214) rotate(-38)">
        <path d="M6 32L70 8h250v48H70z" fill="#1f1a2e" opacity=".22" transform="translate(-6 22)"/>
        <path d="M0 24L62 0v48z" fill="#ffe2b8"/><path d="M0 24l20-8v16z" fill="#1f1a2e"/>
        <path d="M62 0h176v16H62z" fill="#ffdc6b"/><path d="M62 16h176v16H62z" fill="#ffc629"/><path d="M62 32h176v16H62z" fill="#e09f00"/>
        <path d="M238 0h22v48h-22z" fill="#cfd3dc"/><path d="M260 0h26q14 0 14 14v20q0 14-14 14h-26z" fill="#ff9db0"/>
      </g>
    </svg>
    <div><span><h2>Imagem & Ação</h2><span>${n} cartas inéditas</span></span><b>${ImagemAcao.emAndamento() ? "Continuar" : "Jogar"}</b></div>
  </button>
  <button class="jogo perfil" data-a="pf" aria-label="Jogar Perfil">
    <svg viewBox="0 0 600 380" aria-hidden="true">
      <rect width="600" height="380" fill="#1f5fd0"/>
      <path d="M0 290Q190 230 360 292T600 270V380H0z" fill="#174aa6"/>
      <g transform="rotate(6 330 190)">
        <rect x="190" y="50" width="250" height="300" rx="20" fill="#0f3576"/>
        <rect x="176" y="36" width="250" height="300" rx="20" fill="#fff"/>
        <rect x="194" y="54" width="214" height="264" rx="12" fill="#ffc629"/>
        <clipPath id="recorte"><rect x="194" y="54" width="214" height="264" rx="12"/></clipPath>
        <g clip-path="url(#recorte)"><path d="M212 330q4-86 66-98v-18q-34-20-34-62 0-58 58-58t58 58q0 42-34 62v18q62 12 66 98z" fill="#1f1a2e"/></g>
        <text x="302" y="196" text-anchor="middle" font-family="Lilita One, sans-serif" font-size="96" fill="#fff">?</text>
      </g>
      ${[[92, 96, 7], [118, 236, 12], [506, 82, 3], [520, 232, 20]].map(([x, y, k]) => `<ellipse cx="${x + 4}" cy="${y + 9}" rx="42" ry="42" fill="#0f3576"/><circle cx="${x}" cy="${y}" r="42" fill="#e23d28"/><circle cx="${x}" cy="${y}" r="32" fill="none" stroke="#ff8a78" stroke-width="3"/><text x="${x}" y="${y + 13}" text-anchor="middle" font-family="Lilita One, sans-serif" font-size="37" fill="#fff">${k}</text>`).join("")}
    </svg>
    <div><span><h2>Perfil</h2><span>${Perfil.sobra()} cartas inéditas</span></span><b>${Perfil.emAndamento() ? "Continuar" : "Jogar"}</b></div>
  </button>
  <button class="jogo naopode" data-a="np" aria-label="Jogar Não Pode">
    <svg viewBox="0 0 600 380" aria-hidden="true">
      <rect width="600" height="380" fill="#12805c"/>
      <path d="M0 262Q170 320 330 268T600 290V380H0z" fill="#0a5940"/>
      <path d="M84 60h316q30 0 30 30v170q0 30-30 30H214l-70 62v-62H84q-30 0-30-30V90q0-30 30-30z" fill="#0a5940" transform="translate(12 13)"/>
      <path d="M84 48h316q30 0 30 30v170q0 30-30 30H214l-70 62v-62H84q-30 0-30-30V78q0-30 30-30z" fill="#fff"/>
      <rect x="84" y="76" width="210" height="44" rx="12" fill="#ffc629"/>
      <g fill="#d9d3e6"><rect x="84" y="142" width="250" height="24" rx="12"/><rect x="84" y="184" width="190" height="24" rx="12"/><rect x="84" y="226" width="226" height="24" rx="12"/></g>
      <path d="M74 156q136-10 270-4M74 198q110-10 212-4M74 240q120-10 248-4" fill="none" stroke="#e23d28" stroke-width="9" stroke-linecap="round"/>
      <circle cx="454" cy="236" r="94" fill="#0a5940"/><circle cx="446" cy="224" r="94" fill="#e23d28"/><circle cx="446" cy="224" r="64" fill="#fff"/>
      <path d="M426 184h40l-8 52h-24z" fill="#1f1a2e"/><circle cx="446" cy="256" r="12" fill="#1f1a2e"/>
      <path d="M394 172l104 104" stroke="#e23d28" stroke-width="28"/>
    </svg>
    <div><span><h2>Não Pode</h2><span>${NaoPode.sobra()} cartas inéditas</span></span><b>${NaoPode.emAndamento() ? "Continuar" : "Jogar"}</b></div>
  </button>
  <button class="jogo fluxo" data-a="sf" aria-label="Jogar Segue o Fluxo">
    <svg viewBox="0 0 600 380" aria-hidden="true">
      <rect width="600" height="380" fill="#08708a"/>
      <path d="M0 96q75-40 150 0t150 0 150 0 150 0V380H0z" fill="#0a86a4"/>
      <path d="M0 300q75-34 150 0t150 0 150 0 150 0V380H0z" fill="#05505f"/>
      <g transform="translate(120 130) scale(1 1)"><path d="M-62-26l26 20Q-14-34 18-28 46-22 58 0 46 22 18 28-14 34-36 6l-26 20 9-26z" fill="#ffc629"/><circle cx="34" cy="-7" r="6" fill="#1f1a2e"/><path d="M6-12q9 12 0 24" fill="none" stroke="#1f1a2e" stroke-width="4" stroke-linecap="round" opacity=".35"/></g><g transform="translate(270 92) scale(0.85 0.85)"><path d="M-62-26l26 20Q-14-34 18-28 46-22 58 0 46 22 18 28-14 34-36 6l-26 20 9-26z" fill="#ffc629"/><circle cx="34" cy="-7" r="6" fill="#1f1a2e"/><path d="M6-12q9 12 0 24" fill="none" stroke="#1f1a2e" stroke-width="4" stroke-linecap="round" opacity=".35"/></g><g transform="translate(420 128) scale(1 1)"><path d="M-62-26l26 20Q-14-34 18-28 46-22 58 0 46 22 18 28-14 34-36 6l-26 20 9-26z" fill="#ffc629"/><circle cx="34" cy="-7" r="6" fill="#1f1a2e"/><path d="M6-12q9 12 0 24" fill="none" stroke="#1f1a2e" stroke-width="4" stroke-linecap="round" opacity=".35"/></g><g transform="translate(200 208) scale(1.1 1.1)"><path d="M-62-26l26 20Q-14-34 18-28 46-22 58 0 46 22 18 28-14 34-36 6l-26 20 9-26z" fill="#ffc629"/><circle cx="34" cy="-7" r="6" fill="#1f1a2e"/><path d="M6-12q9 12 0 24" fill="none" stroke="#1f1a2e" stroke-width="4" stroke-linecap="round" opacity=".35"/></g><g transform="translate(500 226) scale(0.9 0.9)"><path d="M-62-26l26 20Q-14-34 18-28 46-22 58 0 46 22 18 28-14 34-36 6l-26 20 9-26z" fill="#ffc629"/><circle cx="34" cy="-7" r="6" fill="#1f1a2e"/><path d="M6-12q9 12 0 24" fill="none" stroke="#1f1a2e" stroke-width="4" stroke-linecap="round" opacity=".35"/></g><g transform="translate(362 236) scale(-1.15 1.15)"><path d="M-62-26l26 20Q-14-34 18-28 46-22 58 0 46 22 18 28-14 34-36 6l-26 20 9-26z" fill="#ff7a45"/><circle cx="34" cy="-7" r="6" fill="#1f1a2e"/><path d="M6-12q9 12 0 24" fill="none" stroke="#1f1a2e" stroke-width="4" stroke-linecap="round" opacity=".35"/></g>
      <g fill="none" stroke="#fff" stroke-width="4" opacity=".7"><circle cx="556" cy="116" r="9"/><circle cx="574" cy="88" r="6"/><circle cx="52" cy="226" r="10"/><circle cx="70" cy="196" r="6"/></g>
    </svg>
    <div><span><h2>Segue o Fluxo</h2><span>${SegueOFluxo.sobra()} perguntas inéditas</span></span><b>${SegueOFluxo.emAndamento() ? "Continuar" : "Jogar"}</b></div>
  </button>
  <button class="jogo codigo-s" data-a="cn" aria-label="Jogar Codenames">
    <svg viewBox="0 0 600 380" aria-hidden="true">
      <rect width="600" height="380" fill="#5d2f8f"/>
      <path d="M330 380Q340 250 470 250T610 380z" fill="#3f1d66"/>
      <g transform="rotate(-5 190 190)"><rect x="24" y="30" width="334" height="314" rx="20" fill="#3f1d66" transform="translate(10 12)"/><rect x="24" y="30" width="334" height="314" rx="20" fill="#fff"/><rect x="40" y="46" width="54" height="50" rx="9" fill="#ecdcb9"/><rect x="102" y="46" width="54" height="50" rx="9" fill="#e23d28"/><rect x="164" y="46" width="54" height="50" rx="9" fill="#1f5fd0"/><rect x="226" y="46" width="54" height="50" rx="9" fill="#ecdcb9"/><rect x="288" y="46" width="54" height="50" rx="9" fill="#1f5fd0"/><rect x="40" y="104" width="54" height="50" rx="9" fill="#e23d28"/><rect x="102" y="104" width="54" height="50" rx="9" fill="#1f1a2e"/><rect x="164" y="104" width="54" height="50" rx="9" fill="#e23d28"/><rect x="226" y="104" width="54" height="50" rx="9" fill="#1f5fd0"/><rect x="288" y="104" width="54" height="50" rx="9" fill="#ecdcb9"/><rect x="40" y="162" width="54" height="50" rx="9" fill="#1f5fd0"/><rect x="102" y="162" width="54" height="50" rx="9" fill="#ecdcb9"/><rect x="164" y="162" width="54" height="50" rx="9" fill="#e23d28"/><rect x="226" y="162" width="54" height="50" rx="9" fill="#1f5fd0"/><rect x="288" y="162" width="54" height="50" rx="9" fill="#e23d28"/><rect x="40" y="220" width="54" height="50" rx="9" fill="#e23d28"/><rect x="102" y="220" width="54" height="50" rx="9" fill="#ecdcb9"/><rect x="164" y="220" width="54" height="50" rx="9" fill="#1f5fd0"/><rect x="226" y="220" width="54" height="50" rx="9" fill="#e23d28"/><rect x="288" y="220" width="54" height="50" rx="9" fill="#1f5fd0"/><rect x="40" y="278" width="54" height="50" rx="9" fill="#ecdcb9"/><rect x="102" y="278" width="54" height="50" rx="9" fill="#e23d28"/><rect x="164" y="278" width="54" height="50" rx="9" fill="#ecdcb9"/><rect x="226" y="278" width="54" height="50" rx="9" fill="#1f5fd0"/><rect x="288" y="278" width="54" height="50" rx="9" fill="#e23d28"/></g>
      <circle cx="472" cy="196" r="66" fill="#ffd9b0"/>
      <path d="M382 150q90-30 180 0l22 14q-112 30-224 0z" fill="#1f1a2e"/><path d="M412 146q4-72 34-78 26 12 52 0 30 6 34 78-60 14-120 0z" fill="#1f1a2e"/><path d="M412 128q60 14 120 0v18q-60 14-120 0z" fill="#ffc629"/>
      <path d="M418 178h108v12q-4 26-28 26-20 0-24-22h-4q-4 22-24 22-24 0-28-26z" fill="#1f1a2e"/>
      <path d="M452 236q20 12 40 0" fill="none" stroke="#1f1a2e" stroke-width="6" stroke-linecap="round"/>
      <path d="M372 380q6-92 66-108l34 40 34-40q62 16 68 108z" fill="#1f1a2e"/><path d="M438 272l34 40 34-40-12-14h-44z" fill="#fff"/><path d="M464 306h16l8 60h-32z" fill="#e23d28"/>
    </svg>
    <div><span><h2>Codenames</h2><span>${Codenames.sobra()} palavras inéditas</span></span><b>${Codenames.emAndamento() ? "Continuar" : "Jogar"}</b></div>
  </button>
  <button class="jogo sinto" data-a="st" aria-label="Jogar Sintonia">
    <svg viewBox="0 0 600 380" aria-hidden="true">
      <rect width="600" height="380" fill="#c22a72"/>
      <path d="M0 250Q150 190 300 250T600 240V380H0z" fill="#931b53"/>
      <g fill="#fff"><circle cx="300" cy="300" r="236"/><circle cx="64.0" cy="300.0" r="16"/><circle cx="66.4" cy="266.4" r="16"/><circle cx="73.6" cy="233.5" r="16"/><circle cx="85.3" cy="202.0" r="16"/><circle cx="101.5" cy="172.4" r="16"/><circle cx="121.6" cy="145.5" r="16"/><circle cx="145.5" cy="121.6" r="16"/><circle cx="172.4" cy="101.5" r="16"/><circle cx="202.0" cy="85.3" r="16"/><circle cx="233.5" cy="73.6" r="16"/><circle cx="266.4" cy="66.4" r="16"/><circle cx="300.0" cy="64.0" r="16"/><circle cx="333.6" cy="66.4" r="16"/><circle cx="366.5" cy="73.6" r="16"/><circle cx="398.0" cy="85.3" r="16"/><circle cx="427.6" cy="101.5" r="16"/><circle cx="454.5" cy="121.6" r="16"/><circle cx="478.4" cy="145.5" r="16"/><circle cx="498.5" cy="172.4" r="16"/><circle cx="514.7" cy="202.0" r="16"/><circle cx="526.4" cy="233.5" r="16"/><circle cx="533.6" cy="266.4" r="16"/><circle cx="536.0" cy="300.0" r="16"/></g><circle cx="300" cy="300" r="226" fill="#1f1a2e"/>
      <path d="M94 300A206 206 0 0 1 506 300z" fill="#fff6e0"/><path d="M300 300L328.7 96.0A206 206 0 0 1 367.1 105.2z" fill="#ffc629"/><path d="M300 300L367.1 105.2A206 206 0 0 1 403.0 121.6z" fill="#ff8a3d"/><path d="M300 300L403.0 121.6A206 206 0 0 1 435.1 144.5z" fill="#1f5fd0"/><path d="M300 300L435.1 144.5A206 206 0 0 1 462.3 173.2z" fill="#ff8a3d"/><path d="M300 300L462.3 173.2A206 206 0 0 1 483.5 206.5z" fill="#ffc629"/>
      <path d="M300 300L94 300A206 206 0 0 1 203.3 118.1z" fill="#58c9ad"/>
      <path d="M291 300L297 112q3-7 6 0L309 300z" fill="#e23d28" stroke="#fff" stroke-width="3" transform="rotate(26 300 300)"/>
      <circle cx="300" cy="308" r="42" fill="#8f1f12"/><circle cx="300" cy="300" r="42" fill="#e23d28"/><circle cx="300" cy="300" r="27" fill="none" stroke="#ff8a78" stroke-width="4"/>
    </svg>
    <div><span><h2>Sintonia</h2><span>${Sintonia.sobra()} cartas inéditas</span></span><b>${Sintonia.emAndamento() ? "Continuar" : "Jogar"}</b></div>
  </button>
  <button class="jogo etop" data-a="et" aria-label="Jogar É Top!?">
    <svg viewBox="0 0 600 380" aria-hidden="true">
      <rect width="600" height="380" fill="#232b5c"/>
      <path d="M0 270Q160 210 320 268T600 246V380H0z" fill="#161c42"/>
      <g transform="rotate(-5 200 210)"><rect x="52" y="60" width="270" height="286" rx="20" fill="#0e1230" transform="translate(10 12)"/><rect x="52" y="60" width="270" height="286" rx="20" fill="#fff"/>
        ${["#ffc629", "#ff8a3d", "#e23d28", "#c22a72", "#7b3fc4"].map((c, i) => `<circle cx="88" cy="${98 + i * 52}" r="19" fill="${c}"/><text x="88" y="${105 + i * 52}" text-anchor="middle" font-family="Lilita One, sans-serif" font-size="21" fill="${i > 1 ? "#fff" : "#1f1a2e"}">${i + 1}</text><rect x="120" y="${86 + i * 52}" width="${[168, 132, 150, 104, 124][i]}" height="24" rx="12" fill="#d9d3e6"/>`).join("")}</g>
      <g transform="translate(446 176)"><path d="M-100 62L-118-66l62 46L0-92l56 72 62-46L100 62z" fill="#a87a00" transform="translate(7 10)"/><path d="M-100 62L-118-66l62 46L0-92l56 72 62-46L100 62z" fill="#ffc629"/><rect x="-100" y="72" width="200" height="30" rx="9" fill="#ffc629"/>
        <circle cx="-118" cy="-72" r="14" fill="#ff8a3d"/><circle cx="0" cy="-100" r="16" fill="#ff8a3d"/><circle cx="118" cy="-72" r="14" fill="#ff8a3d"/>
        <text x="0" y="46" text-anchor="middle" font-family="Lilita One, sans-serif" font-size="76" fill="#1f1a2e">!?</text></g>
    </svg>
    <div><span><h2>É Top!?</h2><span>${ETop.sobra()} cartas inéditas</span></span><b>${ETop.emAndamento() ? "Continuar" : "Jogar"}</b></div>
  </button>
  <button class="jogo quest" data-a="qt" aria-label="Jogar Quest">
    <svg viewBox="0 0 600 380" aria-hidden="true">
      <rect width="600" height="380" fill="#a8480c"/>
      <path d="M0 268Q160 214 320 270T600 250V380H0z" fill="#7a3206"/>
      <g stroke="#fff" stroke-width="6">${["#7b3fc4", "#d93622", "#80631a", "#1b78b8", "#ffb01f", "#23803a"].map((c, i) => { const a = (i * Math.PI) / 3, b = ((i + 1) * Math.PI) / 3, p = (g) => `${(214 + 138 * Math.cos(g)).toFixed(1)} ${(190 + 138 * Math.sin(g)).toFixed(1)}`; return `<path d="M214 190L${p(a)}A138 138 0 0 1 ${p(b)}z" fill="${c}"/>`; }).join("")}</g>
      <circle cx="214" cy="190" r="70" fill="#fff"/><text x="214" y="226" text-anchor="middle" font-family="Lilita One, sans-serif" font-size="104" fill="#1f1a2e">?</text>
      ${[[446, 108, 3, -8], [506, 200, 5, 9], [420, 262, 1, -5]].map(([x, y, n, g]) => `<g transform="rotate(${g} ${x} ${y})"><circle cx="${x + 5}" cy="${y + 9}" r="50" fill="#4f1f02"/><circle cx="${x}" cy="${y}" r="50" fill="#ffc629"/><circle cx="${x}" cy="${y}" r="39" fill="none" stroke="#a87a00" stroke-width="4"/><text x="${x}" y="${y + 19}" text-anchor="middle" font-family="Lilita One, sans-serif" font-size="54" fill="#1f1a2e">${n}</text></g>`).join("")}
    </svg>
    <div><span><h2>Quest</h2><span>${Quest.sobra()} perguntas inéditas</span></span><b>${Quest.emAndamento() ? "Continuar" : "Jogar"}</b></div>
  </button>
  <button class="jogo impostor" data-a="im" aria-label="Jogar Impostor">
    <svg viewBox="0 0 600 380" aria-hidden="true">
      <rect width="600" height="380" fill="#3a1d63"/>
      <path d="M0 292Q170 240 330 288T600 268V380H0z" fill="#26103f"/>
      <g fill="#8d6bc0"><circle cx="112" cy="188" r="50"/><path d="M34 380q0-122 78-122t78 122z"/><circle cx="488" cy="188" r="50"/><path d="M410 380q0-122 78-122t78 122z"/></g>
      <path d="M186 380q0-150 114-150t114 150z" fill="#ffc629"/><circle cx="300" cy="160" r="72" fill="#ffe2b8"/>
      <path d="M222 136q78-26 156 0 4 48-38 50-28 0-40-22-12 22-40 22-42-2-38-50z" fill="#1f1a2e"/><ellipse cx="266" cy="154" rx="17" ry="11" fill="#fff"/><ellipse cx="334" cy="154" rx="17" ry="11" fill="#fff"/><circle cx="272" cy="154" r="7" fill="#1f1a2e"/><circle cx="340" cy="154" r="7" fill="#1f1a2e"/>
      <path d="M276 204q28 16 52-6" fill="none" stroke="#1f1a2e" stroke-width="7" stroke-linecap="round"/>
      <path d="M212 104q88-34 176 0l-14-12q-10-66-74-66t-74 66z" fill="#e23d28"/><path d="M226 92q74-28 148 0" fill="none" stroke="#1f1a2e" stroke-width="14"/>
    </svg>
    <div><span><h2>Impostor</h2><span>${Impostor.sobra()} palavras e perguntas inéditas</span></span><b>${Impostor.emAndamento() ? "Continuar" : "Jogar"}</b></div>
  </button>
</main>`,
      acoes: { ia: () => ir("ia"), pf: () => ir("pf"), np: () => ir("np"), sf: () => ir("sf"), cn: () => ir("cn"), st: () => ir("st"), et: () => ir("et"), qt: () => ir("qt"), im: () => ir("im"), instalar: Instalar.pedir },
    });
  },
};
{
  // Recarregou no meio de uma partida: volta direto para ela.
  const inicio = () => { const k = Base.ler("aberto", null); if (JOGOS[k]?.emAndamento()) ir(k); else Hub.abrir(); };
  inicio();
  for (const j of Object.values(JOGOS)) j.aoMudarBaralho(() => { if (document.querySelector(".jogo")) Hub.abrir(); });
  // Guarda as partidas se uma versão nova entrar com o app aberto e o aparelho não tiver armazenamento.
  try {
    const hot = window.claude?.hot;
    hot?.snapshot?.(() => ({ aberto: Base.ler("aberto", null), ...Object.fromEntries(Object.entries(JOGOS).map(([k, j]) => [k, j.estado()])) }));
    hot?.ready?.((d) => {
      if (!d) return;
      for (const k in JOGOS) JOGOS[k].restaurar(d[k]);
      if (JOGOS[d.aberto]?.emAndamento()) ir(d.aberto);
    });
  } catch {}
}
