// Impostor. Palavras: "Palavra = dica do impostor" (na família, mais "= emoji"), separadas por ponto e vírgula.
// Perguntas: "pergunta de todos | pergunta do impostor", uma por linha; as duas pedem o mesmo tipo de resposta.
// Categoria nova ou cartas novas: pacote no fim da lista, com as mesmas chaves de IMPOSTOR_CATS / IMPOSTOR_BARALHOS.
window.IMPOSTOR_CATS = {
  animais: { n: "Animais" }, comidas: { n: "Comidas" }, objetos: { n: "Objetos" }, filmes: { n: "Filmes" }, locais: { n: "Locais" }, esportes: { n: "Esportes" },
  natal: { n: "Natal", epoca: true },
  profissoes: { n: "Profissões" }, marcas: { n: "Marcas" }, ferramentas: { n: "Ferramentas" }, veiculos: { n: "Veículos" }, superpoderes: { n: "Superpoderes" }, medos: { n: "Medos" },
  invencoes: { n: "Invenções" }, celebridades: { n: "Celebridades" }, jogos: { n: "Jogos" }, anime: { n: "Anime" }, corpo: { n: "Corpo e Saúde" }, escola: { n: "Escola e Educação" },
  hobbies: { n: "Hobbies e Atividades" }, amor: { n: "Amor e Romance" }, paises: { n: "Países" }, cidades: { n: "Cidades" },
  musica: { n: "Música" }, casa: { n: "Casa" }, roupas: { n: "Roupas" }, brasil: { n: "Coisas do Brasil" },
  fanimais: { n: "Animais", familia: true }, fcomidas: { n: "Comidas", familia: true }, fbrincar: { n: "Brincadeiras", familia: true }, fmundo: { n: "Mundo", familia: true },
};
window.IMPOSTOR_BARALHOS = {
  dia: { n: "Dia a Dia" }, gelo: { n: "Quebra-Gelo" }, amor: { n: "Amor e Relacionamentos" }, festas: { n: "Festas & Baladas" }, criancas: { n: "Crianças", selo: "Família" },
  natal: { n: "Natal", epoca: true }, ese: { n: "E Se...?" }, competitivo: { n: "Competitivo" },
  picante: { n: "Picante", adulto: true, selo: "Adultos" }, humor: { n: "Humor Negro", adulto: true, selo: "Adultos" },
};
window.CARTAS_IM = [
{ id: "base", data: "2026-12-28", palavras: {
animais: `Elefante = memória; Girafa = altura; Pinguim = elegante; Tubarão = perigo; Morcego = noite; Camelo = reserva; Polvo = braços; Coruja = sabedoria; Canguru = pulo; Tartaruga = calma; Papagaio = conversa; Cobra = silêncio; Abelha = trabalho; Raposa = esperteza; Leão = realeza; Golfinho = inteligência; Formiga = fila; Galo = manhã; Porco-espinho = distância; Capivara = tranquilidade; Tamanduá = língua; Vaga-lume = brilho; Camaleão = disfarce; Urubu = céu`,
comidas: `Pizza = fatia; Feijoada = sábado; Sushi = arroz; Hambúrguer = camadas; Lasanha = domingo; Brigadeiro = festa; Coxinha = salgado; Pão de queijo = Minas; Açaí = roxo; Churrasco = brasa; Pipoca = barulho; Sorvete = calor; Tapioca = goma; Macarrão = fio; Panqueca = virar; Sopa = colher; Omelete = ovo; Pastel = feira; Strogonoff = creme; Pudim = furo; Cuscuz = vapor; Torrada = crocante; Moqueca = praia; Chocolate = presente`,
objetos: `Guarda-chuva = esquecer; Espelho = reflexo; Relógio = pressa; Tesoura = corte; Controle remoto = sofá; Travesseiro = descanso; Chave = segredo; Mochila = costas; Vela = chama; Escova de dentes = manhã; Óculos = nitidez; Ventilador = giro; Lanterna = escuro; Carteira = bolso; Garrafa = sede; Bússola = direção; Calculadora = conta; Ímã = atração; Isqueiro = faísca; Mala = viagem; Pente = ordem; Termômetro = febre; Cadeado = proteção; Balança = verdade`,
filmes: `Titanic = navio; O Rei Leão = herdeiro; Matrix = pílula; Avatar = azul; Shrek = pântano; Toy Story = quarto; Procurando Nemo = pai; Jurassic Park = ilha; Star Wars = galáxia; Harry Potter = escola; Homem-Aranha = teia; Frozen = irmãs; O Auto da Compadecida = sertão; Cidade de Deus = câmera; Tropa de Elite = missão; Rocky = escadaria; Tubarão = verão; E.T. = bicicleta; Esqueceram de Mim = férias; Divertida Mente = emoções; Velozes e Furiosos = família; O Senhor dos Anéis = jornada; Barbie = rosa; Batman = noite`,
locais: `Praia = areia; Hospital = espera; Aeroporto = despedida; Biblioteca = silêncio; Cinema = escuro; Supermercado = lista; Igreja = sino; Zoológico = passeio; Museu = passado; Estádio = multidão; Fazenda = campo; Shopping = vitrine; Elevador = aperto; Cemitério = flores; Hotel = hóspede; Prisão = grade; Circo = lona; Padaria = cheiro; Parque de diversões = grito; Farmácia = receita; Academia = esforço; Rodoviária = bagagem; Teatro = cortina; Caverna = eco`,
esportes: `Futebol = onze; Vôlei = rede; Basquete = altura; Natação = touca; Tênis = saque; Judô = respeito; Surfe = equilíbrio; Skate = rodinhas; Boxe = luva; Ginástica artística = nota; Handebol = mãos; Golfe = silêncio; Ciclismo = pedal; Maratona = fôlego; Xadrez = estratégia; Fórmula 1 = curva; Esgrima = máscara; Arco e flecha = mira; Hipismo = parceria; Remo = sincronia; Peteca = penas; Capoeira = roda; Beisebol = base; Escalada = topo`,
natal: `Papai Noel = saco; Árvore de Natal = pinheiro; Peru = forno; Panetone = frutas; Presépio = palha; Rena = nariz; Trenó = neve; Amigo secreto = papel; Pisca-pisca = luzes; Rabanada = canela; Ceia = mesa; Estrela = topo; Guirlanda = porta; Meia = lareira; Presente = laço; Duende = ajudante; Sino = som; Carta = pedido; Missa do Galo = meia-noite; Boneco de neve = cenoura; Uva-passa = discussão; Chaminé = entrada; Gorro = vermelho; Bola de Natal = galho`,
profissoes: `Médico = plantão; Professor = paciência; Bombeiro = sirene; Piloto = altura; Dentista = medo; Advogado = argumento; Cozinheiro = tempero; Policial = ordem; Cabeleireiro = conversa; Astronauta = capacete; Pedreiro = massa; Veterinário = carinho; Garçom = bandeja; Jornalista = pergunta; Ator = fingir; Carteiro = porta; Mecânico = graxa; Juiz = decisão; Fotógrafo = momento; Arquiteto = projeto; Detetive = pista; Pescador = história; Motorista = trânsito; Palhaço = sapato`,
marcas: `Coca-Cola = segredo; Nike = tênis; Apple = maçã; McDonald's = arcos; Google = pergunta; Havaianas = verão; Netflix = maratona; Lego = encaixe; Ferrari = cavalo; Natura = perfume; Nestlé = ninho; Samsung = tela; Adidas = listras; Disney = castelo; Bombril = utilidades; Havan = estátua; Magazine Luiza = Lu; O Boticário = presente; Toyota = confiança; Uber = corrida; Itaú = laranja; Guaraná Antarctica = brasileiro; Amazon = caixa; Red Bull = asas`,
ferramentas: `Martelo = barulho; Serrote = dentes; Chave de fenda = giro; Furadeira = vizinho; Alicate = aperto; Trena = medida; Lixa = áspera; Enxada = terra; Pá = buraco; Machado = lenha; Parafusadeira = bateria; Nível = bolha; Pincel = tinta; Escada = degrau; Carrinho de mão = peso; Regador = planta; Estilete = lâmina; Pé de cabra = alavanca; Rastelo = folhas; Maçarico = calor; Formão = madeira; Colher de pedreiro = cimento; Facão = mato; Chave inglesa = ajuste`,
veiculos: `Bicicleta = equilíbrio; Avião = janela; Submarino = profundo; Helicóptero = barulho; Trem = trilho; Ônibus = ponto; Moto = vento; Caminhão = estrada; Trator = lavoura; Barco a vela = sopro; Ambulância = urgência; Patinete = calçada; Foguete = contagem; Metrô = subterrâneo; Carroça = antigo; Balão = cesto; Jet ski = onda; Fusca = clássico; Kombi = espaço; Navio = porto; Táxi = corrida; Bonde = turismo; Teleférico = cabo; Canoa = rio`,
superpoderes: `Invisibilidade = ninguém; Voar = céu; Superforça = peso; Ler mentes = pensamento; Teletransporte = instante; Parar o tempo = congelar; Visão de raio X = através; Supervelocidade = rastro; Imortalidade = sempre; Falar com animais = bichos; Respirar embaixo d'água = mar; Controlar o fogo = quente; Prever o futuro = amanhã; Mudar de forma = outro; Ficar gigante = tamanho; Encolher = formiga; Cura = ferida; Visão noturna = escuro; Mover objetos com a mente = concentração; Elasticidade = esticar; Controlar o clima = nuvem; Clonar-se = cópia; Atravessar paredes = fantasma; Lançar raios = tempestade`,
medos: `Altura = vertigem; Escuro = noite; Barata = chinelo; Aranha = patas; Palhaço = riso; Falar em público = plateia; Agulha = picada; Fantasma = susto; Trovão = barulho; Avião = turbulência; Elevador = preso; Cobra = rastejar; Dentista = cadeira; Solidão = silêncio; Mar aberto = fundo; Rato = rabo; Ser esquecido = memória; Multidão = aperto; Injeção = braço; Fogo = fumaça; Ficar sem bateria = porcentagem; Prova = nota; Boneca antiga = olhos; Sangue = desmaio`,
invencoes: `Roda = movimento; Lâmpada = ideia; Telefone = distância; Internet = conexão; Televisão = sala; Geladeira = frio; Avião = Dumont; Penicilina = acaso; Imprensa = cópias; Relógio = tempo; Vacina = prevenção; Computador = processar; Bússola = norte; Pólvora = explosão; Papel = folha; Rádio = onda; Micro-ondas = pressa; Fotografia = lembrança; Elevador = andar; Óculos = lente; Vaso sanitário = descarga; Zíper = fechar; GPS = satélite; Roupa = corpo`,
celebridades: `Pelé = camisa; Anitta = funk; Neymar = drible; Silvio Santos = auditório; Xuxa = nave; Ivete Sangalo = trio; Ayrton Senna = capacete; Beyoncé = rainha; Michael Jackson = passo; Cristiano Ronaldo = gol; Lionel Messi = canhota; Taylor Swift = pulseira; Fausto Silva = domingo; Roberto Carlos = azul; Marília Mendonça = sofrência; Gisele Bündchen = passarela; Wagner Moura = capitão; Fernanda Montenegro = teatro; Elvis Presley = topete; Marilyn Monroe = vestido; Rebeca Andrade = salto; Zeca Pagodinho = samba; Ana Maria Braga = café; Luciano Huck = sábado`,
jogos: `Banco Imobiliário = dinheiro; Truco = blefe; Dominó = pontas; Uno = cores; Xadrez = rei; Dama = pular; Detetive = suspeito; War = território; Jogo da Velha = três; Forca = letras; Minecraft = blocos; Super Mario = bigode; Tetris = encaixe; Pac-Man = labirinto; Free Fire = queda; FIFA = controle; Paciência = sozinho; Buraco = canastra; Bingo = sorte; Sudoku = números; Pokémon GO = rua; Candy Crush = doce; Sinuca = taco; Totó = girar`,
anime: `Naruto = vila; Dragon Ball = esfera; One Piece = chapéu; Pokémon = captura; Death Note = caderno; Sailor Moon = lua; Cavaleiros do Zodíaco = armadura; Attack on Titan = muralha; Demon Slayer = respiração; Yu-Gi-Oh! = cartas; Jujutsu Kaisen = maldição; My Hero Academia = escola; Hunter x Hunter = exame; Bleach = espada; Fullmetal Alchemist = troca; One Punch Man = careca; Spy x Family = disfarce; Inuyasha = poço; Digimon = parceiro; Haikyuu!! = quadra; Tokyo Ghoul = fome; Super Campeões = bola; Beyblade = pião; Meu Amigo Totoro = floresta`,
corpo: `Coração = ritmo; Cérebro = comando; Joelho = dobra; Umbigo = nascimento; Pulmão = ar; Cotovelo = dor; Sobrancelha = expressão; Língua = gosto; Vacina = braço; Febre = calor; Gripe = lenço; Dor de cabeça = silêncio; Sono = oito; Espirro = saúde; Cárie = doce; Soluço = susto; Gesso = assinatura; Curativo = machucado; Dieta = segunda-feira; Impressão digital = único; Bocejo = contagioso; Alergia = coceira; Alongamento = elástico; Cicatriz = história`,
escola: `Lousa = giz; Recreio = sino; Prova = estudo; Caderno = linhas; Lição de casa = tarde; Diretoria = bronca; Uniforme = igual; Boletim = assinatura; Merenda = fila; Matemática = números; Redação = tema; Formatura = beca; Cola = escondido; Lápis = ponta; Borracha = erro; Educação física = quadra; Geografia = mapa; Chamada = presente; Excursão = ônibus; Laboratório = experiência; Férias = descanso; Vestibular = futuro; Dicionário = significado; Mochila = peso`,
hobbies: `Pescaria = espera; Jardinagem = terra; Fotografia = luz; Crochê = linha; Leitura = página; Dança = passo; Culinária = receita; Acampamento = barraca; Videogame = fase; Pintura = tela; Quebra-cabeça = peças; Colecionar figurinhas = álbum; Violão = cordas; Trilha = mato; Origami = dobra; Corrida = manhã; Karaokê = microfone; Ioga = respiração; Marcenaria = madeira; Observar pássaros = binóculo; Teatro = palco; Costura = agulha; Maratonar séries = sofá; Cerâmica = barro`,
amor: `Casamento = sim; Primeiro beijo = nervoso; Aliança = dedo; Buquê = jogar; Lua de mel = viagem; Ciúme = desconfiança; Serenata = janela; Carta de amor = envelope; Namoro = apresentar; Término = choro; Jantar romântico = vela; Cupido = flecha; Abraço = aperto; Saudade = distância; Sogra = visita; Dia dos Namorados = junho; Alma gêmea = metade; Flerte = olhar; Pedido de casamento = joelho; Declaração = coragem; Crush = segredo; Noivado = promessa; Encontro às cegas = surpresa; Bodas = anos`,
paises: `Brasil = verde; Japão = sol; Itália = massa; França = torre; Egito = areia; Austrália = saltos; Estados Unidos = estrelas; Argentina = tango; México = pimenta; China = muralha; Índia = cores; Portugal = navegação; Espanha = touro; Alemanha = cerveja; Canadá = folha; Rússia = gelo; Grécia = mitos; Inglaterra = chá; Jamaica = reggae; Suíça = precisão; Holanda = tulipa; África do Sul = safári; Peru = montanha; Chile = comprido`,
cidades: `Rio de Janeiro = cartão-postal; São Paulo = trânsito; Paris = romance; Nova York = táxi; Salvador = ladeira; Londres = relógio; Roma = ruínas; Tóquio = luzes; Veneza = água; Brasília = planejada; Gramado = frio; Recife = pontes; Lisboa = bonde; Dubai = luxo; Curitiba = capivara; Manaus = floresta; Las Vegas = aposta; Barcelona = arquitetura; Buenos Aires = tango; Ouro Preto = igrejas; Cairo = pirâmides; Fortaleza = vento; Amsterdã = bicicletas; Belo Horizonte = bares`,
musica: `Samba = pé; Rock = guitarra; Sertanejo = chapéu; Funk = batida; Bossa nova = banquinho; Forró = par; Violino = arco; Bateria = braços; Piano = teclas; Flauta = sopro; Maestro = batuta; Refrão = repetir; Show = multidão; Fone de ouvido = particular; Microfone = voz; Coral = juntos; Hino Nacional = mão no peito; Disco de vinil = chiado; Sanfona = fole; Pandeiro = platinelas; Playlist = escolha; DJ = pista; Ópera = agudo; Triângulo = metal`,
casa: `Sofá = cochilo; Geladeira = ímã; Chuveiro = vapor; Cama = lençol; Janela = vista; Tapete = pés; Fogão = chama; Máquina de lavar = girar; Vassoura = canto; Varal = sol; Campainha = visita; Garagem = carro; Varanda = rede; Panela de pressão = chiado; Lixeira = tampa; Cortina = tecido; Porão = escuro; Piscina = mergulho; Guarda-roupa = portas; Liquidificador = barulho; Quadro = parede; Torneira = pingo; Tomada = energia; Jardim = grama`,
roupas: `Gravata = nó; Biquíni = praia; Meia = par; Pijama = noite; Chapéu = cabeça; Vestido de noiva = branco; Jaqueta de couro = moto; Bermuda = joelho; Salto alto = equilíbrio; Cachecol = pescoço; Luva = dedos; Cinto = furo; Terno = formal; Chinelo = dedo; Avental = cozinha; Boné = aba; Camiseta = estampa; Calça jeans = azul; Capa de chuva = plástico; Suéter = lã; Fantasia = personagem; Cueca = gaveta; Bota = cano; Macacão = inteiro`,
brasil: `Carnaval = fantasia; Festa junina = fogueira; Cristo Redentor = braços; Caipirinha = limão; Saci = pulo; Jogo do bicho = palpite; Novela = capítulo; Fila do banco = senha; Gambiarra = improviso; Rapadura = dureza; Boteco = mesa; Chimarrão = roda; Trio elétrico = rua; Curupira = pés; Rede = balanço; Pix = chave; Orelhão = ficha; Vaquinha = juntar; Jangada = vento; Berimbau = arame; Paçoca = farelo; Lençóis Maranhenses = dunas; Cafezinho = visita; Carteira de trabalho = azul`,
fanimais: `Cachorro = amigo = 🐶; Gato = bigode = 🐱; Vaca = fazenda = 🐮; Porco = lama = 🐷; Sapo = pulo = 🐸; Macaco = árvore = 🐵; Coelho = orelha = 🐰; Pato = lagoa = 🦆; Leão = juba = 🦁; Tigre = listras = 🐯; Urso = mel = 🐻; Peixe = água = 🐟; Borboleta = asas = 🦋; Abelha = flor = 🐝; Tartaruga = devagar = 🐢; Elefante = tromba = 🐘; Cavalo = correr = 🐴; Galinha = ovo = 🐔; Baleia = mar = 🐳; Girafa = pescoço = 🦒`,
fcomidas: `Banana = casca = 🍌; Maçã = vermelha = 🍎; Uva = cacho = 🍇; Melancia = verão = 🍉; Morango = pontinhos = 🍓; Pão = padaria = 🍞; Queijo = furinhos = 🧀; Ovo = casca = 🥚; Pizza = redonda = 🍕; Sorvete = gelado = 🍦; Bolo = festa = 🎂; Milho = espiga = 🌽; Cenoura = laranja = 🥕; Leite = branco = 🥛; Pipoca = filme = 🍿; Biscoito = lanche = 🍪; Batata frita = palito = 🍟; Abacaxi = coroa = 🍍; Pirulito = palito = 🍭; Cachorro-quente = salsicha = 🌭`,
fbrincar: `Bola = chute = ⚽; Pipa = vento = 🪁; Boneca = colo = 🪆; Balão = festa = 🎈; Quebra-cabeça = peças = 🧩; Videogame = controle = 🎮; Bicicleta = pedal = 🚲; Skate = rodas = 🛹; Ursinho = abraço = 🧸; Ioiô = corda = 🪀; Carrossel = girar = 🎠; Desenho = cores = 🎨; Dado = números = 🎲; Boliche = pinos = 🎳; Escorregador = descer = 🛝; Mágica = cartola = 🎩; Tambor = barulho = 🥁; Robô = metal = 🤖; Piscina = água = 🏊; Trenzinho = trilho = 🚂`,
fmundo: `Sol = calor = ☀️; Lua = noite = 🌙; Estrela = brilho = ⭐; Arco-íris = cores = 🌈; Chuva = nuvem = 🌧️; Neve = frio = ❄️; Vulcão = quente = 🌋; Praia = areia = 🏖️; Árvore = folha = 🌳; Flor = perfume = 🌻; Avião = céu = ✈️; Barco = água = ⛵; Carro = roda = 🚗; Foguete = espaço = 🚀; Castelo = rei = 🏰; Casa = porta = 🏠; Montanha = alta = ⛰️; Fogueira = quente = 🔥; Ponte = passar = 🌉; Planeta Terra = redondo = 🌍`,
}, perguntas: {
dia: `Que horas você costuma acordar no domingo? | Que horas você costuma dormir no sábado?
O que você come no café da manhã? | O que você come quando bate fome de madrugada?
Quantos minutos dura o seu banho? | Quantos minutos você leva para sair da cama?
Qual tarefa de casa você mais detesta? | Qual tarefa de casa você faz melhor?
Que aplicativo você mais usa? | Que aplicativo você já apagou do celular?
O que nunca falta na sua geladeira? | O que você sempre esquece de comprar no mercado?
Quantas vezes por dia você olha o celular? | Quantos copos de água você bebe por dia?
Que objeto você vive perdendo? | Que objeto você sempre leva na bolsa ou no bolso?
Que comida você pede por aplicativo? | Que comida você sabe cozinhar bem?
O que você faz no trânsito parado? | O que você faz numa sala de espera?
Qual é o pior dia da semana? | Em que dia da semana você faz faxina?
Quanto você gasta num almoço fora? | Quanto você gasta num presente de aniversário?
O que você faz assim que chega em casa? | O que você faz logo antes de dormir?
Quem neste grupo mais se atrasa? | Quem neste grupo dorme mais?
Quem neste grupo cozinha melhor? | Quem neste grupo come mais rápido?
Que barulho mais te irrita? | Que barulho te ajuda a relaxar?
Quantos pares de sapato você tem? | Quantas camisetas você tem?
Onde você guarda dinheiro em casa? | Onde você esconderia um doce em casa?`,
gelo: `Que animal combina com você? | Que animal você teria medo de encontrar?
Que lugar do mundo você quer conhecer? | Que lugar do mundo você não visitaria?
Que música você canta no chuveiro? | Que música você não aguenta mais ouvir?
Qual foi o seu apelido de infância? | Que nome você daria a um cachorro?
Que famoso você chamaria para jantar? | Que famoso faria o seu papel num filme?
Qual é a sua comida favorita? | Que comida você odiava quando era criança?
Que talento você queria ter? | Que talento escondido você tem?
Que filme você já viu várias vezes? | Que filme te fez dormir?
Que profissão você queria ter quando criança? | Que profissão você jamais teria?
Com quantos anos você aprendeu a andar de bicicleta? | Com quantos anos você ganhou o primeiro celular?
O que te faz rir na hora? | O que te deixa com vergonha?
Que cor combina com a sua personalidade? | De que cor você nunca pintaria a casa?
Que personagem de desenho parece com você? | Que personagem de desenho te irrita?
Quem neste grupo seria um bom presidente? | Quem neste grupo seria um bom espião?
Quem neste grupo conta as melhores piadas? | Quem neste grupo ri mais alto?
Que cheiro lembra a sua infância? | Que cheiro você não suporta?
O que você levaria para uma ilha deserta? | O que você salvaria se a casa pegasse fogo?
Que palavra você fala demais? | Que palavra você acha feia?`,
amor: `Que lugar é bom para um primeiro encontro? | Que lugar é péssimo para um primeiro encontro?
O que mais chama a sua atenção em alguém? | O que te faz perder o interesse em alguém?
Com quantos anos é bom casar? | Com quantos anos foi o seu primeiro beijo?
Que presente você daria no Dia dos Namorados? | Que presente você odiaria ganhar no Dia dos Namorados?
Que música combina com casamento? | Que música combina com fim de namoro?
Qual é o melhor lugar para uma lua de mel? | Qual é o melhor lugar para esquecer um ex?
O que não pode faltar num relacionamento? | O que mais causa briga num relacionamento?
Quantos meses de namoro antes de morar junto? | Quantos meses para superar um término?
Que apelido carinhoso você usaria? | Que apelido carinhoso você acha ridículo?
Que famoso é um bom partido? | Que famoso daria trabalho num namoro?
O que você faria num jantar romântico? | O que você faria para pedir desculpas?
Que mentira contam no primeiro encontro? | Que mentira contam para terminar?
Quem neste grupo é mais romântico? | Quem neste grupo é mais ciumento?
Quem neste grupo casaria em Las Vegas? | Quem neste grupo choraria no próprio casamento?
Quantos dias você espera por uma resposta? | Quantos dias dura uma briga de casal?
Que qualidade a pessoa ideal precisa ter? | Que defeito você consegue aceitar?
Que filme combina com um casal? | Que filme você veria depois de um término?
Onde você faria um pedido de casamento? | Onde você passaria um aniversário de namoro?`,
festas: `Que horas você chega numa festa das 21h? | Que horas você vai embora de uma festa?
Que música enche a pista? | Que música esvazia a pista?
Que bebida não pode faltar na festa? | Que bebida você pede no restaurante?
Que comida de festa você ataca primeiro? | Que comida de festa sempre sobra?
Que fantasia você usaria no Carnaval? | Que fantasia você usaria no Dia das Bruxas?
Qual é o melhor tema para uma festa? | Qual é o pior tema para uma festa?
Quantos convidados tem a festa perfeita? | Quantas festas você vai por ano?
O que você faz quando não conhece ninguém na festa? | O que você faz quando a festa está chata?
O que não pode faltar num churrasco? | O que você leva quando te chamam para um churrasco?
Que cantor você contrataria para o seu aniversário? | Que cantor faria você sair da festa?
Que desculpa você dá para não ir a uma festa? | Que desculpa você dá para ir embora mais cedo?
Quem neste grupo dança melhor? | Quem neste grupo dorme na festa?
Quem neste grupo perde o celular na balada? | Quem neste grupo puxa o karaokê?
Que música você cantaria no karaokê? | Que música você dança escondido?
Quanto vale o ingresso de um bom show? | Quanto você gasta numa noite fora?
Que roupa você usa numa balada? | Que roupa você usa num casamento?
Que brincadeira anima qualquer festa? | Que brincadeira de festa você detesta?
Que dia é melhor para dar uma festa? | Que dia é melhor para descansar?`,
criancas: `Qual é o seu animal favorito? | Que animal é muito engraçado?
Que doce você mais gosta? | Que fruta você mais gosta?
Do que você gosta de brincar? | Do que você brinca quando está chovendo?
Que desenho você assiste? | Que desenho os adultos conhecem?
Qual é a sua cor favorita? | De que cor é a sua mochila?
Que superpoder você queria ter? | Que superpoder seria muito bobo?
O que você quer ser quando crescer? | Quem ajuda as pessoas no trabalho?
Que bicho você queria ter em casa? | Que bicho não cabe em casa?
O que você come no lanche? | O que você come no almoço?
Do que você tem medo? | O que é muito barulhento?
Para onde você iria num foguete? | Para onde você iria nas férias?
Que sabor de sorvete é o melhor? | Que sabor de bolo é o melhor?
Quantos brinquedos você tem no quarto? | Quantos amigos você tem na escola?
Que matéria da escola é mais legal? | Que matéria da escola é mais difícil?
Quem neste grupo corre mais rápido? | Quem neste grupo é mais engraçado?
Quem neste grupo conta boas histórias? | Quem neste grupo se esconde melhor?
O que você pediria a um gênio? | O que você pediria de aniversário?
Que barulho um monstro faz? | Que barulho uma barriga com fome faz?`,
natal: `Que comida não pode faltar na ceia? | Que comida da ceia você deixa no prato?
Que presente você quer ganhar no Natal? | Que presente ruim você já ganhou?
Que horas a sua família come a ceia? | Que horas você dorme no Natal?
Com quantos anos você descobriu a verdade sobre o Papai Noel? | Com quantos anos você deixou de ganhar brinquedo?
Quanto deve custar o amigo secreto? | Quanto custa uma boa ceia?
Que filme combina com o Natal? | Que filme combina com o Ano-Novo?
O que você pediria ao Papai Noel? | O que você prometeu para o Ano-Novo?
Que parente anima o Natal? | Que parente faz a pergunta chata no Natal?
Que música toca demais no Natal? | Que música toca na virada do ano?
De que cor é uma árvore de Natal bonita? | De que cor é a sua roupa de Ano-Novo?
Onde você passaria um Natal diferente? | Onde você passaria a virada do ano?
O que você faz depois da ceia? | O que você faz no dia 25 à tarde?
Quem neste grupo come mais na ceia? | Quem neste grupo dá os melhores presentes?
Quem neste grupo seria um bom Papai Noel? | Quem neste grupo compra presente na última hora?
Que sobremesa é a cara do Natal? | Que sobremesa você levaria a uma festa?
Quantos dias antes você monta a árvore? | Quantos dias duram as sobras da ceia?`,
ese: `E se você ganhasse 1 milhão, o que compraria primeiro? | E se você perdesse tudo, o que faria primeiro?
E se você ficasse invisível por um dia, aonde iria? | E se você pudesse voar por um dia, aonde iria?
E se você virasse um animal, qual seria? | E se um animal falasse, qual você queria ouvir?
E se só existisse uma comida, qual seria? | E se uma comida sumisse para sempre, qual seria?
E se você voltasse no tempo, para que ano iria? | E se você fosse ao futuro, para que ano iria?
E se você fosse presidente, o que mudaria? | E se você fosse o chefe por um dia, o que mudaria?
E se a internet acabasse, o que você faria? | E se a luz acabasse por uma semana, o que você faria?
E se você trocasse de vida com um famoso, quem seria? | E se um famoso morasse com você, quem seria?
E se um zumbi aparecesse, onde você se esconderia? | E se chovesse sem parar, para onde você iria?
E se você abrisse um restaurante, o que serviria? | E se você abrisse uma loja, o que venderia?
E se você tivesse um quarto secreto, o que guardaria? | E se você achasse um baú, o que queria que tivesse?
E se o dia tivesse 30 horas, o que faria com as extras? | E se você não precisasse dormir, o que faria à noite?
E se você pudesse aprender algo num segundo, o que seria? | E se você pudesse esquecer algo, o que seria?
E se você escrevesse um livro, sobre o que seria? | E se fizessem um filme da sua vida, que gênero seria?
E se alguém neste grupo virasse vilão, quem seria? | E se alguém neste grupo ficasse famoso, quem seria?
E se você morasse em outro país, qual seria? | E se você nunca mais pudesse visitar um país, qual seria?
E se você criasse um feriado, para que seria? | E se você proibisse uma coisa, o que seria?
E se você encontrasse um extraterrestre, o que diria? | E se você encontrasse o seu ídolo, o que diria?`,
competitivo: `Em que jogo você ganha de todo mundo? | Em que jogo você sempre perde?
Quantas flexões você faz seguidas? | Quantos minutos você corre sem parar?
Que esporte você joga bem? | Que esporte você só assiste?
De 0 a 10, quanto você odeia perder? | De 0 a 10, quanto você joga limpo?
O que você faz quando perde? | O que você faz quando ganha?
Que atleta é o maior de todos? | Que atleta você queria ser por um dia?
Quem neste grupo rouba no jogo? | Quem neste grupo não sabe perder?
Quem neste grupo venceria uma corrida? | Quem neste grupo venceria uma queda de braço?
Que prêmio faria você se esforçar? | Que prêmio você recusaria?
Quantos pedaços de pizza você come numa aposta? | Quantos segundos você prende a respiração?
Em que você é melhor que a sua família? | Em que a sua família é melhor que você?
Que programa de disputa você ganharia? | De que programa de disputa você sairia primeiro?
Que castigo é bom para quem perde? | Que castigo você jamais aceitaria?
Que matéria você ganharia num quiz? | Que matéria te faria perder um quiz?
Que torcida é a mais animada? | Que torcida é a mais chata?
Quem você escolheria para a sua dupla? | Contra quem você queria jogar uma final?
Quantas horas você já jogou sem parar? | Quantas horas você treinaria por uma medalha?
Que jogo de tabuleiro causa mais briga? | Que jogo de baralho você conhece melhor?`,
picante: `Qual é o lugar mais ousado para um beijo? | Qual é o lugar mais romântico para um beijo?
De 0 a 10, quanto você beija bem? | De 0 a 10, quanto você é tímido?
O que você acha mais atraente em alguém? | O que as pessoas elogiam em você?
Quantas pessoas você já beijou numa noite? | Quantos namoros sérios você já teve?
Que peça de roupa é mais sedutora? | Que peça de roupa você usa para dormir?
Que famoso você beijaria? | Que famoso você teria vergonha de achar bonito?
Que música cria clima? | Que música acaba com o clima?
Que mensagem você já mandou e se arrependeu? | Que mensagem você espera receber à noite?
Quem neste grupo beija melhor, no seu palpite? | Quem neste grupo já ficou com mais gente?
Quem neste grupo manda mensagem para o ex? | Quem neste grupo flerta sem perceber?
Que perfume ou cheiro te conquista? | Que comida é afrodisíaca?
Qual é a melhor cantada? | Qual é a pior cantada?
Quanto tempo dura um beijo perfeito? | Quanto tempo dura um encontro perfeito?
O que não pode acontecer num encontro a dois? | O que sempre acontece num encontro a dois?
Que segredo você contaria só a uma paixão? | Que segredo você não contaria a um namorado?
Que parte do corpo você mais gosta em você? | Que parte do corpo você repara primeiro?`,
humor: `O que você escreveria na sua lápide? | O que você escreveria no seu perfil?
Que música tocaria no seu velório? | Que música toca no seu despertador?
Qual é a pior hora para ter um ataque de riso? | Qual é a pior hora para o celular tocar?
Quem neste grupo morreria primeiro num filme de terror? | Quem neste grupo seria o assassino num filme de terror?
Que objeto você assombraria se fosse fantasma? | Que objeto você quebraria de raiva?
Que desculpa você daria no Juízo Final? | Que desculpa você daria a um guarda de trânsito?
Quem neste grupo ajudaria a esconder um corpo? | Quem neste grupo contaria tudo à polícia?
O que você faria no último dia do mundo? | O que você faria no último dia de férias?
Que notícia faria você fugir do país? | Que notícia faria você sair pulando?
Qual seria a sua última refeição? | Qual foi a pior refeição da sua vida?
Que herança estranha você deixaria? | Que presente estranho você já ganhou?
Que apelido você teria na cadeia? | Que apelido você teria num time de futebol?
Quantos dias você sobreviveria na selva? | Quantos dias você sobreviveria sem celular?
Que lugar é péssimo para passar mal? | Que lugar é péssimo para encontrar o chefe?
De que você seria capaz de morrer de vergonha? | De que você seria capaz de morrer de tédio?
Que profissão combina com um vampiro? | Que profissão combina com um preguiçoso?`,
} },
];
