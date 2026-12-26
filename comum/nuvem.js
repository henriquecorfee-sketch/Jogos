// Guarda as cartas que já saíram no banco do artifact, para valer entre aparelhos.
// Sem o banco (arquivo local, sem login no Claude), o jogo segue só com a memória do aparelho.
// Documentos: <jogo>-usadas/<aparelho> { dados } e <jogo>-baralho/estado { zerado }.
const Nuvem = {
  async ligar(jogo, mem) {
    const db = (await window.claude?.use?.("db").catch(() => null)) || null;
    if (!db) return;
    let aparelho = Base.ler("aparelho", null);
    if (!aparelho) { aparelho = "a" + Math.random().toString(36).slice(2, 12); Base.gravar("aparelho", aparelho); }
    let zeradoLa = 0, enviando = false, denovo = false;
    const leu = { usadas: false, estado: false };
    async function enviar() {
      if (!leu.usadas || !leu.estado) return;
      if (enviando) { denovo = true; return; }
      enviando = true;
      const { usadas, zerado } = mem.exportar();
      try {
        if (zerado > zeradoLa) { await db.doc(`${jogo}-baralho/estado`).set({ zerado }); zeradoLa = zerado; }
        await db.doc(`${jogo}-usadas/${aparelho}`).set({ dados: JSON.stringify(usadas) });
      } catch {}
      enviando = false;
      if (denovo) { denovo = false; enviar(); }
    }
    const pronto = (k, s) => { if (!leu[k] && !s.metadata?.fromCache) { leu[k] = true; if (Object.keys(mem.exportar().usadas).length) enviar(); } };
    db.doc(`${jogo}-baralho/estado`).onSnapshot((s) => {
      if (s.exists) { zeradoLa = Math.max(zeradoLa, Number(s.data().zerado) || 0); mem.juntar({ zerado: zeradoLa }); }
      pronto("estado", s);
    }, () => {});
    db.collection(`${jogo}-usadas`).onSnapshot((s) => {
      for (const d of s.docs) { try { mem.juntar({ usadas: JSON.parse(d.data().dados) }); } catch {} }
      pronto("usadas", s);
    }, () => {});
    mem.aoGravar(enviar);
  },
};
