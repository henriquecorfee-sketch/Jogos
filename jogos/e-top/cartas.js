// Baralho do É Top!?. Uma carta por linha: categoria | tema | fonte e ano | as 10 respostas em ordem, separadas por ponto e vírgula.
// Categorias: B Brasil, R Roça, M Mundo, E Esporte, C Cultura. Pacote novo entra no fim.
// Nunca mude o tema de cartas antigas: ele identifica a carta já usada. Respostas e fonte podem ser atualizadas quando sair dado novo.
window.CARTAS_ET = [
{ id: "base", data: "2026-12-27", cartas: `
B | Estados mais populosos do Brasil | IBGE, estimativa de 2026. O DF conta como estado. | São Paulo; Minas Gerais; Rio de Janeiro; Bahia; Paraná; Rio Grande do Sul; Pernambuco; Ceará; Pará; Santa Catarina
B | Estados menos populosos do Brasil | IBGE, estimativa de 2026. O DF conta como estado. | Roraima; Amapá; Acre; Tocantins; Rondônia; Sergipe; Mato Grosso do Sul; Distrito Federal; Alagoas; Piauí
B | Maiores estados do Brasil em área | IBGE, Censo 2022 | Amazonas; Pará; Mato Grosso; Minas Gerais; Bahia; Mato Grosso do Sul; Goiás; Maranhão; Rio Grande do Sul; Tocantins
B | Menores estados do Brasil em área | IBGE, Censo 2022. O DF conta como estado. | Distrito Federal; Sergipe; Alagoas; Rio de Janeiro; Espírito Santo; Rio Grande do Norte; Paraíba; Santa Catarina; Pernambuco; Amapá
B | Estados com mais habitantes por km² | IBGE, Censo 2022. O DF conta como estado. | Distrito Federal; Rio de Janeiro; São Paulo; Alagoas; Sergipe; Pernambuco; Espírito Santo; Santa Catarina; Paraíba; Rio Grande do Norte
B | Estados mais ricos do Brasil (maior PIB) | IBGE, PIB de 2023. O DF conta como estado. | São Paulo; Rio de Janeiro; Minas Gerais; Paraná; Rio Grande do Sul; Santa Catarina; Bahia; Distrito Federal; Goiás; Mato Grosso
B | Cidades mais ricas do Brasil (maior PIB) | IBGE, PIB de 2023 | São Paulo; Rio de Janeiro; Brasília; Maricá; Belo Horizonte; Manaus; Curitiba; Osasco; Porto Alegre; Guarulhos
B | Estados com maior população indígena | IBGE, Censo 2022 | Amazonas; Bahia; Mato Grosso do Sul; Pernambuco; Roraima; Pará; Mato Grosso; Maranhão; Ceará; São Paulo
B | Estados com maior população quilombola | IBGE, Censo 2022 | Bahia; Maranhão; Pará; Minas Gerais; Pernambuco; Alagoas; Piauí; Goiás; Sergipe; Ceará
B | Cidades mais populosas do Brasil | IBGE, estimativa de 2026 | São Paulo; Rio de Janeiro; Brasília; Fortaleza; Salvador; Belo Horizonte; Manaus; Curitiba; Recife; Goiânia
B | Cidades mais populosas que não são capitais | IBGE, estimativa de 2026 | Guarulhos; Campinas; São Gonçalo; Duque de Caxias; Nova Iguaçu; São Bernardo do Campo; Santo André; Uberlândia; Sorocaba; Osasco
B | Capitais menos populosas do Brasil | IBGE, estimativa de 2026 | Palmas; Vitória; Rio Branco; Macapá; Boa Vista; Porto Velho; Florianópolis; Aracaju; Cuiabá; Natal
B | Cidades mais populosas do Nordeste | IBGE, estimativa de 2026 | Fortaleza; Salvador; Recife; São Luís; Maceió; Teresina; João Pessoa; Natal; Jaboatão dos Guararapes; Feira de Santana
B | Cidades mais populosas do Sul | IBGE, estimativa de 2026 | Curitiba; Porto Alegre; Joinville; Florianópolis; Londrina; Caxias do Sul; Maringá; Blumenau; Ponta Grossa; Cascavel
B | Cidades mais populosas do Norte | IBGE, estimativa de 2026 | Manaus; Belém; Porto Velho; Ananindeua; Boa Vista; Macapá; Rio Branco; Santarém; Palmas; Parauapebas
B | Cidades mais populosas do estado de São Paulo | IBGE, estimativa de 2026 | São Paulo; Guarulhos; Campinas; São Bernardo do Campo; Santo André; Sorocaba; Osasco; Ribeirão Preto; São José dos Campos; São José do Rio Preto
B | Cidades mais populosas de Minas Gerais | IBGE, estimativa de 2026 | Belo Horizonte; Uberlândia; Contagem; Juiz de Fora; Montes Claros; Betim; Uberaba; Ribeirão das Neves; Governador Valadares; Divinópolis
B | Cidades mais populosas do estado do Rio | IBGE, estimativa de 2026 | Rio de Janeiro; São Gonçalo; Duque de Caxias; Nova Iguaçu; Campos dos Goytacazes; Belford Roxo; Niterói; São João de Meriti; Petrópolis; Volta Redonda
R | Estados que mais produzem café | IBGE, produção agrícola de 2025, em toneladas | Minas Gerais; Espírito Santo; São Paulo; Bahia; Rondônia; Paraná; Rio de Janeiro; Goiás; Mato Grosso; Acre
R | Estados que mais produzem soja | IBGE, produção agrícola de 2025, em toneladas | Mato Grosso; Paraná; Goiás; Rio Grande do Sul; Mato Grosso do Sul; Minas Gerais; Bahia; Tocantins; São Paulo; Maranhão
R | Estados que mais produzem laranja | IBGE, produção agrícola de 2025, em toneladas | São Paulo; Minas Gerais; Paraná; Bahia; Sergipe; Rio Grande do Sul; Pará; Goiás; Alagoas; Rio de Janeiro
R | Estados que mais produzem banana | IBGE, produção agrícola de 2025, em toneladas | São Paulo; Bahia; Minas Gerais; Santa Catarina; Pernambuco; Ceará; Espírito Santo; Pará; Rio Grande do Norte; Amazonas
R | Estados que mais produzem uva | IBGE, produção agrícola de 2025, em toneladas | Rio Grande do Sul; Pernambuco; São Paulo; Bahia; Santa Catarina; Paraná; Minas Gerais; Goiás; Espírito Santo; Paraíba
R | Estados que mais produzem mandioca | IBGE, produção agrícola de 2025, em toneladas | Pará; Paraná; São Paulo; Mato Grosso do Sul; Ceará; Bahia; Amazonas; Rio Grande do Sul; Minas Gerais; Alagoas
R | Estados que mais produzem cana-de-açúcar | IBGE, produção agrícola de 2025, em toneladas | São Paulo; Goiás; Minas Gerais; Mato Grosso do Sul; Paraná; Mato Grosso; Alagoas; Pernambuco; Paraíba; Bahia
R | Estados que mais produzem manga | IBGE, produção agrícola de 2025, em toneladas | Bahia; Pernambuco; São Paulo; Minas Gerais; Ceará; Rio Grande do Norte; Sergipe; Alagoas; Espírito Santo; Paraíba
R | Estados que mais produzem maracujá | IBGE, produção agrícola de 2025, em toneladas | Bahia; Ceará; Santa Catarina; Minas Gerais; Rio Grande do Norte; São Paulo; Pará; Pernambuco; Amazonas; Paraná
R | Estados que mais produzem abacaxi | IBGE, produção agrícola de 2025, em frutos | Paraíba; Pará; Rio de Janeiro; Minas Gerais; Tocantins; Amazonas; Rio Grande do Norte; Alagoas; Pernambuco; Goiás
R | Estados que mais produzem tomate | IBGE, produção agrícola de 2025, em toneladas | Goiás; São Paulo; Minas Gerais; Paraná; Bahia; Ceará; Espírito Santo; Santa Catarina; Pernambuco; Rio de Janeiro
R | Estados que mais produzem coco | IBGE, produção agrícola de 2025, em frutos | Ceará; Bahia; Pernambuco; Pará; Sergipe; Espírito Santo; Paraíba; Alagoas; Rio Grande do Norte; Rio de Janeiro
R | Estados com mais bois e vacas | IBGE, pesquisa da pecuária de 2025 | Mato Grosso; Pará; Goiás; Minas Gerais; Mato Grosso do Sul; Rondônia; Bahia; Tocantins; Rio Grande do Sul; Maranhão
R | Estados com mais porcos | IBGE, pesquisa da pecuária de 2025 | Santa Catarina; Paraná; Rio Grande do Sul; Minas Gerais; Mato Grosso; Mato Grosso do Sul; Goiás; São Paulo; Ceará; Bahia
R | Estados com mais cabras e bodes | IBGE, pesquisa da pecuária de 2025 | Bahia; Pernambuco; Piauí; Ceará; Paraíba; Rio Grande do Norte; Maranhão; Minas Gerais; Alagoas; Pará
R | Estados com mais ovelhas | IBGE, pesquisa da pecuária de 2025 | Bahia; Pernambuco; Rio Grande do Sul; Ceará; Piauí; Paraíba; Rio Grande do Norte; Paraná; Mato Grosso; Alagoas
R | Estados com mais búfalos | IBGE, pesquisa da pecuária de 2025 | Pará; Amapá; Amazonas; São Paulo; Maranhão; Minas Gerais; Paraná; Rio Grande do Sul; Bahia; Goiás
R | Estados com mais cavalos | IBGE, pesquisa da pecuária de 2025 | Minas Gerais; Bahia; Pará; Rio Grande do Sul; Mato Grosso; São Paulo; Goiás; Mato Grosso do Sul; Maranhão; Paraná
R | Estados com mais galinhas e frangos | IBGE, pesquisa da pecuária de 2025 | Paraná; São Paulo; Rio Grande do Sul; Santa Catarina; Minas Gerais; Goiás; Pernambuco; Bahia; Mato Grosso; Ceará
R | Estados que mais produzem leite | IBGE, pesquisa da pecuária de 2025 | Minas Gerais; Paraná; Rio Grande do Sul; Santa Catarina; Goiás; Pernambuco; São Paulo; Ceará; Bahia; Sergipe
R | Estados que mais produzem ovos de galinha | IBGE, pesquisa da pecuária de 2025 | São Paulo; Minas Gerais; Paraná; Rio Grande do Sul; Espírito Santo; Pernambuco; Santa Catarina; Mato Grosso; Goiás; Ceará
R | Estados que mais produzem mel de abelha | IBGE, pesquisa da pecuária de 2025 | Rio Grande do Sul; Paraná; Piauí; Minas Gerais; São Paulo; Ceará; Santa Catarina; Bahia; Maranhão; Pernambuco
B | Estados com mais municípios | IBGE, 2026 | Minas Gerais; São Paulo; Rio Grande do Sul; Bahia; Paraná; Santa Catarina; Goiás; Piauí; Paraíba; Maranhão
B | Sobrenomes mais comuns do Brasil | IBGE, Censo 2022. Souza e Sousa contam separado. | Silva; Santos; Oliveira; Souza; Pereira; Ferreira; Lima; Alves; Rodrigues; Costa
B | Nomes de homem mais comuns do Brasil | IBGE, Censo 2022. Luiz e Luís contam separado. | José; João; Antônio; Francisco; Pedro; Carlos; Lucas; Luiz; Paulo; Gabriel
B | Nomes de mulher mais comuns do Brasil | IBGE, Censo 2022. Conta só o primeiro nome. | Maria; Ana; Francisca; Júlia; Antônia; Juliana; Adriana; Fernanda; Márcia; Patrícia
B | Nomes de homem mais comuns entre nascidos nos anos 1950 | IBGE, Censo 2010. Conta só o primeiro nome. | José; Antônio; João; Francisco; Paulo; Luiz; Carlos; Pedro; Raimundo; Manoel
B | Nomes de mulher mais comuns entre nascidos nos anos 1950 | IBGE, Censo 2010. Conta só o primeiro nome. | Maria; Ana; Francisca; Vera; Sônia; Antônia; Terezinha; Marlene; Aparecida; Lúcia
B | Nomes de homem mais comuns entre nascidos nos anos 1980 | IBGE, Censo 2010. Conta só o primeiro nome. | José; Antônio; Francisco; João; Carlos; Rafael; Paulo; Rodrigo; Marcos; Fábio
B | Nomes de mulher mais comuns entre nascidos nos anos 1980 | IBGE, Censo 2010. Conta só o primeiro nome. | Maria; Ana; Juliana; Patrícia; Adriana; Aline; Fernanda; Vanessa; Luciana; Cristiane
B | Nomes de homem mais comuns entre nascidos de 2000 a 2009 | IBGE, Censo 2010. Conta só o primeiro nome. | João; Gabriel; Lucas; Pedro; Mateus; José; Gustavo; Guilherme; Carlos; Vítor
B | Nomes de mulher mais comuns entre nascidos de 2000 a 2009 | IBGE, Censo 2010. Conta só o primeiro nome. | Maria; Ana; Vitória; Júlia; Letícia; Amanda; Beatriz; Larissa; Gabriela; Mariana
M | Países mais populosos do mundo | Banco Mundial, 2025. | Índia; China; Estados Unidos; Indonésia; Paquistão; Nigéria; Brasil; Bangladesh; Rússia; Etiópia
M | Países menos populosos do mundo | Banco Mundial, 2025. Vaticano: dado da Santa Sé. | Vaticano; Tuvalu; Nauru; Palau; San Marino; Ilhas Marshall; Mônaco; Liechtenstein; São Cristóvão e Névis; Dominica
M | Países mais populosos da África | Banco Mundial, 2025. | Nigéria; Etiópia; Egito; República Democrática do Congo; Tanzânia; África do Sul; Quênia; Sudão; Uganda; Argélia
M | Países mais populosos da Europa | Banco Mundial, 2025. A Rússia conta como europeia. | Rússia; Alemanha; Reino Unido; França; Itália; Espanha; Ucrânia; Polônia; Romênia; Holanda (Países Baixos)
M | Países mais populosos da Ásia | Banco Mundial, 2025. A Rússia não conta. | Índia; China; Indonésia; Paquistão; Bangladesh; Japão; Filipinas; Vietnã; Irã; Turquia
M | Países mais populosos da América Latina | Banco Mundial, 2025. | Brasil; México; Colômbia; Argentina; Peru; Venezuela; Chile; Guatemala; Equador; Bolívia
M | Maiores países do mundo em área | Banco Mundial, 2024. | Rússia; Canadá; Estados Unidos; China; Brasil; Austrália; Índia; Argentina; Cazaquistão; Argélia
M | Menores países do mundo em área | Banco Mundial, 2024. Vaticano: dado da Santa Sé. | Vaticano; Nauru; Tuvalu; San Marino; Mônaco; Liechtenstein; Ilhas Marshall; São Cristóvão e Névis; Maldivas; Malta
M | Maiores países da África em área | Banco Mundial, 2024. | Argélia; República Democrática do Congo; Sudão; Líbia; Chade; Níger; Angola; Mali; África do Sul; Etiópia
M | Maiores países da Europa em área | Banco Mundial, 2024. A Rússia conta como europeia. | Rússia; Noruega; França; Ucrânia; Suécia; Espanha; Alemanha; Finlândia; Polônia; Itália
M | Maiores países da Ásia em área | Banco Mundial, 2024. A Rússia não conta. | China; Índia; Cazaquistão; Arábia Saudita; Indonésia; Irã; Mongólia; Paquistão; Turquia; Mianmar
M | Maiores países da América Latina em área | Banco Mundial, 2024. | Brasil; Argentina; México; Peru; Colômbia; Bolívia; Venezuela; Chile; Paraguai; Equador
M | Maiores economias do mundo (PIB) | Banco Mundial, 2025. | Estados Unidos; China; Alemanha; Japão; Reino Unido; Índia; França; Rússia; Itália; Canadá
M | Maiores economias da Europa (PIB) | Banco Mundial, 2025. A Rússia conta como europeia. | Alemanha; Reino Unido; França; Rússia; Itália; Espanha; Holanda (Países Baixos); Suíça; Polônia; Bélgica
M | Países mais ricos por habitante (PIB per capita) | Banco Mundial, 2025. | Mônaco; Liechtenstein; Luxemburgo; Irlanda; Suíça; Singapura; Islândia; Noruega; Estados Unidos; Dinamarca
M | Países com maior área de floresta | Banco Mundial, 2025. | Rússia; Brasil; Canadá; Estados Unidos; China; República Democrática do Congo; Austrália; Indonésia; Índia; Peru
M | Países que mais gastam com defesa | Banco Mundial, 2025. | Estados Unidos; China; Rússia; Alemanha; Índia; Reino Unido; Ucrânia; Arábia Saudita; França; Japão
M | Países com menos habitantes por km² | Banco Mundial, 2024. | Mongólia; Austrália; Namíbia; Islândia; Guiana; Suriname; Líbia; Botsuana; Canadá; Mauritânia
M | Países que mais produzem pescado | Banco Mundial, 2024. Pesca e criação. | China; Indonésia; Índia; Vietnã; Peru; Rússia; Bangladesh; Estados Unidos; Noruega; Chile
M | Países que mais produzem cereais | Banco Mundial, 2024. Arroz, milho, trigo e outros grãos. | China; Estados Unidos; Índia; Brasil; Rússia; Argentina; Indonésia; Bangladesh; Canadá; Paquistão
R | Produtos agrícolas que o Brasil mais colhe, em peso | IBGE, produção agrícola de 2025 | Cana-de-açúcar; Soja; Milho; Mandioca; Laranja; Arroz; Algodão; Trigo; Banana; Sorgo
R | Produtos agrícolas que mais rendem dinheiro no Brasil | IBGE, valor da produção de 2025 | Soja; Milho; Cana-de-açúcar; Café; Algodão; Laranja; Arroz; Mandioca; Banana; Fumo
B | Aeroportos mais movimentados do Brasil | Ranking de passageiros de 2025, Wikipédia | Guarulhos (SP); Congonhas (São Paulo); Galeão (Rio); Brasília; Confins (Belo Horizonte); Viracopos (Campinas); Recife; Salvador; Porto Alegre; Santos Dumont (Rio)
B | Vizinhos do Brasil | São exatamente 10: 9 países e 1 território francês | Argentina; Bolívia; Colômbia; Guiana; Guiana Francesa; Paraguai; Peru; Suriname; Uruguai; Venezuela
M | Países que mais recebem turistas | ONU Turismo, 2024 | França; Espanha; Estados Unidos; Turquia; Itália; México; Reino Unido; Alemanha; Japão; Grécia
M | Maiores aglomerações urbanas do mundo | ONU, 2025. Conta a cidade com os arredores. | Jacarta; Daca; Tóquio; Délhi; Xangai; Guangzhou (Cantão); Cairo; Manila; Calcutá; Seul
M | Línguas mais faladas do mundo | Ethnologue 2026. Conta quem fala como segunda língua. | Inglês; Mandarim; Hindi; Espanhol; Árabe; Francês; Bengali; Português; Indonésio; Urdu
M | Prédios mais altos do mundo | Wikipédia, dezembro de 2026 | Burj Khalifa (Dubai); Merdeka 118 (Kuala Lumpur); Torre de Xangai; Torre do Relógio de Meca; Ping An (Shenzhen); Lotte World Tower (Seul); One World Trade Center (Nova York); CTF de Guangzhou; CTF de Tianjin; CITIC Tower (Pequim)
M | Aeroportos mais movimentados do mundo | Passageiros de 2025, Wikipédia | Atlanta; Dubai; Tóquio Haneda; Dallas; Xangai Pudong; Chicago O'Hare; Londres Heathrow; Istambul; Guangzhou (Cantão); Denver
M | Rios mais compridos do mundo | Wikipédia. Contam os sistemas de rios somados. | Nilo; Amazonas; Yangtzé; Mississippi-Missouri; Ienissei; Amarelo; Ob-Irtysh; Paraná (com o da Prata); Congo; Amur
M | Montanhas mais altas do mundo | Altitude acima do nível do mar, Wikipédia | Everest; K2; Kangchenjunga; Lhotse; Makalu; Cho Oyu; Dhaulagiri; Manaslu; Nanga Parbat; Annapurna
M | Maiores ilhas do mundo | Wikipédia. A Austrália conta como continente. | Groenlândia; Nova Guiné; Bornéu; Madagascar; Baffin; Sumatra; Honshu; Vitória; Grã-Bretanha; Ellesmere
M | Maiores desertos do mundo | Wikipédia. Polos contam como deserto. | Antártida; Ártico; Saara; Arábia; Deserto Australiano; Gobi; Kalahari; Patagônia; Síria; Grande Bacia (Estados Unidos)
M | Maiores lagos do mundo | Wikipédia, por área. O Mar Cáspio conta como lago. | Mar Cáspio; Superior; Vitória; Huron; Michigan; Tanganica; Baikal; Grande Lago do Urso; Malawi (Niassa); Grande Lago do Escravo
M | Elementos químicos mais comuns na crosta da Terra | Wikipédia, por massa | Oxigênio; Silício; Alumínio; Ferro; Cálcio; Sódio; Magnésio; Potássio; Titânio; Hidrogênio
M | Primeiros 10 elementos da tabela periódica | Na ordem do número atômico | Hidrogênio; Hélio; Lítio; Berílio; Boro; Carbono; Nitrogênio; Oxigênio; Flúor; Neônio
M | Países com mais prêmios Nobel | Ganhadores por país, Wikipédia, dezembro de 2026 | Estados Unidos; Reino Unido; Alemanha; França; Japão; Suécia; Rússia; Canadá; Suíça; Áustria
E | Seleções com mais participações na Copa do Mundo | Copa masculina, até 2026 | Brasil; Alemanha; Argentina; Itália; México; Espanha; Inglaterra; França; Bélgica; Uruguai
E | Clubes que mais terminaram o Brasileirão entre os 4 primeiros | Todas as edições até 2026, Wikipédia | Palmeiras; Grêmio; Internacional; Atlético Mineiro; Santos; São Paulo; Corinthians; Cruzeiro; Flamengo; Fluminense
E | Clubes que mais chegaram à final da Champions League | Masculina, com a antiga Copa dos Campeões, até 2026 | Real Madrid; Milan; Bayern de Munique; Liverpool; Juventus; Barcelona; Benfica; Inter de Milão; Ajax; Manchester United
E | Maiores artilheiros da Champions League | Wikipédia, dezembro de 2026 | Cristiano Ronaldo; Messi; Lewandowski; Benzema; Mbappé; Raúl; Haaland; Harry Kane; Thomas Müller; Van Nistelrooy
E | Países com mais ouros nas Olimpíadas de Paris 2024 | COI, quadro final de 2024 | Estados Unidos; China; Japão; Austrália; França; Holanda (Países Baixos); Grã-Bretanha; Coreia do Sul; Itália; Alemanha
E | Maiores estádios de futebol do Brasil | Por capacidade, Wikipédia, dezembro de 2026 | Maracanã (Rio); Mané Garrincha (Brasília); Morumbi (São Paulo); Castelão (Fortaleza); Mineirão (Belo Horizonte); Arruda (Recife); Arena do Grêmio (Porto Alegre); Mangueirão (Belém); Parque do Sabiá (Uberlândia); Beira-Rio (Porto Alegre)
C | Filmes de maior bilheteria da história | No mundo, sem corrigir a inflação, dezembro de 2026 | Vingadores: Ultimato; Avatar; Homem-Aranha: Um Novo Dia; Avatar: O Caminho da Água; Titanic; Ne Zha 2; Star Wars: O Despertar da Força; Vingadores: Guerra Infinita; Homem-Aranha: Sem Volta para Casa; Zootopia 2
C | Animações de maior bilheteria da história | No mundo, sem corrigir a inflação, dezembro de 2026 | Ne Zha 2; Zootopia 2; Divertida Mente 2; O Rei Leão (2019); Frozen 2; Super Mario Bros. O Filme; Frozen; Os Incríveis 2; Minions; Toy Story 5
C | Séries de filmes de maior bilheteria | No mundo, dezembro de 2026. Uma série pode estar dentro de outra. | Universo Marvel; Homem-Aranha; Star Wars; Harry Potter e Animais Fantásticos; Vingadores; James Bond (007); X-Men; Velozes e Furiosos; Universo Estendido DC; Batman
C | Videogames mais vendidos da história | Wikipédia, dezembro de 2026 | Tetris; Minecraft; GTA V; Red Dead Redemption 2; Wii Sports; Mario Kart 8; PUBG; Terraria; Skyrim; The Witcher 3
C | Perfis mais seguidos do Instagram | Dezembro de 2026. O perfil do próprio Instagram conta. | Instagram; Cristiano Ronaldo; Messi; Selena Gomez; The Rock (Dwayne Johnson); Kylie Jenner; Ariana Grande; Kim Kardashian; Beyoncé; Khloé Kardashian
C | Artistas mais seguidos do Spotify | Dezembro de 2026 | Arijit Singh; Taylor Swift; Billie Eilish; The Weeknd; Ed Sheeran; Bad Bunny; Drake; Ariana Grande; Eminem; Justin Bieber
C | Músicas mais tocadas da história do Spotify | Dezembro de 2026 | Blinding Lights (The Weeknd); Shape of You (Ed Sheeran); Sweater Weather (The Neighbourhood); Starboy (The Weeknd); As It Was (Harry Styles); One Dance (Drake); Sunflower (Post Malone e Swae Lee); Someone You Loved (Lewis Capaldi); Die With a Smile (Lady Gaga e Bruno Mars); Perfect (Ed Sheeran)
C | Artistas que mais venderam discos na história | Vendas declaradas, Wikipédia, dezembro de 2026 | Beatles; Michael Jackson; Elvis Presley; Madonna; Elton John; Queen; Led Zeppelin; Rihanna; Pink Floyd; Cliff Richard
C | Livros mais vendidos da história | Estimativas, Wikipédia, dezembro de 2026. Sem livros religiosos e políticos. | Um Conto de Duas Cidades; O Pequeno Príncipe; O Alquimista; Harry Potter e a Pedra Filosofal; E Não Sobrou Nenhum (Agatha Christie); O Sonho da Câmara Vermelha; O Hobbit; Alice no País das Maravilhas; Ela (H. Rider Haggard); O Código Da Vinci
C | Primeiros 10 Pokémon da Pokédex | Na ordem do número | Bulbasaur; Ivysaur; Venusaur; Charmander; Charmeleon; Charizard; Squirtle; Wartortle; Blastoise; Caterpie
C | As 10 pragas do Egito | Bíblia, livro do Êxodo | Água vira sangue; Rãs; Piolhos; Moscas; Peste nos animais; Feridas na pele; Granizo; Gafanhotos; Escuridão; Morte dos primogênitos
` },
];
