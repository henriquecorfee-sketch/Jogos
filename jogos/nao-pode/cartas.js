// Baralho do Não Pode. Uma carta por linha: "palavra: cinco proibidas separadas por vírgula".
// Pacote novo entra no fim. Nunca renomeie palavras antigas: o texto identifica a carta já usada.
window.CARTAS_NP = [
{ id: "base", data: "2026-12-26", cartas: `
Praia: areia, mar, sol, verão, biquíni
Futebol: bola, gol, jogador, time, campo
Guarda-chuva: molhar, abrir, tempo, água, proteger
Pizza: queijo, fatia, massa, redonda, italiana
Cachorro: latir, animal, osso, gato, pet
Gato: miar, bigode, cachorro, rato, felino
Escola: aluno, professor, estudar, aula, lição
Hospital: médico, doente, enfermeira, ambulância, cirurgia
Avião: voar, piloto, aeroporto, asa, céu
Bicicleta: pedal, roda, andar, capacete, duas
Aniversário: bolo, parabéns, festa, idade, presente
Natal: Papai Noel, dezembro, árvore, presente, Jesus
Carnaval: fantasia, samba, fevereiro, bloco, desfile
Festa junina: quadrilha, fogueira, São João, caipira, milho
Casamento: noiva, noivo, igreja, aliança, vestido
Chocolate: cacau, doce, Páscoa, barra, marrom
Café: xícara, acordar, preto, manhã, cafeína
Sorvete: gelado, casquinha, sabor, calor, doce
Banana: macaco, amarela, fruta, casca, cacho
Melancia: vermelha, verde, semente, fruta, grande
Abacaxi: coroa, fruta, espinho, casca, amarelo
Feijoada: feijão, porco, arroz, sábado, couve
Churrasco: carne, espeto, brasa, picanha, domingo
Brigadeiro: chocolate, granulado, festa, bolinha, leite condensado
Coxinha: frango, salgado, frita, massa, festa
Pão de queijo: Minas, assado, polvilho, mineiro, lanche
Pastel: feira, frito, recheio, massa, caldo de cana
Pipoca: milho, cinema, estourar, panela, sal
Hambúrguer: pão, carne, lanche, queijo, batata
Batata frita: óleo, ketchup, palito, hambúrguer, crocante
Macarrão: massa, molho, espaguete, italiano, domingo
Sushi: japonês, peixe, arroz, cru, alga
Ovo: galinha, casca, gema, clara, fritar
Leite: vaca, branco, beber, mamadeira, queijo
Pimenta: arder, vermelha, picante, molho, boca
Cebola: chorar, cortar, camada, tempero, descascar
Alho: vampiro, dente, tempero, cheiro, cebola
Mel: abelha, doce, amarelo, urso, colmeia
Água: beber, sede, copo, líquido, rio
Suco: fruta, beber, laranja, copo, espremer
Geladeira: fria, cozinha, comida, porta, gelo
Fogão: cozinha, fogo, panela, gás, cozinhar
Micro-ondas: esquentar, comida, cozinha, prato, minutos
Liquidificador: bater, vitamina, cozinha, barulho, copo
Panela: cozinhar, fogão, tampa, pressão, comida
Garfo: faca, colher, comer, espetar, talher
Colher: sopa, garfo, mexer, talher, comer
Faca: cortar, garfo, afiada, lâmina, cozinha
Sofá: sentar, sala, televisão, almofada, confortável
Cama: dormir, colchão, quarto, travesseiro, deitar
Travesseiro: cabeça, dormir, cama, fronha, macio
Cobertor: frio, cama, dormir, quente, coberta
Televisão: assistir, canal, controle, novela, tela
Controle remoto: televisão, canal, botão, pilha, mudar
Celular: ligar, telefone, tela, aplicativo, mensagem
Computador: teclado, mouse, tela, internet, digitar
Internet: rede, site, wi-fi, navegar, computador
Fone de ouvido: música, orelha, escutar, som, celular
Câmera: foto, tirar, imagem, lente, filmar
Relógio: hora, ponteiro, pulso, minuto, tempo
Despertador: acordar, hora, manhã, tocar, relógio
Espelho: reflexo, olhar, vidro, banheiro, rosto
Chuveiro: banho, água, banheiro, quente, lavar
Sabonete: lavar, banho, mão, espuma, cheiro
Xampu: cabelo, lavar, banho, espuma, condicionador
Escova de dente: pasta, boca, banheiro, limpar, dentista
Toalha: secar, banho, molhado, pano, praia
Papel higiênico: banheiro, limpar, rolo, vaso, branco
Vassoura: varrer, bruxa, chão, limpar, sujeira
Balde: água, limpar, chão, alça, pano
Lixo: jogar, saco, sujeira, reciclar, fedor
Ferro de passar: roupa, quente, amassada, tábua, vapor
Máquina de lavar: roupa, sabão, suja, água, girar
Varal: roupa, secar, pregador, pendurar, estender
Janela: vidro, abrir, vento, cortina, casa
Porta: abrir, fechar, maçaneta, entrar, chave
Chave: porta, abrir, fechadura, trancar, chaveiro
Escada: subir, descer, degrau, andar, elevador
Elevador: subir, prédio, andar, botão, descer
Piscina: nadar, água, mergulhar, clube, cloro
Tapete: chão, pisar, sala, porta, voar
Vela: acender, fogo, bolo, cera, apagar
Lâmpada: luz, acender, gênio, ideia, escuro
Lanterna: luz, escuro, pilha, iluminar, acampar
Ventilador: vento, calor, girar, hélice, ligar
Tesoura: cortar, papel, cabelo, ponta, afiada
Martelo: prego, bater, ferramenta, parede, Thor
Cola: grudar, papel, colar, branca, escola
Lápis: escrever, ponta, borracha, desenhar, papel
Borracha: apagar, lápis, erro, escola, estojo
Caderno: escrever, folha, escola, anotar, capa
Livro: ler, página, história, capa, biblioteca
Dicionário: palavra, significado, livro, consultar, letra
Mochila: costas, escola, carregar, caderno, zíper
Carteira: dinheiro, bolso, documento, cartão, couro
Dinheiro: pagar, nota, moeda, comprar, rico
Cofre: dinheiro, guardar, banco, senha, porquinho
Presente: ganhar, embrulho, aniversário, laço, Natal
Boneca: brincar, menina, Barbie, brinquedo, vestir
Pipa: voar, linha, vento, papel, cerol
Bola de gude: vidro, criança, jogar, pequena, brincar
Pião: girar, corda, brinquedo, madeira, rodar
Quebra-cabeça: peça, montar, encaixar, imagem, jogo
Baralho: carta, jogar, truco, naipe, rei
Dado: número, jogar, seis, cubo, sorte
Videogame: jogar, controle, console, fase, televisão
Xadrez: rei, rainha, tabuleiro, peão, xeque-mate
Balão: ar, festa, encher, estourar, voar
Balanço: parque, criança, empurrar, ir e vir, corda
Escorregador: descer, parquinho, criança, brincar, subir
Montanha-russa: parque, medo, descida, carrinho, gritar
Roda-gigante: parque, altura, girar, cabine, vista
Esconde-esconde: contar, achar, procurar, brincadeira, criança
Pega-pega: correr, brincadeira, fugir, criança, tocar
Amarelinha: pular, céu, pedra, número, chão
Vôlei: rede, bola, saque, quadra, mão
Basquete: cesta, bola, alto, quadra, NBA
Natação: piscina, água, touca, óculos, braçada
Surfe: onda, prancha, mar, Medina, praia
Skate: rodinha, manobra, prancha, pista, rampa
Judô: quimono, faixa, luta, japonês, tatame
Boxe: luva, luta, soco, ringue, round
Ginástica: exercício, corpo, salto, academia, Rebeca
Tênis: raquete, bola, quadra, pé, sapato
Maratona: correr, quilômetros, longa, corrida, cansaço
Árbitro: apito, cartão, juiz, futebol, falta
Goleiro: gol, defender, luva, futebol, trave
Copa do Mundo: futebol, seleção, quatro anos, taça, país
Olimpíadas: medalha, esporte, atleta, quatro anos, tocha
Medalha: ouro, ganhar, campeão, pescoço, prata
Academia: malhar, músculo, peso, exercício, esteira
Professor: ensinar, aula, escola, aluno, lousa
Médico: hospital, doente, consulta, remédio, saúde
Dentista: dente, boca, cárie, consultório, medo
Bombeiro: fogo, incêndio, mangueira, vermelho, salvar
Policial: ladrão, prender, arma, viatura, farda
Carteiro: carta, entregar, correio, cachorro, casa
Padeiro: pão, forno, massa, madrugada, assar
Cozinheiro: comida, restaurante, chef, panela, chapéu
Garçom: restaurante, bandeja, mesa, pedido, servir
Pedreiro: construir, tijolo, cimento, obra, casa
Motorista: dirigir, carro, ônibus, volante, táxi
Astronauta: espaço, Lua, foguete, planeta, NASA
Palhaço: circo, nariz, engraçado, rir, vermelho
Mágico: coelho, cartola, truque, varinha, sumir
Cantor: música, voz, palco, microfone, show
Ator: novela, filme, papel, teatro, personagem
Pintor: quadro, tinta, pincel, parede, arte
Fotógrafo: foto, câmera, imagem, casamento, tirar
Veterinário: animal, cachorro, médico, bicho, vacina
Cabeleireiro: cortar, cabelo, salão, tesoura, penteado
Costureira: roupa, agulha, linha, máquina, tecido
Detetive: crime, pista, investigar, Sherlock, lupa
Advogado: lei, juiz, defender, processo, terno
Presidente: governo, país, eleição, votar, Brasília
Rei: rainha, coroa, castelo, trono, reino
Princesa: castelo, príncipe, coroa, Disney, vestido
Pirata: navio, tesouro, gancho, papagaio, mar
Bruxa: vassoura, feitiço, chapéu, caldeirão, má
Vampiro: sangue, Drácula, morcego, dente, alho
Fantasma: lençol, assustar, morto, assombrar, branco
Múmia: Egito, faixa, morto, pirâmide, enrolada
Sereia: cauda, mar, peixe, cantar, mulher
Dragão: fogo, voar, asa, castelo, cuspir
Unicórnio: chifre, cavalo, arco-íris, mágico, branco
Super-homem: voar, capa, herói, kryptonita, Clark Kent
Batman: morcego, Robin, herói, Coringa, capa
Homem-Aranha: teia, herói, Peter Parker, parede, máscara
Saci: perna, gorro, cachimbo, folclore, pular
Papai Noel: Natal, presente, barba, rena, vermelho
Coelho da Páscoa: ovo, chocolate, domingo, orelha, pular
Fada do dente: boca, travesseiro, moeda, criança, cair
Leão: juba, rei, selva, rugir, felino
Elefante: tromba, grande, orelha, cinza, animal
Girafa: pescoço, alta, comprido, mancha, África
Macaco: banana, galho, pular, árvore, animal
Zebra: listra, cavalo, preto, branco, África
Tigre: listra, felino, laranja, selva, animal
Urso: mel, hibernar, floresta, pelúcia, polar
Cobra: veneno, rastejar, picar, réptil, comprida
Jacaré: réptil, rio, boca, pântano, crocodilo
Tartaruga: casco, lenta, devagar, animal, mar
Coelho: orelha, cenoura, pular, Páscoa, animal
Cavalo: montar, galopar, sela, animal, fazenda
Vaca: leite, mugir, boi, fazenda, animal
Porco: lama, rosa, bacon, chiqueiro, animal
Galinha: ovo, pintinho, galo, pena, fazenda
Pato: quack, lagoa, nadar, ave, pena
Pinguim: gelo, frio, ave, preto e branco, Antártida
Papagaio: falar, repetir, verde, ave, pirata
Coruja: noite, olho, ave, sábia, árvore
Tubarão: mar, dente, filme, nadadeira, perigoso
Baleia: mar, grande, esguicho, animal, azul
Golfinho: mar, saltar, inteligente, nadar, animal
Polvo: tentáculo, oito, mar, braço, tinta
Caranguejo: pinça, praia, lado, mangue, casca
Borboleta: asa, lagarta, voar, colorida, inseto
Abelha: mel, ferrão, colmeia, inseto, flor
Formiga: pequena, inseto, trabalhar, fila, açúcar
Aranha: teia, perna, oito, inseto, medo
Barata: inseto, chinelo, nojenta, esgoto, antena
Mosquito: picar, dengue, sangue, inseto, zumbido
Sapo: pular, lagoa, verde, príncipe, coaxar
Capivara: roedor, rio, animal, grande, Curitiba
Onça: pintada, Pantanal, felino, animal, selva
Dinossauro: extinto, grande, meteoro, réptil, fóssil
Sol: quente, céu, amarelo, dia, estrela
Lua: noite, céu, cheia, astronauta, redonda
Estrela: céu, noite, brilhar, cadente, ponta
Nuvem: céu, chuva, branca, algodão, voar
Chuva: água, molhar, cair, nuvem, guarda
Arco-íris: cor, chuva, sete, céu, pote de ouro
Neve: frio, branca, boneco, gelo, inverno
Vulcão: lava, erupção, montanha, quente, explodir
Terremoto: tremer, terra, abalo, destruir, chão
Raio: trovão, tempestade, elétrico, cair, céu
Deserto: areia, camelo, quente, seco, oásis
Floresta: árvore, animal, mata, Amazônia, verde
Cachoeira: água, cair, rio, queda, pedra
Ilha: água, mar, deserta, terra, náufrago
Montanha: alta, subir, escalar, pico, neve
Inverno: frio, estação, casaco, neve, verão
Verão: calor, estação, praia, sol, férias
Primavera: flor, estação, setembro, verão, inverno
Flor: pétala, jardim, perfume, rosa, planta
Cacto: espinho, deserto, planta, verde, água
Árvore: folha, galho, tronco, planta, madeira
Fogueira: fogo, lenha, São João, acampamento, queimar
Carro: dirigir, roda, motor, volante, veículo
Ônibus: passageiro, ponto, motorista, transporte, catraca
Trem: trilho, estação, vagão, locomotiva, transporte
Metrô: trilho, subterrâneo, estação, trem, túnel
Moto: duas rodas, capacete, acelerar, garupa, veículo
Barco: água, navegar, remo, mar, vela
Navio: mar, porto, capitão, grande, cruzeiro
Helicóptero: hélice, voar, piloto, resgate, avião
Foguete: espaço, astronauta, Lua, lançar, planeta
Táxi: corrida, motorista, carro, passageiro, amarelo
Semáforo: vermelho, verde, amarelo, trânsito, parar
Trânsito: carro, parado, engarrafamento, buzina, rua
Ponte: atravessar, rio, passar, cima, estrada
Mala: viagem, roupa, aeroporto, rodinha, arrumar
Passaporte: viajar, país, documento, carimbo, aeroporto
Hotel: hospedar, quarto, viagem, recepção, estrela
Acampamento: barraca, fogueira, natureza, dormir, mato
Mapa: lugar, tesouro, caminho, país, localizar
Férias: descansar, viajar, julho, escola, trabalho
Cinema: filme, pipoca, tela, ingresso, sala
Teatro: ator, palco, peça, plateia, cortina
Circo: palhaço, lona, mágico, trapézio, picadeiro
Museu: arte, quadro, exposição, antigo, visitar
Zoológico: animal, jaula, visitar, leão, bicho
Biblioteca: livro, silêncio, ler, estante, emprestar
Supermercado: compras, carrinho, caixa, comida, prateleira
Feira: fruta, barraca, pastel, rua, verdura
Farmácia: remédio, comprar, receita, doente, loja
Shopping: loja, comprar, praça de alimentação, passear, cinema
Restaurante: comer, garçom, comida, cardápio, mesa
Padaria: pão, café, padeiro, comprar, francês
Banco: dinheiro, sentar, conta, praça, caixa
Igreja: padre, missa, rezar, casamento, Deus
Castelo: rei, princesa, areia, torre, medieval
Fazenda: animal, campo, vaca, plantar, rural
Prisão: preso, cela, crime, grade, polícia
Cemitério: morto, túmulo, enterrar, caixão, flores
Violão: corda, tocar, música, instrumento, guitarra
Piano: tecla, tocar, música, preto e branco, cauda
Bateria: baquetas, tocar, celular, carregar, instrumento
Microfone: cantar, voz, som, falar, show
Samba: Rio, Carnaval, pandeiro, dançar, música
Forró: sanfona, dançar, nordeste, junina, par
Karaokê: cantar, música, letra, microfone, desafinar
Dança: música, corpo, passo, ritmo, balé
Novela: televisão, capítulo, ator, Globo, vilã
Desenho animado: criança, televisão, personagem, assistir, infantil
Selfie: foto, celular, própria, rosto, tirar
Meme: internet, engraçado, imagem, rir, viral
Senha: segredo, entrar, número, secreta, conta
Óculos: ver, olho, lente, rosto, grau
Chapéu: cabeça, sol, aba, usar, boné
Sapato: pé, calçar, meia, cadarço, salto
Meia: pé, sapato, par, calçar, chulé
Chinelo: pé, Havaianas, dedo, praia, borracha
Gravata: terno, pescoço, nó, homem, formal
Luva: mão, frio, dedo, boxe, par
Pijama: dormir, roupa, noite, cama, conforto
Biquíni: praia, piscina, mulher, banho, roupa
Anel: dedo, casamento, joia, redondo, ouro
Brinco: orelha, furo, joia, par, usar
Batom: boca, maquiagem, vermelho, lábio, passar
Perfume: cheiro, frasco, passar, corpo, bom
Barba: rosto, homem, fazer, pelo, bigode
Cabelo: cabeça, fio, cortar, pentear, careca
Careca: cabelo, cabeça, liso, brilhar, homem
Tatuagem: pele, agulha, desenho, tinta, permanente
Dente: boca, morder, branco, dentista, escovar
Nariz: rosto, cheirar, respirar, espirro, meleca
Orelha: ouvir, brinco, cabeça, som, lado
Coração: amor, bater, sangue, peito, órgão
Cérebro: pensar, cabeça, mente, inteligente, órgão
Joelho: perna, dobrar, ralar, meio, osso
Umbigo: barriga, buraco, bebê, cordão, corpo
Bebê: chorar, fralda, nascer, mamadeira, pequeno
Avó: mãe, neto, velha, família, vô
Irmão: mãe, família, pai, filho, brigar
Sogra: mãe, marido, esposa, genro, casamento
Vizinho: lado, morar, casa, barulho, muro
Melhor amigo: gostar, companheiro, confiar, cachorro, pessoa
Febre: quente, doente, termômetro, temperatura, corpo
Gripe: nariz, tosse, doente, espirro, vacina
Vacina: injeção, agulha, doença, braço, posto
Injeção: agulha, dor, remédio, picada, seringa
Espirro: nariz, saúde, atchim, gripe, alergia
Soluço: susto, água, parar, barulho, respirar
Ronco: dormir, barulho, noite, nariz, alto
Bocejo: sono, boca, abrir, cansado, contagioso
Cócegas: rir, sovaco, barriga, pé, mão
Pum: cheiro, fedor, barulho, barriga, soltar
Sonho: dormir, noite, imaginar, padaria, realizar
Pesadelo: dormir, medo, ruim, noite, acordar
Preguiça: animal, cansado, trabalho, lento, sofá
Saudade: falta, longe, sentir, pessoa, distância
Medo: susto, escuro, sentir, terror, coragem
Ciúme: namorado, sentir, traição, inveja, amor
Vergonha: vermelho, tímido, sentir, mico, rosto
Paciência: esperar, calma, perder, baralho, tranquilo
Fofoca: contar, vida, falar, segredo, vizinha
Mentira: verdade, Pinóquio, nariz, falar, falso
Segredo: contar, guardar, ninguém, saber, esconder
Piada: rir, engraçado, contar, humorista, graça
Beijo: boca, lábio, namorado, romântico, bochecha
Abraço: braço, apertar, carinho, corpo, pessoa
Namoro: casal, amor, beijo, junto, relacionamento
Mudança: casa, caminhão, caixa, nova, móveis
Emprego: trabalho, salário, chefe, empresa, demitir
Salário: dinheiro, trabalho, mês, receber, pagar
Segunda-feira: domingo, semana, dia, trabalho, preguiça
Loteria: ganhar, número, sorte, milhão, aposta
Eleição: votar, presidente, urna, político, candidato
Prova: escola, nota, estudar, questão, professor
Recreio: escola, intervalo, lanche, brincar, sinal
Formatura: escola, diploma, beca, festa, faculdade
Greve: trabalho, parar, protesto, salário, trabalhador
Assalto: ladrão, roubar, arma, banco, polícia
Tesouro: pirata, ouro, baú, mapa, enterrado
Robô: máquina, metal, tecnologia, inteligência, programado
Extraterrestre: planeta, verde, disco voador, espaço, ET
Bússola: norte, direção, agulha, ímã, perdido
Ímã: geladeira, grudar, metal, atrair, polo
Termômetro: febre, temperatura, medir, grau, mercúrio
Paraquedas: avião, saltar, abrir, ar, cair
Brasil: país, verde, amarelo, futebol, português
Rio de Janeiro: Cristo, praia, carioca, Copacabana, cidade
São Paulo: cidade, Paulista, grande, garoa, trânsito
Bahia: axé, Salvador, acarajé, nordeste, estado
Paris: França, Torre Eiffel, cidade, romântica, croissant
Japão: sushi, país, Tóquio, asiático, anime
Egito: pirâmide, faraó, múmia, Nilo, camelo
Pirâmide: Egito, faraó, triângulo, deserto, múmia
Torre Eiffel: Paris, França, alta, ferro, monumento
Cristo Redentor: Rio, braço, estátua, Corcovado, abertos
Estátua: parada, pedra, monumento, Liberdade, praça
` },
];
