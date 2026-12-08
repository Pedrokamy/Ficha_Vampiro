/* Ficha de Vampiro: código do site (antes inline no index.html; separado para a CSP bloquear script inline). */
document.querySelectorAll('img[data-fallback]').forEach(im=>{const troca=()=>{const s=document.createElement('span');s.className='dpt';s.textContent=im.dataset.fallback;im.replaceWith(s)};if(im.complete&&!im.naturalWidth)troca();else im.addEventListener('error',troca)});
{
const ATTR={fis:{n:'Físicos',t:[['for','Força','Músculos: bater, carregar, arrombar.'],['des','Destreza','Agilidade e mira: correr, atirar, se esconder.'],['vig','Vigor','Resistência: aguentar pancada e cansaço.']]},
soc:{n:'Sociais',t:[['car','Carisma','Charme natural: as pessoas gostam de você.'],['man','Manipulação','Convencer, mentir, levar alguém a fazer o que você quer.'],['apa','Aparência','Beleza e presença: a primeira impressão.']]},
men:{n:'Mentais',t:[['per','Percepção','Notar detalhes e perceber perigo. Também é o teste de caça.'],['int','Inteligência','Memória, lógica e conhecimento.'],['rac','Raciocínio','Pensar rápido e reagir a surpresas.']]}};
const HAB={tal:{n:'Talentos',d:'coisas que se aprende vivendo',t:[['pro','Prontidão','Perceber o que acontece ao redor.'],['esp','Esportes','Correr, pular, escalar, nadar, arremessar.'],['bri','Briga','Luta sem armas, inclusive a mordida.'],['esq','Esquiva','Sair do caminho de golpes e tiros.'],['emp','Empatia','Entender sentimentos e notar mentiras.'],['exp','Expressão','Escrever, falar em público, emocionar.'],['inti','Intimidação','Meter medo, impor respeito.'],['lid','Liderança','Fazer um grupo te seguir.'],['man','Manha','Vida de rua: gírias, quem é quem, onde achar coisas.'],['lab','Lábia','Mentir, enrolar, esconder intenções.']]},
per:{n:'Perícias',d:'coisas que se aprende treinando',t:[['ani','Empatia com Animais','Acalmar e entender bichos.'],['ofi','Ofícios','Consertar, construir, cozinhar, tatuar.'],['con','Condução','Dirigir carro e moto em situação difícil.'],['eti','Etiqueta','Saber se portar em ambiente formal, inclusive entre vampiros.'],['fog','Armas de Fogo','Usar e cuidar de armas de fogo.'],['bra','Armas Brancas','Faca, taco, facão.'],['perf','Performance','Tocar, cantar, atuar, dançar.'],['seg','Segurança','Fechaduras, alarmes, arrombamento.'],['fur','Furtividade','Andar sem ser visto, seguir alguém.'],['sob','Sobrevivência','Se virar no mato, rastrear, achar abrigo.']]},
con:{n:'Conhecimentos',d:'coisas que se aprende estudando',t:[['aca','Acadêmicos','História, artes, humanidades.'],['comp','Computador','Celular, internet, sistemas, invasão.'],['fin','Finanças','Dinheiro, bancos, negócios.'],['inv','Investigação','Procurar pistas, pesquisar, ligar os pontos.'],['lei','Direito','Leis, polícia, burocracia.'],['lin','Linguística','Falar outras línguas além do português.'],['med','Medicina','Primeiros socorros, anatomia, remédios, sangue.'],['ocu','Ocultismo','Sobrenatural, lendas, magia.'],['pol','Política','Quem manda e como, entre mortais e vampiros.'],['cie','Ciência','Biologia, química, física.']]}};
const DISC={
ani:['Animalismo','Domínio sobre animais e sobre a Besta.',['Sussurros Selvagens: olhar nos olhos de um animal e conversar com ele.','O Chamado: convocar animais de um tipo próximo.','Acalmar a Besta: tirar a raiva ou a coragem de alguém.']],
aus:['Auspícios','Sentidos sobrenaturais.',['Sentidos Aguçados: ver, ouvir e farejar muito além do humano.','Percepção da Aura: ver as emoções de alguém em cores.','Toque do Espírito: tocar um objeto e sentir quem o usou.']],
rap:['Rapidez','Velocidade além do humano.',['Cada nível soma dados em testes de Destreza. Gastando sangue, ganha ações extras no turno.','Mais velocidade (mesma regra).','Mais velocidade (mesma regra).']],
dem:['Demência','Espalhar a própria loucura.',['Paixão: aumentar ou apagar a emoção de alguém.','Assombração: fazer alguém ver e ouvir coisas.','Olhos do Caos: enxergar padrões escondidos e o íntimo das pessoas.']],
dom:['Dominação','Controlar mentes pelo olhar.',['Comando: uma ordem de uma palavra que a pessoa obedece.','Hipnose: implantar uma ordem mais longa.','Mente Esquecida: apagar ou reescrever lembranças.']],
for:['Fortitude','Resistência sobrenatural.',['Cada nível soma dados para absorver dano, inclusive fogo e sol.','Mais resistência (mesma regra).','Mais resistência (mesma regra).']],
met:['Metamorfose','Mudar o corpo, como a Besta.',['Olhos da Besta: enxergar no escuro total.','Garras Selvagens: garras que causam dano agravado.','Fusão com a Terra: afundar no chão para dormir protegido.']],
ofu:['Ofuscação','Passar despercebido.',['Manto das Sombras: sumir de vista parado num canto escuro.','Presença Invisível: andar sem ser notado.','Máscara das Mil Faces: parecer outra pessoa.']],
pot:['Potência','Força sobrenatural.',['Cada nível dá sucessos automáticos em testes de Força, inclusive no dano.','Mais força (mesma regra).','Mais força (mesma regra).']],
pre:['Presença','Encanto e terror sobrenaturais.',['Fascínio: todos na sala ficam encantados com você.','Olhar Aterrorizante: um olhar que faz a pessoa fugir.','Transe: alguém passa a te adorar por um tempo.']],
tau:['Taumaturgia','Magia do sangue dos Tremere.',['Trilha do Sangue, Gosto pelo Sangue: provar sangue e saber de quem é. Também começa com um ritual.','Fúria Sanguínea: forçar alguém a gastar sangue.','Potência do Sangue: fortalecer o próprio sangue por um tempo.']]};
const DISCX={
ani:'Você entende os bichos e eles te obedecem: ratos espiões, cães de guarda, pombos mensageiros. Nos níveis altos, acalma até a fera dentro das pessoas.',
aus:'Seus sentidos vão além do humano: ouvir uma conversa do outro lado da rua, ver as emoções de alguém como cores, sentir quem tocou num objeto.',
rap:'Você se move rápido demais para o olho humano acompanhar. Ótimo para lutar, fugir e chegar antes.',
dem:'A loucura vira arma: você mexe com as emoções e os sentidos dos outros até eles duvidarem da própria cabeça.',
dom:'Olho no olho, sua palavra vira ordem. Faz alguém obedecer, esquecer ou lembrar do jeito que você quiser.',
for:'Seu corpo aguenta o que mataria qualquer um, inclusive fogo e sol por um instante. É o poder de quem quer sobreviver.',
met:'Seu corpo se transforma como o de um animal: enxergar no escuro, garras, dormir dentro da terra e, mais tarde, virar lobo ou névoa.',
ofu:'As pessoas simplesmente não te notam. Você some num canto, anda por uma sala cheia sem ser visto e depois pode até mudar de rosto.',
pot:'Força impossível: socos que quebram parede, levantar um carro, derrubar uma porta de aço.',
pre:'Você vira o centro das atenções: encanta uma multidão, apavora com um olhar ou faz alguém te adorar.',
tau:'Magia feita com sangue. Você aprende a ler e controlar o sangue e a fazer rituais. É o poder mais versátil e o mais complicado.'};
const CLAS=[
['bru','Brujah','Rebeldes e idealistas','rap pot pre','A raiva sobe fácil: +2 de dificuldade para resistir ao frenesi.','Quem quer lutar por uma causa.',''],
['gan','Gangrel','Andarilhos, perto da Besta','ani for met','Cada frenesi deixa um traço animal no corpo (orelhas, pelos, olhos).','Quem gosta de rua, de sobreviver e de animais.',''],
['mal','Malkaviano','Loucos e videntes','aus dem ofu','Tem uma perturbação mental que nunca vai embora.','Quem já tem experiência de jogo.','Difícil para iniciantes: exige interpretar um transtorno com cuidado e respeito.'],
['nos','Nosferatu','Deformados, mestres dos segredos','ani ofu pot','Aparência 0: o Abraço deixou você monstruoso. Primeiras impressões falham.','Quem gosta de espionar e saber tudo.',''],
['tor','Toreador','Artistas e amantes do belo','aus rap pre','Diante de algo muito bonito pode ficar fascinado a cena inteira.','Quem quer charme, arte e vida social.',''],
['tre','Tremere','Feiticeiros do sangue','aus dom tau','Meio caminho de um laço de sangue com os anciões do clã.','Quem gosta de magia e estudo.','A Taumaturgia tem regras extras: combine com o mestre.'],
['ven','Ventrue','Aristocratas e líderes','dom for pre','Só consegue beber de um tipo de mortal (escolha qual).','Quem quer liderar, ter dinheiro e influência.',''],
['cai','Caitiff','Sem clã','*','Não tem clã: muitos vampiros te desprezam. Os dons são escolhidos livremente.','Quem quer escolher os próprios poderes, sem as amarras de um clã.','']];
const CAIT='ani aus rap dom for met ofu pot pre'.split(' ');
const ANT=[['ali','Aliados','Mortais que te ajudam: família, amigos, alguém num cargo útil.'],['cot','Contatos','Gente que te passa informação.'],['fam','Fama','Você é conhecido entre mortais. Facilita a caça, atrapalha a discrição.'],['ger','Geração','Seu sangue é mais forte: mais reserva de sangue. Você começa na 13ª geração e cada ponto desce uma.'],['inf','Influência','Poder sobre instituições: polícia, prefeitura, imprensa.'],['lac','Lacaios','Servos leais que fazem coisas por você.'],['men','Mentor','Um vampiro mais velho que te orienta e protege.'],['reb','Rebanho','Mortais que te dão sangue de bom grado. Facilita se alimentar sem precisar caçar.'],['rec','Recursos','Dinheiro e bens.'],['sta','Status','Prestígio entre os vampiros da cidade.']];
const VIR=[['cons','Consciência','Saber o certo e o errado. É o que você rola quando faz algo grave, para não perder Humanidade.'],['auto','Autocontrole','Segurar a Besta. É o que você rola para não entrar em frenesi.'],['cor','Coragem','Encarar o fogo e o sol. É o que você rola para não fugir em pânico. Define sua Força de Vontade.']];
const ARQ=[
['Arquiteto','Quer construir algo que dure mais que ele.','Quando cria ou melhora algo que vai ajudar outras pessoas.'],
['Autocrata','Precisa estar no comando de tudo.','Quando assume o controle de um grupo ou de uma situação.'],
['Bon Vivant','A noite foi feita para aproveitar.','Quando se diverte de verdade ou faz os outros se divertirem.'],
['Valentão','Resolve no grito ou na força.','Quando consegue o que quer intimidando ou dominando alguém.'],
['Protetor','Cuida de quem precisa.','Quando protege ou ajuda alguém que não poderia se defender sozinho.'],
['Celebrante','Vive por uma paixão: arte, causa, fé, amor.','Quando se entrega à sua paixão ou leva alguém a compartilhá-la.'],
['Criança','Nunca cresceu e precisa que cuidem dele.','Quando alguém o ajuda ou cuida dele sem querer nada em troca.'],
['Competidor','Tudo é disputa, e ele quer ganhar.','Quando vence um desafio ou uma competição.'],
['Conformista','Segue o grupo e evita problemas.','Quando ajuda o grupo a alcançar o que quer.'],
['Manipulador','Consegue tudo usando os outros.','Quando engana ou convence alguém a fazer o que ele queria.'],
['Ranzinza','Acha defeito em tudo e em todos.','Quando aponta um problema e alguém leva a crítica a sério.'],
['Desviado','Despreza as regras e o que é "normal".','Quando quebra uma regra ou uma convenção e se dá bem.'],
['Diretor','Organiza o caos.','Quando conduz um grupo e o plano dá certo.'],
['Fanático','Tudo por uma causa.','Quando faz algo que avança a sua causa.'],
['Galante','Precisa ser o centro das atenções.','Quando impressiona ou encanta alguém.'],
['Juiz','Busca a verdade e a justiça.','Quando resolve uma disputa ou descobre a verdade.'],
['Solitário','Prefere andar sozinho.','Quando consegue algo importante sem ajuda de ninguém.'],
['Mártir','Se sacrifica pelos outros.','Quando abre mão de algo seu por uma pessoa ou causa.'],
['Masoquista','Testa os próprios limites na dor.','Quando sofre e aguenta algo que derrubaria qualquer um.'],
['Monstro','Aceita que é uma fera e não finge o contrário.','Quando age de forma cruel ou terrível. Cuidado: puxa a Humanidade para baixo.'],
['Pedagogo','Ensina quem quer aprender.','Quando alguém aprende algo importante com ele.'],
['Penitente','Tenta pagar por um erro, ou por ser o que é.','Quando faz algo que alivia a sua culpa.'],
['Perfeccionista','Só aceita o trabalho bem feito.','Quando termina algo sem nenhuma falha.'],
['Rebelde','Contra qualquer autoridade.','Quando desafia quem manda e não se rende.'],
['Malandro','Primeiro ele, depois o resto.','Quando sai na vantagem em cima dos outros.'],
['Sobrevivente','Nunca desiste, aconteça o que acontecer.','Quando escapa de uma situação que parecia sem saída.'],
['Aventureiro','Vive pela emoção e pelo perigo.','Quando encara um risco de verdade e se sai bem.'],
['Tradicionalista','O jeito antigo é o jeito certo.','Quando defende uma tradição ou impede uma mudança.'],
['Trapaceiro','Ri de tudo, até da própria desgraça.','Quando faz alguém rir ou esquecer a dor com uma piada ou peça.'],
['Visionário','Enxerga além do que todos veem.','Quando convence alguém a acreditar no seu sonho ou ideia.']];
const arq=n=>ARQ.find(a=>a[0]===n);
const CONC=[['Rua','Motoboy de aplicativo','Ambulante do centro','Grafiteiro','Morador de rua'],['Noite','DJ de festa underground','Bartender','Segurança de balada','Drag queen'],['Trabalho','Enfermeira de plantão','Mecânico','Motorista de ônibus','Professora de escola pública'],['Estudo','Estudante universitário','Pesquisadora','Hacker','Bibliotecário'],['Poder','Advogada ambiciosa','Herdeiro entediado','Assessor político','Corretor de imóveis'],['Perigo','Policial afastado','Ex-presidiário','Lutador de MMA','Jornalista investigativa']];
const HQ=[['vida','O que você fazia antes de morrer?'],['abr','Quem te Abraçou, e como foi?'],['apar','Como você é? Diga uma coisa que todo mundo nota.'],['amor','Quem é o mortal que você mais ama? O que essa pessoa sabe sobre você?'],['falta','Do que você mais sente falta da vida de mortal?'],['medo','Do que você tem medo agora?']];
const HQOLD={'Como você foi Abraçado, e por quem?':'abr','O que você fazia antes de morrer?':'vida','Como você se parece? Uma coisa que todo mundo nota em você.':'apar','Quem é o mortal que você mais ama, e o que ele sabe sobre você?':'amor','Do que você mais sente falta da vida?':'falta','Do que você tem medo?':'medo'};
function migraQ(f){if(!f||!f.q)return f;for(const[o,id]of Object.entries(HQOLD))if(f.q[o]!==undefined){if(!f.q[id])f.q[id]=f.q[o];delete f.q[o]}return f}
const hqLabel=k=>(HQ.find(x=>x[0]===k)||[0,k])[1];
const hqList=f=>HQ.filter(x=>f.q&&f.q[x[0]]).map(x=>[x[1],f.q[x[0]]]);
const FUN={
for:['','Perde a briga com o pote de azeitona.','Carrega as compras do mês sem drama.','Ajudante de mudança que não reclama do sofá.','Fisiculturista de campeonato.','Levanta a traseira de um Fusca.'],
des:['','Tropeça no próprio cadarço.','Pega o celular antes de cair no chão (às vezes).','Joga bem uma pelada de fim de semana.','Ginasta, malabarista de semáforo profissional.','Pega mosca com hashi.'],
vig:['','Gripa com vento encanado.','Aguenta um dia de trabalho e um busão lotado.','Corre a São Silvestre sem passar mal.','Maratonista que ainda vai pro forró depois.','Apanha, levanta e pergunta se acabou.'],
car:['','Faz silêncio constrangedor no elevador.','Gente boa, sem chamar atenção.','A alma da festa de firma.','Todo mundo quer ser seu amigo no primeiro papo.','Carisma de astro de novela das nove.'],
mani:['','Não convence nem o cachorro a sentar.','Consegue desconto na feira.','Vendedor de loja que sempre bate a meta.','Advogado de defesa que reverte o júri.','Vende gelo para pinguim, e o pinguim agradece.'],
apa:['Monstro: crianças choram, cachorros latem.','Ninguém lembra do seu rosto.','Comum, um rosto na multidão.','Bonito: recebe olhares no metrô.','Modelo de capa de revista.','Para o trânsito.'],
per:['','Não nota que mudaram o sofá de lugar.','Repara quando o garçom esquece o pedido.','Percebe quem está mentindo na mesa do bar.','Detetive de série policial.','Ouve o coração batendo do outro lado da parede.'],
int:['','Esquece a senha do wi-fi da própria casa.','Passou no Enem sem sofrer.','Formado e bom no que faz.','Professor universitário respeitado.','Gênio, o tipo que dá entrevista em documentário.'],
rac:['','Pensa na resposta perfeita três dias depois.','Responde rápido na maioria das vezes.','Bom de improviso no stand-up.','Jogador de xadrez relâmpago.','Responde antes de você terminar a pergunta.'],
pro:['Vive no mundo da lua.','Ouve quando chamam seu nome.','Segurança de shopping atento.','Repara no carro que te segue há três quarteirões.','Guarda-costas de presidente.','Nada te pega de surpresa. Nunca.'],
esp:['Sedentário de sofá.','Pelada de fim de semana.','Jogador de time amador.','Atleta de clube.','Atleta de seleção.','Medalha olímpica.'],
bri:['Nunca deu um soco na vida.','Já brigou na escola.','Treina boxe na academia.','Faixa preta.','Lutador profissional de MMA.','Lenda dos ringues.'],
esq:['Leva bolada no rosto em queimada.','Desvia do guarda-chuva na calçada.','Bom em queimada.','Escapa de briga de bar sem um arranhão.','Dublê de cinema.','Desvia de bala. Quase.'],
emp:['Não percebe quando o outro está chorando.','Bom ouvinte.','O amigo para quem todo mundo desabafa.','Psicólogo experiente.','Sabe o que você sente antes de você.','Lê a alma das pessoas.'],
exp:['Trava na frente da turma.','Escreve um bom post.','Faz discurso de casamento que emociona.','Escritor publicado.','Poeta premiado.','Shakespeare de boteco.'],
inti:['Ninguém tem medo de você.','Faz criança parar de bagunçar.','Segurança de balada respeitado.','Bandido pensa duas vezes.','Só seu olhar já encerra a discussão.','As pessoas atravessam a rua quando te veem.'],
lid:['Não lidera nem a fila do pão.','Representante de turma.','Gerente que a equipe respeita.','Comandante, capitão do time.','Político carismático.','Líder de multidões.'],
man:['Turista perdido no centro.','Sabe onde comprar coisa barata no centro.','Conhece todo mundo na quebrada.','Sabe onde achar qualquer coisa, a qualquer hora.','Respeitado em todas as quebradas.','A rua inteira te deve um favor.'],
lab:['Fica vermelho ao mentir.','Mentira de "já estou chegando".','Engana bem num jogo de truco.','Golpista de conversa mole.','Espião de cinema.','Mentiroso lendário: até você acredita.'],
ani:['Até o gato do vizinho te odeia.','Cachorros gostam de você.','Adestrador amador.','Veterinário experiente.','Encantador de cães da TV.','São Francisco de Assis.'],
ofi:['Monta móvel e sobra parafuso.','Faz pequenos consertos em casa.','Profissional do ramo.','Artesão reconhecido.','Mestre do ofício.','Obra-prima de museu.'],
con:['Nunca dirigiu.','Habilitado, dirige no dia a dia.','Motoboy que costura no trânsito.','Piloto de fuga.','Piloto de corrida.','Fórmula 1.'],
eti:['Come com a mão no restaurante chique.','Sabe qual garfo usar.','Frequenta jantar de gala sem passar vergonha.','Diplomata.','Circula em qualquer corte.','Até a rainha pede conselho.'],
fog:['Nunca pegou numa arma.','Já atirou em estande.','Policial treinado.','Atirador de elite da polícia.','Sniper militar.','Acerta uma moeda a 100 metros.'],
bra:['Corta o dedo descascando batata.','Sabe segurar uma faca com firmeza.','Treinou esgrima ou kali.','Lutador de rua perigoso.','Mestre de armas.','Samurai de filme.'],
perf:['Desafina no parabéns.','Canta bem no karaokê.','Toca em barzinho.','Músico profissional.','Estrela de turnê nacional.','Ícone que lota estádio.'],
seg:['Fica trancado fora de casa.','Abre cadeado com grampo, com sorte.','Chaveiro profissional.','Ladrão de cofre.','Especialista em sistemas de alarme.','Entra em banco suíço sem disparar nada.'],
fur:['Faz barulho até andando de meia.','Sai de fininho da reunião.','Segue alguém sem ser notado.','Ninja da madrugada.','Fantasma.','Ninguém nunca soube que você esteve lá.'],
sob:['Se perde no parque do bairro.','Acampou algumas vezes.','Escoteiro dedicado.','Guia de trilha na Amazônia.','Sobrevivente de reality show.','Vive no mato só com um canivete.'],
aca:['Nunca leu um livro inteiro.','Ensino médio completo.','Graduado em humanas.','Mestrado e doutorado.','Professor titular.','Referência mundial.'],
comp:['Imprime e-mail para ler.','Usa redes sociais e apps.','Técnico de informática.','Programador.','Hacker profissional.','Invade servidor do governo no intervalo do almoço.'],
fin:['Não sabe quanto tem na conta.','Controla o próprio orçamento.','Contador.','Investidor experiente.','Banqueiro.','Faz dinheiro brotar do nada.'],
inv:['Não acha o controle remoto.','Bom em pesquisar no Google.','Jornalista investigativo.','Detetive de polícia.','Perito da Polícia Federal.','Sherlock Holmes.'],
lei:['Acha que habeas corpus é doença.','Sabe seus direitos básicos.','Estudante de direito.','Advogado experiente.','Juiz.','Ministro do STF.'],
lin:['Só português.','Português e mais uma língua.','Fala três línguas.','Fala cinco línguas.','Fala nove línguas.','Poliglota de documentário.'],
med:['Desmaia ao ver sangue (irônico).','Faz primeiros socorros.','Técnico de enfermagem.','Médico.','Cirurgião renomado.','Pesquisador de ponta.'],
ocu:['Acha que vampiro é coisa de filme.','Leu sobre tarô e lendas.','Estudioso de esoterismo.','Ocultista de verdade.','Conhece segredos que poucos vivos conhecem.','Sabe o que a Bíblia não conta.'],
pol:['Não sabe quem é o prefeito.','Lê as notícias.','Militante de partido.','Assessor de gabinete.','Articulador de Brasília.','Derruba governo com um telefonema.'],
cie:['Acha que a Terra é plana.','Aprendeu o básico na escola.','Graduado em ciências.','Pesquisador.','Cientista reconhecido.','Prêmio Nobel.'],
ali:['Ninguém além de você.','Um amigo que atende às 3 da manhã.','Dois ou três amigos fiéis.','Um grupo que te defende.','Uma rede de gente que faria muito por você.','Um pequeno exército de mortais.'],
cot:['Ninguém te conta nada.','Um conhecido bem informado.','Dois ou três informantes.','Fontes em vários lugares.','Sabe das coisas antes do jornal.','Ouvidos em toda a cidade.'],
fam:['Anônimo.','Famoso no bairro.','Conhecido na cidade.','Celebridade local.','Famoso no Brasil.','Rosto que o mundo reconhece.'],
ger:['13ª geração.','12ª geração.','11ª geração.','10ª geração.','9ª geração.','8ª geração.'],
inf:['Nenhuma.','Conhece o síndico.','Influência no bairro.','Peso em um órgão da prefeitura.','Influência na cidade.','Manda em parte da cidade.'],
lac:['Ninguém.','Um servo.','Dois servos.','Três servos.','Quatro servos.','Cinco servos leais.'],
men:['Ninguém.','Um vampiro que às vezes te ouve.','Um mentor que te ajuda de verdade.','Um mentor influente.','Um ancião poderoso.','Alguém que o Príncipe respeita.'],
reb:['Nenhum doador.','Três doadores dispostos.','Sete doadores.','Quinze doadores.','Trinta doadores.','Sessenta doadores.'],
rec:['Vive de favor.','Classe média baixa, salário apertado.','Classe média com carro.','Rico, apartamento em bairro nobre.','Muito rico.','Milionário.'],
sta:['Ninguém sabe seu nome.','Conhecido entre os vampiros.','Respeitado.','Influente na corte.','Poderoso.','Lenda viva.'],
cons:['','Faz o que precisa, sem remorso.','Sente culpa às vezes.','Tem princípios firmes.','Coração de ouro.','Santo.'],
auto:['','Explode por qualquer coisa.','Pavio curto.','Equilibrado.','Monge zen.','Inabalável.'],
cor:['','Medroso.','Normal.','Corajoso.','Bombeiro que entra no prédio em chamas.','Não conhece o medo.']};
const QZ=[
['Um estranho armado te encurrala num beco escuro. O que você faz?',[['Resolvo no corpo: brigo, desvio ou corro.',{fis:2,tal:1,h_bri:1,h_esp:1,h_esq:1}],['Falo: blefo, enrolo ou intimido até ele desistir.',{soc:2,tal:1,h_lab:1,h_inti:1}],['Penso rápido: procuro uma saída, algo à mão ou o ponto fraco dele.',{men:2,h_pro:1,h_inv:1}]]],
['Antes de morrer, onde você passava a maior parte do tempo?',[['Na rua: no corre, no esporte, na balada.',{fis:1,tal:2,h_man:1,h_esp:1}],['Com gente: atendendo, vendendo, cuidando ou animando a festa.',{soc:2,tal:1,h_emp:1,h_lid:1}],['Com as mãos ocupadas: dirigindo, consertando, tocando, pintando.',{fis:1,per:2,h_con:1,h_ofi:1,h_perf:1}],['Com a cabeça nos livros ou na tela: estudando, pesquisando, programando.',{men:2,con:2,h_comp:1,h_aca:1,h_inv:1}]]],
['Como seus amigos te descreviam?',[['Topa qualquer parada e aguenta o tranco.',{fis:2,c_bru:1,c_gan:1}],['Tem um charme que conquista todo mundo.',{soc:2,c_tor:1,c_ven:1,h_exp:1}],['Sabe um pouco de tudo e entende as coisas rápido.',{men:2,c_tre:1,h_aca:1}],['Tem um jeito estranho e intenso, diferente de todo mundo.',{men:1,soc:1,c_mal:2,c_nos:1,h_ocu:1}]]],
['Como você aprendeu o que sabe?',[['Na vida: errando, acertando e se virando.',{tal:2,h_man:1}],['Na prática: curso, trabalho, treino todo dia.',{per:2,h_fur:1}],['Nos estudos: escola, faculdade, livros.',{con:2,h_med:1,h_cie:1}]]],
['Qual palavra mais combina com você?',[['Rebeldia',{c_bru:3,h_inti:1}],['Liberdade',{c_gan:3,c_cai:1,h_sob:1}],['Visão',{c_mal:3,h_ocu:1}],['Discrição',{c_nos:3,h_fur:1}],['Sensibilidade',{c_tor:3,h_perf:1}],['Curiosidade',{c_tre:3,h_ocu:1}],['Liderança',{c_ven:3,h_lid:1}],['Solidão',{c_cai:3,c_gan:1}]]],
['Agora que é vampiro, o que você mais quer?',[['Enfrentar as injustiças.',{c_bru:2,c_cai:1}],['Sobreviver sem depender de ninguém.',{c_gan:2,c_cai:1}],['Descobrir o que está escondido por trás de tudo.',{c_mal:1,c_tre:1,c_nos:1,h_inv:1}],['Proteger quem você ama.',{c_ven:1,c_tor:1,c_bru:1}],['Continuar perto da arte, da beleza e das pessoas da sua vida.',{c_tor:2,h_emp:1}],['Ter poder para mudar as coisas.',{c_ven:2,c_tre:1,h_pol:1}]]],
['Se pudesse escolher um poder, qual seria?',[['Força e velocidade além do humano.',{c_bru:2,c_gan:1}],['Falar com os bichos e ter garras de fera.',{c_gan:2,c_nos:1,h_ani:1}],['Ver e sentir o que ninguém vê.',{c_mal:1,c_tor:1,c_tre:1}],['Passar por qualquer lugar sem ser notado.',{c_nos:2,c_mal:1}],['Encantar todo mundo na sala.',{c_tor:1,c_ven:1,c_bru:1}],['Dar ordens que ninguém consegue desobedecer.',{c_ven:2,c_tre:1}],['Fazer magia com o próprio sangue.',{c_tre:2}]]]];
function rec(){const t={};Object.entries(S.qz||{}).forEach(([q,o])=>{const op=QZ[q]&&QZ[q][1][o];if(op)for(const[k,x]of Object.entries(op[1]))t[k]=(t[k]||0)+x});
 const ord=(ks)=>[...ks].sort((a,b)=>(t[b]||0)-(t[a]||0));
 const cl=CLAS.map(c=>[c[0],t['c_'+c[0]]||0]).filter(c=>c[1]>0).sort((a,b)=>b[1]-a[1]);
 const hb=Object.keys(t).filter(k=>k.startsWith('h_')).sort((a,b)=>t[b]-t[a]).slice(0,6).map(k=>k.slice(2));
 return{n:Object.keys(S.qz||{}).length,pa:ord(['soc','men','fis']),ph:ord(['tal','per','con']),cl,hb}}
const GEN={13:[10,1],12:[11,1],11:[12,1],10:[13,1],9:[14,2],8:[15,3]};
const STEPS=[['ini','Início'],['qz','Questionário'],['his','História'],['per','Conceito'],['cla','Clã'],['atr','Atributos'],['hab','Habilidades'],['dis','Disciplinas'],['ant','Antecedentes'],['vir','Virtudes'],['bon','Pontos de bônus'],['toq','Toques finais'],['fic','Ficha pronta']];
const blank=()=>({v2:1,v3:1,id:'p'+Date.now().toString(36),step:0,hook:'',nome:'',jogador:'',conceito:'',nat:'',com:'',cla:'',presa:'',pa:['soc','men','fis'],ph:['tal','per','con'],attr:{},hab:{},disc:{},antec:{},virt:{},b:{attr:{},hab:{},disc:{},antec:{},virt:{},hum:0,fdv:0},x:{attr:{},hab:{},disc:{},antec:{},virt:{},hum:0,fdv:0},travada:false,status:null,estado:{},sangue:0,esp:{},q:{},eq:[]});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let db={cur:'',list:{}};
try{db=JSON.parse(localStorage.getItem('jejum-fichas-v1'))||db}catch(e){}
let S;
const save=()=>{if(NPCED){S.upd=Date.now();return}S.upd=Date.now();db.list[S.id]=S;db.cur=S.id;if(typeof agendarSync==='function')agendarSync();if(USER&&V11&&ESPERA.includes(S.status)&&!vigT)setTimeout(vigiaFichas,0);try{localStorage.setItem('jejum-fichas-v1',JSON.stringify(db))}catch(e){}};
const v=(o,k)=>o[k]||0;
const cronica=()=>{const c=S.campanhaId&&typeof CAMPS!=='undefined'&&CAMPS[S.campanhaId];return c?c.nome||'':''};
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const P=id=>'passo '+(STEPS.findIndex(x=>x[0]===id)+1);
const PA=[7,5,3],PH=[13,9,5];
const allocA=g=>PA[S.pa.indexOf(g)],allocH=g=>PH[S.ph.indexOf(g)];
const nos=()=>S.cla==='nos';
const xv=(c,k)=>{const x=S.x;if(!x)return 0;return k===undefined?(+x[c]||0):(x[c]&&x[c][k]||0)};
const attrVal=k=>k==='apa'&&nos()?0:1+v(S.attr,k)+v(S.b.attr,k)+xv('attr',k);
const grpOf=(D,k)=>Object.keys(D).find(g=>D[g].t.some(t=>t[0]===k));
const usedA=g=>ATTR[g].t.reduce((a,t)=>a+v(S.attr,t[0]),0);
const usedH=g=>HAB[g].t.reduce((a,t)=>a+v(S.hab,t[0]),0);
const habVal=k=>v(S.hab,k)+v(S.b.hab,k)+xv('hab',k);
const clan=()=>CLAS.find(c=>c[0]===S.cla);
const discs=()=>{const c=clan();return !c?[]:c[3]==='*'?CAIT:c[3].split(' ')};
const discVal=k=>v(S.disc,k)+v(S.b.disc,k)+xv('disc',k);
const antVal=k=>v(S.antec,k)+v(S.b.antec,k)+xv('antec',k);
const virB=k=>1+v(S.virt,k)+v(S.b.virt,k);
const virVal=k=>virB(k)+xv('virt',k);
const hum=()=>Math.min(10,virB('cons')+virB('auto')+S.b.hum+xv('hum'));
const fdv=()=>Math.min(10,virB('cor')+S.b.fdv+xv('fdv'));
const geracao=()=>13-Math.min(5,antVal('ger'));
const bonusUsed=()=>sum(S.b.attr)*5+sum(S.b.hab)*2+sum(S.b.disc)*7+sum(S.b.antec)+sum(S.b.virt)*2+S.b.hum+S.b.fdv;
const left={
atr:()=>Object.keys(ATTR).reduce((a,g)=>a+allocA(g)-usedA(g),0),
hab:()=>Object.keys(HAB).reduce((a,g)=>a+allocH(g)-usedH(g),0),
dis:()=>3-sum(S.disc),ant:()=>5-sum(S.antec),vir:()=>7-sum(S.virt),bon:()=>15-bonusUsed()};
function stepState(id){
 if(id==='cla')return S.cla&&(S.cla!=='ven'||S.presa)?'ok':'';
 if(id==='atr'){const ov=Object.keys(ATTR).some(g=>usedA(g)>allocA(g));return ov?'bad':left.atr()===0?'ok':''}
 if(id==='hab'){const ov=Object.keys(HAB).some(g=>usedH(g)>allocH(g));return ov?'bad':left.hab()===0?'ok':''}
 if(left[id]){const l=left[id]();return l<0?'bad':l===0?'ok':''}
 if(id==='per')return S.conceito&&S.nat&&S.com?'ok':'';
 if(id==='his')return S.nome&&HQ.filter(x=>S.q[x[0]]).length>=3?'ok':'';
 if(id==='toq')return S.sangue?'ok':'';
 return '';}
function dots(n,base,max=5,zero){let h='';for(let i=1;i<=max;i++)h+=`<i class="${i<=base?'f':i<=n?'b':''}${zero&&!n?' z':''}"></i>`;return `<span class="dots" aria-label="${+n||0} de ${max}">${h}</span>`}
function ctl(cat,k,mode,canDec,canInc,label){return `<div class="ctl"><button data-a="dec" data-c="${cat}" data-k="${k}" data-m="${mode}" ${canDec?'':'disabled'} aria-label="Tirar ponto">−</button>${label}<button data-a="inc" data-c="${cat}" data-k="${k}" data-m="${mode}" ${canInc?'':'disabled'} aria-label="Pôr ponto">+</button></div>`}
function canInc(cat,k,m){
 const L=15-bonusUsed();
 if(cat==='attr'){if(k==='apa'&&nos())return false;if(attrVal(k)>=5&&!(m!=='b'&&v(S.b.attr,k)))return false;return m==='b'?L>=5:usedA(grpOf(ATTR,k))<allocA(grpOf(ATTR,k))}
 if(cat==='hab'){if(habVal(k)>=5&&!(m!=='b'&&v(S.b.hab,k)))return false;return m==='b'?L>=2:v(S.hab,k)<3&&usedH(grpOf(HAB,k))<allocH(grpOf(HAB,k))}
 if(cat==='disc'){if(!discs().includes(k)||discVal(k)>=5&&!(m!=='b'&&v(S.b.disc,k)))return false;return m==='b'?L>=7:sum(S.disc)<3}
 if(cat==='antec'){if(antVal(k)>=5&&!(m!=='b'&&v(S.b.antec,k)))return false;return m==='b'?L>=1:sum(S.antec)<5}
 if(cat==='virt'){if(virVal(k)>=5&&!(m!=='b'&&v(S.b.virt,k)))return false;return m==='b'?L>=2:sum(S.virt)<7}
 if(cat==='hum')return hum()<10&&L>=1;
 if(cat==='fdv')return fdv()<10&&L>=1;}
function canDec(cat,k,m){if(cat==='hum'||cat==='fdv')return S.b[cat]>0;return v(m==='b'?S.b[cat]:S[cat],k)>0}
function funTxt(cat,k,val){const key=cat==='attr'&&k==='man'?'mani':k;const a=FUN[key];if(!a||!['attr','hab','antec','virt'].includes(cat))return '';const t=a[Math.min(val,5)];return t?`<span class="fun" title="${esc(val+': '+t)}">${val}: ${t}</span>`:''}
const ESPX={
afor:['Pegada firme','Levantar peso','Golpe forte'],ades:['Reflexos rápidos','Mãos leves','Equilíbrio'],avig:['Aguentar dor','Fôlego','Resistir a venenos'],
acar:['Conversa envolvente','Liderança natural','Charme'],aman:['Persuasão','Sedução','Chantagem'],aapa:['Olhar marcante','Elegância','Sorriso'],
aper:['Visão aguçada','Ouvido atento','Intuição'],aint:['Memória','Lógica','Pesquisa'],arac:['Resposta afiada','Reação rápida','Improviso'],
hpro:['Emboscadas','Barulhos','Multidões'],hesp:['Corrida','Escalada','Natação'],hbri:['Socos','Chaves de braço','Capoeira'],hesq:['Tiros','Pulos de lado','Em multidão'],
hemp:['Perceber mentiras','Acalmar pessoas','Ler emoções'],hexp:['Poesia','Discursos','Redes sociais'],hinti:['Ameaça velada','Olhar','Violência'],
hlid:['Motivar','Comando em crise','Movimentos sociais'],hman:['Mercado ilegal','Boatos','Gangues'],hlab:['Mentiras','Desculpas','Pechinchar'],
hani:['Cães','Gatos','Ratos'],hofi:['Mecânica','Tatuagem','Cozinha'],hcon:['Motos','Perseguição','Carros de luxo'],heti:['Alta sociedade','Corte vampírica','Negócios'],
hfog:['Pistolas','Rifles','Tiro rápido'],hbra:['Facas','Tacos','Facões'],hperf:['Violão','Canto','Teatro'],hseg:['Fechaduras','Alarmes','Cofres'],
hfur:['Seguir alguém','Esconder-se','Andar sem barulho'],hsob:['Rastrear','Mata Atlântica','Achar abrigo'],haca:['História','Arte','Filosofia'],
hcomp:['Invasão','Celulares','Redes sociais'],hfin:['Lavagem de dinheiro','Bolsa de valores','Contabilidade'],hinv:['Cena de crime','Arquivos','Pesquisa online'],
hlei:['Direito penal','Polícia','Burocracia'],hlin:['Inglês','Espanhol','Libras'],hmed:['Primeiros socorros','Anatomia','Farmácia'],
hocu:['Rituais','Lendas urbanas','Fantasmas'],hpol:['Câmara municipal','Partidos','Corte vampírica'],hcie:['Química','Biologia','Física']};
function espBox(cat,k,val){if(!(cat==='attr'||cat==='hab')||val<4)return '';const key=(cat==='attr'?'a':'h')+k;const ex=ESPX[key]||[];
 return `<div class="esp"><label for="e-${key}"><b>Especialização</b> <small>(chegou a 4 bolinhas)</small></label><input type="text" id="e-${key}" data-e="${key}" value="${esc(S.esp[key])}" placeholder="Ex.: ${esc(ex.join(', '))}"><div class="chips">${ex.map(x=>`<button class="chip ${S.esp[key]===x?'on':''}" data-espk="${key}" data-espv="${esc(x)}">${x}</button>`).join('')}</div><small>Escolha um uso específico em que ele é ainda melhor. Quando a rolagem usar a especialização, cada 10 conta como sucesso e você rola esse dado de novo.</small></div>`}
function trait(cat,k,name,desc,m,val,base){return `<div class="tr${cat==='hab'&&rec().hb.includes(k)?' rc':''}"><div class="nm"><b>${esc(name)}</b>${cat==='hab'&&rec().hb.includes(k)?'<span class="tag tagl">combina com você</span>':''}${desc?`<small title="${esc(String(desc).replace(/<[^>]+>/g,''))}">${desc}</small>`:''}${funTxt(cat,k,val)}</div>${ctl(cat,k,m,canDec(cat,k,m),canInc(cat,k,m),dots(val,base,cat==='hum'||cat==='fdv'?10:5))}${espBox(cat,k,val)}</div>`}
const pill=(txt,n)=>`<span class="pill ${n<0?'bad':n===0?'ok':''}">${txt}</span>`;
const falta=n=>n>0?`Faltam ${n}`:n===0?'Tudo distribuído':`${-n} a mais`;
function head(t,p){return `<div class="sh"><h2>${t}</h2>${p?`<div class="pills">${p}</div>`:''}</div>`}
function navBtns(){const i=S.step;return `<div class="nav stepnav">${i>0?`<button class="btn" data-go="${i-1}">Voltar</button>`:'<span></span>'}${i<STEPS.length-1?`<button class="btn pri" data-go="${i+1}">Próximo: ${STEPS[i+1][1]}</button>`:''}</div>`}
const R={};
R.ini=()=>{const c=S.campanhaId&&CAMPS[S.campanhaId];return `${S.campanhaId&&S.status&&S.status!=='ativa'?`<div class="tip"><b>${STF[S.status]}.</b>${S.status==='pendente'?' Você já pode preencher a ficha enquanto isso.':''}</div>`:''}${c?boasVindas(c):`${head('Antes de começar')}
<p class="lead">Em Vampiro: A Máscara, você interpreta alguém que morreu e voltou como vampiro. Seu personagem precisa de sangue para continuar existindo e luta todas as noites para não virar um monstro.</p>${USER&&!S.campanhaId?'<div class="tip">Vai jogar numa campanha? Ligue esta ficha a ela e a apresentação do mestre aparece aqui.</div>':''}`}
${remoto()&&!USER?'<div class="tip aviso"><b>Você está sem conta.</b> A ficha fica salva só neste navegador: se limpar os dados ou trocar de aparelho, ela some. Baixe o PDF no fim ou entre na sua conta.</div>':''}
<details class="dica"><summary>Dicas para entender a ficha</summary>
<p>Tudo na ficha é medido em bolinhas, de 0 a 5. ${dots(1,1)} fraco, ${dots(2,2)} na média, ${dots(3,3)} bom, ${dots(4,4)} excelente, ${dots(5,5)} extraordinário.</p>
<p>Para fazer algo difícil, você junta duas características (por exemplo, Destreza + Furtividade) e rola esse número de dados de 10 lados. Cada dado que tirar 6 ou mais é um sucesso. Cada 1 cancela um sucesso. Quanto mais bolinhas, mais dados.</p>
<p class="mut">Na ficha, bolinhas pretas vêm dos pontos normais e as vermelhas, dos pontos de bônus (${P('bon')}).</p></details>
<details class="dica"><summary>Como funciona o criador de fichas?</summary>
<p>Depois desta introdução vêm ${STEPS.length-1} passos curtos. Os primeiros são um questionário rápido e algumas perguntas para você imaginar o personagem. Os números vêm depois. Em cada passo, a ferramenta explica a escolha e conta os pontos por você. O contador no topo fica verde quando está tudo certo. Dá para voltar e mudar qualquer coisa. Com conta, a ficha fica salva na conta. Sem conta, só neste navegador.</p></details>
<p class="mut">Esta é uma ferramenta de fã, gratuita. Ela resume as regras com palavras próprias; para jogar, use o livro básico de Vampiro: A Máscara.</p>${navBtns()}`};
R.qz=()=>{const r=rec();const q=S.qz||{};const nm={fis:'Físicos',soc:'Sociais',men:'Mentais',tal:'Talentos',per:'Perícias',con:'Conhecimentos'};const hn=k=>Object.values(HAB).flatMap(g=>g.t).find(t=>t[0]===k)[1];
return `${head('Questionário',pill(r.n+' de '+QZ.length+' respondidas',r.n===QZ.length?0:1))}
<p>Não sabe por onde começar? Responda como o seu personagem, não como você. Não existe resposta errada. No fim, a ferramenta sugere onde pôr mais pontos e qual clã combina com ele. São só sugestões: dá para mudar tudo nos próximos passos. Se preferir, pule esta etapa.</p>
${r.n===QZ.length?`<div class="qdone"><span class="pill ok">Tudo respondido</span><button class="btn" data-jump="qres">Ver o resultado ↓</button></div>`:''}
${QZ.map((x,i)=>`<h3 class="qh" id="qh-${i}">${i+1}. ${x[0]}</h3><div class="cards qzc">${x[1].map((o,j)=>`<button class="card ${q[i]===j?'on':''}" data-qq="${i}" data-qo="${j}"><b style="font-size:16px;font-weight:600">${o[0]}</b></button>`).join('')}</div>`).join('')}
${r.n?`<div class="tip" id="qres"><h3 style="margin-top:0">O que combina com seu personagem</h3>
<p><b>Atributos:</b> ${r.pa.map((g,i)=>`${nm[g]} (${PA[i]})`).join(', ')}.</p>
<p><b>Habilidades:</b> ${r.ph.map((g,i)=>`${nm[g]} (${PH[i]})`).join(', ')}.${r.hb.length?` Habilidades que combinam: ${r.hb.map(hn).join(', ')}.`:''}</p>
${r.cl.length?`<p><b>Clã:</b> ${r.cl.slice(0,2).map(([id])=>{const c=CLAS.find(x=>x[0]===id);return `<b>${c[1]}</b> (${c[2].toLowerCase()})`}).join(' ou ')}.${CLAS.find(x=>x[0]===r.cl[0][0])[6]?' '+CLAS.find(x=>x[0]===r.cl[0][0])[6]:''}</p>`:''}
${r.n<QZ.length?`<p class="mut">${QZ.length-r.n===1?'Falta 1 pergunta.':'Faltam '+(QZ.length-r.n)+' perguntas.'} Quanto mais respostas, melhor a sugestão.</p>`:''}
<div class="nav" style="margin-top:8px;justify-content:flex-start"><button class="btn pri" id="aplicar">Usar as sugestões</button><button class="btn" data-go="${S.step+1}">Seguir sem elas</button></div>${S.qzOk?'<p class="mut" style="margin-top:8px">Sugestões aplicadas. Dá para mudar tudo nos próximos passos.</p>':''}</div>`:''}${navBtns()}`};
R.per=()=>{const N=arq(S.nat),C=arq(S.com);const opts=v=>`<option value="">Escolha…</option>`+ARQ.map(a=>`<option ${v===a[0]?'selected':''}>${a[0]}</option>`).join('');
return `${head('Conceito e personalidade',S.conceito&&S.nat&&S.com?pill('Pronto',0):'')}
<p>Antes dos números, decida <b>quem</b> é o seu personagem. São três coisas curtas, e você pode mudar depois.</p>
<div class="g3 per3"><div><h3>1. Conceito</h3>
<p class="ex">Uma frase que resume quem ele era em vida: profissão, papel ou jeito de viver. Serve de bússola para os próximos passos: um motoboy faz sentido com Condução e Manha; uma pesquisadora, com Ciência e Investigação.</p>
<label class="f" for="f-conceito">Conceito do personagem</label><input type="text" id="f-conceito" data-f="conceito" value="${esc(S.conceito)}" placeholder="Ex.: enfermeira de plantão que odeia hospital">
<details><summary>Ideias de conceito (toque para usar)</summary>${CONC.map(g=>`<p style="margin:8px 0 4px"><b>${g[0]}</b></p><div class="chips">${g.slice(1).map(x=>`<button class="chip ${S.conceito===x?'on':''}" data-conc="${esc(x)}">${x}</button>`).join('')}</div>`).join('')}<p class="mut" style="margin-top:8px">Dica: junte uma profissão com um detalhe que a deixa única ("mecânico que coleciona discos").</p></details>
</div><div><h3>2. Natureza</h3>
<p class="ex">Quem ele <b>é por dentro</b>, o que realmente o move. Na mesa, é a regra mais importante dos três: <b>quando o personagem age de acordo com a Natureza de um jeito marcante, o mestre pode devolver 1 ponto de Força de Vontade</b>. Escolha algo que você tenha vontade de interpretar com frequência.</p>
<label class="f" for="s-nat">Natureza</label><div class="pick"><select class="in" id="s-nat" data-s="nat">${opts(S.nat)}</select><button class="btn" data-arq="nat">Consultar os 30</button></div>
${N?`<div class="tip"><b>${N[0]}:</b> ${N[1]}<br><b>Recupera Força de Vontade:</b> ${N[2]}</div>`:''}
</div><div><h3>3. Comportamento</h3>
<p class="ex">A <b>máscara</b>: como ele age na frente dos outros, o que as pessoas acham que ele é. Não muda nenhum número; serve para você interpretar. Pode ser igual à Natureza, mas fica mais interessante quando é diferente: um Manipulador que se mostra como Protetor, um Penitente que finge ser Bon Vivant.</p>
<label class="f" for="s-com">Comportamento</label><div class="pick"><select class="in" id="s-com" data-s="com">${opts(S.com)}</select><button class="btn" data-arq="com">Consultar os 30</button></div>
${C?`<div class="tip"><b>${C[0]}:</b> ${C[1]}${S.com===S.nat?'<br>É igual à Natureza: ele é exatamente o que parece. Simples de jogar.':N?`<br>Por fora ${C[0]}, por dentro ${N[0]}. Pense em quando a máscara pode cair.`:''}</div>`:''}</div></div>
<div class="tip"><b>O que isso muda no jogo.</b> O Conceito orienta suas escolhas e ajuda o mestre a criar cenas para você. A Natureza é o jeito de recuperar Força de Vontade, então ela recompensa você por interpretar. O Comportamento é o que os outros personagens veem; com Empatia ou poderes como Auspícios, alguém pode perceber que a máscara não combina com o que está por baixo.</div>
${navBtns()}`};
R.cla=()=>{const c=clan();
return `${head('Seu clã',S.cla?pill(esc(c[1]),0):'')}
<p>O clã é a "família de sangue" de quem te Abraçou. Ele decide seus três dons (Disciplinas) e uma fraqueza. Estes são os clãs mais indicados para começar. Se a campanha tiver alguma restrição, o mestre avisa.</p>
<div class="cards">${CLAS.map(x=>`<button class="card ${S.cla===x[0]?'on':''}" data-cla="${x[0]}"><b>${x[1]}</b><span>${x[2]}</span><span style="font-size:14px">${(x[3]==='*'?['Escolhe quaisquer dons']:x[3].split(' ').map(d=>DISC[d][0])).join(' · ')}</span>${x[6]?`<em>${x[6]}</em>`:''}${rec().cl.slice(0,2).some(c=>c[0]===x[0])?'<em>Combina com o questionário</em>':''}</button>`).join('')}</div>
${c?`<h3>${c[1]}</h3><p><b>Disciplinas</b> (os poderes do sangue)${c[3]==='*'?': você escolhe quaisquer três no '+P('dis')+'. As opções são:':':'}</p><div class="dl">${discs().map(d=>`<div><b>${DISC[d][0]}</b> <span>${DISC[d][1]}</span><small>${DISCX[d]}</small><small><i>No nível 1:</i> ${DISC[d][2][0]}</small></div>`).join('')}</div><p><b>Fraqueza:</b> ${c[4]}</p><p><b>Bom para:</b> ${c[5]}</p>${c[6]?`<p class="mut">${c[6]}</p>`:''}
${S.cla==='ven'?`<label class="f" for="f-presa">De que tipo de mortal você consegue beber?</label><input type="text" id="f-presa" data-f="presa" value="${esc(S.presa)}" placeholder="Ex.: músicos, pessoas apaixonadas, doadores de sangue">`:''}`:''}${navBtns()}`};
R.atr=()=>{const g3=Object.keys(ATTR);
return `${head('Atributos',pill(falta(left.atr()),left.atr()))}
<p class="hintx">O que você tem de nascença: corpo, jeito com as pessoas e cabeça. Escolha o grupo forte (<b>7</b>), o médio (<b>5</b>) e o fraco (<b>3</b>). Todos começam com 1 bolinha.</p>
<div class="g3 habx">${g3.map(g=>{const a=allocA(g),u=usedA(g);return `<div><div class="grp"><h3>${ATTR[g].n}</h3><div class="seg" role="group" aria-label="Prioridade ${ATTR[g].n}">${PA.map(p=>`<button data-pa="${g}" data-v="${p}" class="${a===p?'on':''}">${p}</button>`).join('')}</div>${pill(falta(a-u),a-u)}</div>
${ATTR[g].t.map(t=>trait('attr',t[0],t[1],t[2]+(t[0]==='apa'&&nos()?' <b>Nosferatu: fica em 0.</b>':''),'f',attrVal(t[0]),attrVal(t[0])-v(S.b.attr,t[0]))).join('')}</div>`}).join('')}</div>
<div class="tip">Dica: pense em quem seu personagem era em vida. Um motoboy provavelmente é forte em Físicos; uma estudante de enfermagem, em Mentais. O máximo agora é 5.</div>${navBtns()}`};
R.hab=()=>`${head('Habilidades',pill(falta(left.hab()),left.hab()))}
<p class="hintx">O que você aprendeu na vida. Escolha o grupo principal (<b>13</b>), o secundário (<b>9</b>) e o terciário (<b>5</b>). Todas começam em 0, com no máximo 3 bolinhas cada.</p>
<div class="g3 habx">${Object.keys(HAB).map(g=>{const a=allocH(g),u=usedH(g);return `<div><div class="grp"><h3>${HAB[g].n} <small class="mut" style="font:15px 'Source Sans 3',sans-serif">${HAB[g].d}</small></h3><div class="seg" role="group" aria-label="Prioridade ${HAB[g].n}">${PH.map(p=>`<button data-ph="${g}" data-v="${p}" class="${a===p?'on':''}">${p}</button>`).join('')}</div>${pill(falta(a-u),a-u)}</div>
${HAB[g].t.map(t=>trait('hab',t[0],t[1],t[2],'f',habVal(t[0]),v(S.hab,t[0]))).join('')}</div>`}).join('')}</div>
<div class="tip">Sem a Habilidade você ainda pode tentar: rola só o Atributo. Prontidão, Esquiva e Briga ajudam qualquer um a sobreviver.</div>${navBtns()}`;
R.dis=()=>{const ds=discs();
return `${head('Disciplinas',pill(falta(left.dis()),left.dis()))}
<p>Disciplinas são os poderes do sangue. Você tem <b>3 pontos</b> para distribuir entre as Disciplinas do seu clã. Pode pôr os 3 numa só (fica muito bom nela) ou espalhar.</p>
${!S.cla?`<div class="tip">Escolha um clã primeiro (${P('cla')}).</div>`:`<div class="g3">${ds.map(d=>{const x=DISC[d];const n=discVal(d);return `<div>${trait('disc',d,x[0],x[1],'f',n,v(S.disc,d))}<ul class="lv">${x[2].map((l,i)=>`<li style="${i<n?'color:var(--ink)':''}">Nível ${i+1}. ${l}</li>`).join('')}</ul></div>`}).join('')}</div>`}
<div class="tip">Aqui vai só um resumo de cada poder. As regras completas de cada nível estão no livro básico, cap. 4; os nomes podem variar um pouco entre edições. Usar Disciplina na frente de mortais ameaça a Máscara.</div>${navBtns()}`};
R.ant=()=>{
return `${head('Antecedentes',pill(falta(left.ant()),left.ant()))}
<p class="hintx">O que você tem no mundo: pessoas, dinheiro, sangue fácil. Você tem <b>5 pontos</b>. Cada ponto é alguém ou algo de verdade na história, e o mestre vai usar isso.</p>
<div class="g2 habx d2">${[ANT.slice(0,5),ANT.slice(5)].map(c=>`<div>${c.map(a=>trait('antec',a[0],a[1],a[2],'f',antVal(a[0]),v(S.antec,a[0]))).join('')}</div>`).join('')}</div>
<p class="mut">Geração atual: ${geracao()}ª, reserva máxima de ${GEN[geracao()][0]} pontos de sangue, gasta até ${GEN[geracao()][1]} por turno.</p>${navBtns()}`};
R.vir=()=>`${head('Virtudes',pill(falta(left.vir()),left.vir()))}
<p>As Virtudes são a sua moral e o que te segura contra a Besta. Todas começam com 1 e você tem <b>7 pontos</b> para distribuir.</p>
<div class="g3">${VIR.map(x=>`<div>${trait('virt',x[0],x[1],x[2],'f',virVal(x[0]),virVal(x[0])-v(S.b.virt,x[0]))}</div>`).join('')}</div>
<div class="tip"><b>Humanidade</b> = Consciência + Autocontrole: agora <b>${hum()}</b>. <b>Força de Vontade</b> = Coragem: agora <b>${fdv()}</b>.<br>Humanidade 7 ou mais deixa espaço para o personagem cair ao longo da história. Sem Humanidade, a Besta toma conta.</div>${navBtns()}`;
R.bon=()=>{const L=15-bonusUsed();const ds=discs();const sec=(t,html)=>`<h3>${t}</h3>${html}`;
return `${head('Pontos de bônus',pill(falta(L),L))}
<p>Agora você tem <b>15 pontos de bônus</b> para gastar onde quiser. Cada coisa tem um preço diferente. As bolinhas compradas aqui aparecem em vermelho. Nesta etapa, as Habilidades podem chegar a 5.</p>
<table class="cost"><tbody>${[['Atributo','5'],['Habilidade','2'],['Disciplina do clã','7'],['Antecedente','1'],['Virtude','2'],['Humanidade','1'],['Força de Vontade','1']].map(r=>`<tr><td>${r[0]}</td><td>${r[1]} por bolinha</td></tr>`).join('')}</tbody></table>
<div class="tip">Para iniciantes: Força de Vontade e Humanidade são baratas e salvam vidas. Uma bolinha a mais no Atributo principal também vale a pena.</div>
${sec('Força de Vontade e Humanidade','<div class="g2"><div>'+trait('fdv','fdv','Força de Vontade','Gaste para garantir 1 sucesso ou resistir a um impulso.','b',fdv(),virVal('cor'))+'</div><div>'+trait('hum','hum','Humanidade','O quanto você ainda é humano.','b',hum(),virVal('cons')+virVal('auto'))+'</div></div>')}
${sec('Atributos','<div class="g3">'+Object.values(ATTR).map(g=>`<div><h5 class="bh">${g.n}</h5>${g.t.map(t=>trait('attr',t[0],t[1],'','b',attrVal(t[0]),attrVal(t[0])-v(S.b.attr,t[0]))).join('')}</div>`).join('')+'</div>')}
${sec('Habilidades','<div class="g3">'+Object.values(HAB).map(g=>`<div><h5 class="bh">${g.n}</h5>${g.t.map(t=>trait('hab',t[0],t[1],'','b',habVal(t[0]),v(S.hab,t[0]))).join('')}</div>`).join('')+'</div>')}
${sec('Disciplinas',ds.length?'<div class="g3">'+ds.map(d=>`<div>${trait('disc',d,DISC[d][0],'','b',discVal(d),v(S.disc,d))}</div>`).join('')+'</div>':'<p class="mut">Escolha um clã primeiro.</p>')}
${sec('Antecedentes','<div class="g2">'+[ANT.slice(0,5),ANT.slice(5)].map(c=>`<div>${c.map(a=>trait('antec',a[0],a[1],'','b',antVal(a[0]),v(S.antec,a[0]))).join('')}</div>`).join('')+'</div>')}
${sec('Virtudes','<div class="g3">'+VIR.map(x=>`<div>${trait('virt',x[0],x[1],'','b',virVal(x[0]),virVal(x[0])-v(S.b.virt,x[0]))}</div>`).join('')+'</div>')}
<p class="mut">Qualidades e Defeitos (regra opcional do livro) ficam a critério do mestre.</p>${navBtns()}`};
function specs(){const o=[];Object.values(ATTR).flatMap(g=>g.t).forEach(t=>attrVal(t[0])>=4&&o.push(['a'+t[0],t[1]]));Object.values(HAB).flatMap(g=>g.t).forEach(t=>habVal(t[0])>=4&&o.push(['h'+t[0],t[1]]));return o}
R.his=()=>{const qs=HQ;const n=qs.filter(q=>S.q[q[0]]).length;
return `${head('Quem é o seu personagem?',pill(n+' de '+qs.length+' respondidas',n>=3?0:1))}
<p class="lead">Antes dos números, imagine a pessoa: quem ela era, do que gostava, do que tem medo. Com isso, os pontos dos próximos passos ficam bem mais fáceis de escolher.</p>
<div class="g2"><div><label class="f" for="f-nome">Nome do personagem</label><input type="text" id="f-nome" data-f="nome" value="${esc(S.nome)}" placeholder="Ex.: Bruno Teixeira"></div>
<div><label class="f" for="f-jogador">Seu nome (jogador)</label><input type="text" id="f-jogador" data-f="jogador" value="${esc(S.jogador)}"></div></div>
<h3>Dê vida ao personagem</h3><p>Responda com uma ou duas frases, do jeito que vier. Não precisa responder tudo agora. O mestre pode usar essas respostas no prelúdio, a cena curta que mostra sua vida de mortal e o seu Abraço.</p>
<div class="g2">${qs.map((q,i)=>`<div><label class="f" for="q-${i}">${esc(q[1])}</label><textarea id="q-${i}" data-q="${q[0]}">${esc(S.q[q[0]])}</textarea></div>`).join('')}</div>
<div class="tip">Dica: pense numa cena da sua vida antes da morte: uma sexta à noite, um dia de trabalho, um almoço de domingo. Quem estava lá? O que você estava fazendo?</div>${navBtns()}`};
R.toq=()=>{const sp=specs();
return `${head('Toques finais',S.sangue?pill('Sangue: '+S.sangue,0):'')}
<div class="g2"><div><h3>Sangue inicial</h3><p>Você começa a crônica com um pouco de sangue no corpo. Role um dado de 10 lados (ou use o botão).</p>
<div class="d10"><b>${S.sangue||'–'}</b><button class="btn pri" id="rolar">Rolar 1d10</button><span class="mut">de no máximo ${GEN[geracao()][0]}</span></div></div>
<div><h3>Especializações</h3>${sp.length?`<p>Conferência das especializações. Para mudar, volte ao passo da característica (o campo aparece embaixo dela).</p><ul class="lv" style="font-size:15px">${sp.map(s=>`<li>${s[1]}: ${S.esp[s[0]]?`<b style="color:var(--ink)">${esc(S.esp[s[0]])}</b>`:'<span style="color:#ff8a98">falta escolher</span>'} <button class="chip" data-go="${STEPS.findIndex(x=>x[0]===(s[0][0]==='a'?'atr':'hab'))}">Ir para ${s[0][0]==='a'?'Atributos':'Habilidades'}</button></li>`).join('')}</ul>`:`<p class="mut">Nenhuma ainda. Quando alguma característica chegar a 4 bolinhas, aparece um campo de especialização logo embaixo dela.</p>`}</div></div>
<p class="mut">Quer revisar nome ou história? Volte ao ${P('his')}.</p>${navBtns()}`};
function issues(){const o=[];
 if(!S.nome)o.push(`Falta o nome do personagem (${P('his')}).`);
 if(!S.conceito||!S.nat||!S.com)o.push(`Falta escolher Conceito, Natureza ou Comportamento (${P('per')}).`);
 if(!S.cla)o.push(`Falta escolher o clã (${P('cla')}).`);
 if(S.cla==='ven'&&!S.presa)o.push(`Ventrue: falta dizer de que mortal você bebe (${P('cla')}).`);
 const chk=(n,l,id)=>{if(n>0)o.push(`${l}: ${n===1?'falta 1 ponto':`faltam ${n} pontos`} (${P(id)}).`);if(n<0)o.push(`${l}: ${-n===1?'1 ponto':`${-n} pontos`} a mais (${P(id)}).`)};
 Object.keys(ATTR).forEach(g=>chk(allocA(g)-usedA(g),'Atributos '+ATTR[g].n,'atr'));
 Object.keys(HAB).forEach(g=>chk(allocH(g)-usedH(g),HAB[g].n,'hab'));
 chk(left.dis(),'Disciplinas','dis');chk(left.ant(),'Antecedentes','ant');chk(left.vir(),'Virtudes','vir');chk(left.bon(),'Pontos de bônus','bon');
 specs().filter(x=>!S.esp[x[0]]).forEach(x=>o.push(`${x[1]}: falta a especialização (está com 4 ou mais bolinhas).`));
 if(!S.sangue)o.push(`Falta rolar o sangue inicial (${P('toq')}).`);
 return o}
function texto(){const c=clan();const L=[];
 L.push(`${S.nome||'Sem nome'} (${c?c[1]:'sem clã'}), ${geracao()}ª geração`);
 L.push(`Jogador: ${S.jogador||'-'}${S.presa?' · Presa: '+S.presa:''}`);
 L.push(`Conceito: ${S.conceito||'-'} · Natureza: ${S.nat||'-'} · Comportamento: ${S.com||'-'}`);if(arq(S.nat))L.push('Recupera Força de Vontade: '+arq(S.nat)[2]);
 L.push('','ATRIBUTOS');Object.values(ATTR).forEach(g=>L.push(g.n+': '+g.t.map(t=>`${t[1]} ${attrVal(t[0])}`).join(', ')));
 L.push('','HABILIDADES');Object.values(HAB).forEach(g=>{const a=g.t.filter(t=>habVal(t[0])).map(t=>`${t[1]} ${habVal(t[0])}`);L.push(g.n+': '+(a.join(', ')||'-'))});
 const sp=specs().filter(s=>S.esp[s[0]]).map(s=>`${s[1]} (${S.esp[s[0]]})`);if(sp.length)L.push('Especializações: '+sp.join(', '));
 L.push('','VANTAGENS');L.push('Disciplinas: '+(discs().filter(d=>discVal(d)).map(d=>`${DISC[d][0]} ${discVal(d)}`).join(', ')||'-'));
 L.push('Antecedentes: '+(ANT.filter(a=>antVal(a[0])).map(a=>`${a[1]} ${antVal(a[0])}`).join(', ')||'-'));
 L.push('Virtudes: '+VIR.map(x=>`${x[1]} ${virVal(x[0])}`).join(', '));
 L.push(`Humanidade ${hum()} · Força de Vontade ${fdv()} · Sangue ${S.sangue||'-'} de ${GEN[geracao()][0]} (gasta ${GEN[geracao()][1]} por turno)`);
 if(c)L.push('Fraqueza: '+c[4]);
 L.push(...textoEq());const qa=hqList(S);if(qa.length){L.push('','HISTÓRIA');qa.forEach(([q,a])=>L.push(`${q}\n  ${a}`))}
 return L.join('\n')}
R.fic=()=>{const is=issues();
return `${head('Ficha pronta',pill(is.length?(is.length===1?'1 pendência':is.length+' pendências'):'Tudo certo',is.length?1:0))}
${is.length?`<details class="isd"${is.length<=4||matchMedia('(min-width:901px)').matches?' open':''}><summary><span class="sa">Ver o que falta</span><span class="sf">Esconder o que falta</span></summary><ul class="issues">${is.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></details>`:'<p class="lead">Todos os pontos foram distribuídos. Esta é a sua ficha, com as paradas de dados já somadas para usar na mesa.</p>'}
${oficial()}
${NPCED?'':equipHTML(false,true)}
${NPCED?'':`<div class="tip"><h3 style="margin-top:0">Pronto para jogar?</h3>${is.length?'<p style="margin:0">Resolva as pendências acima para liberar o modo jogo.</p>':S.campanhaId&&V11&&S.status==='pendente'?'<p style="margin:0">O mestre ainda precisa aprovar esta ficha na campanha. Depois disso, você entra no modo jogo.</p>':S.campanhaId&&V11&&S.status==='trava_pendente'?'<p style="margin:0 0 8px">Pedido enviado. A ficha entra em jogo quando o mestre aprovar.</p><button class="chip" id="travcanc">Cancelar o pedido</button><p id="travmsg" class="mut" role="status" style="margin:6px 0 0"></p>':`<p>No modo jogo a ficha fica travada${S.campanhaId?': depois disso, ela só muda com experiência (XP) ou pelo mestre.':'. Como ela não está em campanha, dá para voltar para a criação quando quiser.'} Você ganha botões de rolagem ao lado de cada característica, os contadores de Sangue, Força de Vontade e Vitalidade, e a ajuda de regras.</p><button class="btn pri" id="travar">${S.campanhaId&&V11?'Concluir e pedir ao mestre':'Concluir e ir para o modo jogo'}</button><p id="travmsg" class="mut" role="status" style="margin:6px 0 0"></p>`}</div>`}
<div class="nav"><button class="btn pri" id="pdf">Salvar ficha em PDF</button><button class="btn" id="copiar">Copiar ficha em texto</button><button class="btn" id="exportar">Exportar (JSON)</button><span id="pdfmsg" class="mut" role="status"></span><span id="cpmsg" class="mut" role="status"></span></div>
<details><summary><span class="sa">Ver a ficha em texto (para WhatsApp ou e-mail)</span><span class="sf">Esconder a ficha em texto</span></summary><pre class="out" id="txt">${esc(texto())}</pre></details>
<h3>Próximos passos</h3><p>Leve a ficha à sessão. O mestre vai jogar com você um prelúdio curto (sua vida, o Abraço, as primeiras noites) usando as respostas do passo anterior. O Senhor (quem te Abraçou) ele combina com você e você anota à mão. Para criar outro personagem, use "Novo personagem" no topo.</p>${navBtns()}`};
function oficial(){const c=clan();const g=geracao();const A=k=>attrVal(k),Hb=k=>habVal(k);
 const sp=k=>S.esp[k]?`<em>${esc(S.esp[k])}</em>`:'';
 const ln=(l,val)=>`<div class="of-f"><u>${l}</u><span>${val?esc(val):''}</span></div>`;
 const row=(n,val,base,spec,max=5)=>`<div class="of-r"><span>${esc(n)}${spec||''}</span>${dots(val,base,max)}</div>`;
 const box=(n,max,cls='')=>`<span class="box ${cls}">${Array.from({length:max},(_,i)=>`<i class="${i<n?'f':''}"></i>`).join('')}</span>`;
 const ds=discs().filter(d=>discVal(d));
 const pd=(n,f,note='')=>`<tr><td>${n}</td><td>${f}</td><td>${note}</td></tr>`;
 return `<article class="of" aria-label="Ficha de personagem">
<header class="of-h"><b>Vampiro: A Máscara</b><span>3ª edição · ficha de personagem (feita por fãs)</span></header>
<div class="of-hd">${ln('Nome',S.nome)}${ln('Natureza',S.nat)}${ln('Clã',c?c[1]:'')}${ln('Jogador',S.jogador)}${ln('Comportamento',S.com)}${ln('Geração',g+'ª')}${ln('Crônica',cronica())}${ln('Conceito',S.conceito)}${ln('Senhor','')}</div>
<h4 class="of-t">Atributos</h4>
<div class="of-3">${Object.values(ATTR).map(x=>`<div><h5>${x.n}</h5>${x.t.map(t=>row(t[1],A(t[0]),A(t[0])-v(S.b.attr,t[0]),sp('a'+t[0]))).join('')}</div>`).join('')}</div>
<h4 class="of-t">Habilidades</h4>
<div class="of-3">${Object.values(HAB).map(x=>`<div><h5>${x.n}</h5>${x.t.map(t=>row(t[1],Hb(t[0]),v(S.hab,t[0]),sp('h'+t[0]))).join('')}</div>`).join('')}</div>
<h4 class="of-t">Vantagens</h4>
<div class="of-3"><div><h5>Disciplinas</h5>${ds.length?ds.map(d=>`${row(DISC[d][0],discVal(d),v(S.disc,d))}<ul class="of-p">${DISC[d][2].slice(0,discVal(d)).map(p=>`<li>${p}</li>`).join('')}${discVal(d)>3?'<li>Níveis 4 e 5: ver livro, cap. 4.</li>':''}</ul>`).join(''):'<p class="of-n">Nenhuma ainda.</p>'}</div>
<div><h5>Antecedentes</h5>${ANT.filter(a=>antVal(a[0])).map(a=>`${row(a[1],antVal(a[0]),v(S.antec,a[0]))}<p class="of-n">${FUN[a[0]][antVal(a[0])]}</p>`).join('')||'<p class="of-n">Nenhum.</p>'}</div>
<div><h5>Virtudes</h5>${VIR.map(x=>`${row(x[1],virVal(x[0]),virVal(x[0])-v(S.b.virt,x[0]))}<p class="of-n">${['Rola para não perder Humanidade (dif. 8).','Rola para resistir ao frenesi.','Rola para não fugir do fogo e do sol.'][VIR.indexOf(x)]}</p>`).join('')}</div></div>
<div class="of-3 of-low">
<div><h5>Humanidade ${hum()}</h5>${dots(hum(),virVal('cons')+virVal('auto'),10)}<p class="of-n">Abaixo de 7 você parece menos humano. Em 0, a Besta vence.</p>
<h5>Força de Vontade ${fdv()}</h5>${dots(fdv(),virVal('cor'),10)}${box(fdv(),10,'sq')}<p class="of-n">Gaste 1 para um sucesso automático (antes de rolar) ou para resistir a um impulso por um turno.${arq(S.nat)?' Recupera: '+esc(arq(S.nat)[2]):''}</p></div>
<div><h5>Pontos de sangue ${S.sangue||0} de ${GEN[g][0]}</h5>${box(S.sangue,GEN[g][0],'sq')}<p class="of-n">Gasta até ${GEN[g][1]} por turno. Perde 1 ao acordar. Cada ponto: cura 1 nível de dano, ou +1 em Força, Destreza ou Vigor até o fim da cena, ou ativa uma Disciplina.</p>
<h5>Fraqueza</h5><p class="of-n">${c?c[4]:'Escolha um clã.'}${S.presa?' Presa: '+esc(S.presa)+'.':''}</p></div>
<div><h5>Vitalidade</h5>${[['Escoriado',''],['Machucado','−1'],['Ferido','−1'],['Ferido gravemente','−2'],['Espancado','−2'],['Aleijado','−5'],['Incapacitado','']].map(x=>`<div class="of-r"><span>${x[0]}</span><span class="pen">${x[1]}</span>${box(0,1,'sq')}</div>`).join('')}<p class="of-n">O número é quantos dados você perde em toda rolagem.</p>
<h5>Experiência</h5><div class="of-f"><span></span></div></div></div>
<h4 class="of-t">Paradas prontas <small>dificuldade 6, salvo aviso · cada 1 cancela um sucesso</small></h4>
<div class="scroll"><table class="of-tb"><thead><tr><th>Para fazer</th><th>Role</th><th>Conta</th></tr></thead><tbody>
${paradas().map(r=>pd(...r)).join('')}
</tbody></table></div>
${hqList(S).length?`<h4 class="of-t">História</h4><div class="of-hist">${hqList(S).map(([q,a])=>`<p><b>${esc(q)}</b><br>${esc(a)}</p>`).join('')}</div>`:''}
<div class="of-2"><div><h5>Qualidades e defeitos</h5><div class="of-f"><span></span></div><div class="of-f"><span></span></div></div><div><h5>Pertences e refúgio</h5><div class="of-f"><span></span></div><div class="of-f"><span></span></div></div></div>
<p class="legend">Preto: pontos normais. Vermelho: pontos de bônus. Linhas em branco: preencha com o mestre.</p>
</article>`}
function sheet(){const c=clan();const g=geracao();const row=(n,val,base,max=5)=>`<div class="row"><span>${esc(n)}</span>${dots(val,base,max)}</div>`;
 const box=(n,max)=>`<span class="box">${Array.from({length:max},(_,i)=>`<i class="${i<n?'f':''}"></i>`).join('')}</span>`;
 return `<div class="sheet-x"><b>Sua ficha</b><button id="fechar">Fechar</button></div><h2>${esc(S.nome)||'Seu vampiro'}</h2>
<div class="who"><span><u>Jogador</u>${esc(S.jogador)}</span><span><u>Clã</u>${c?c[1]:''}</span><span><u>Natureza</u>${esc(S.nat)}</span><span><u>Comportamento</u>${esc(S.com)}</span><span><u>Geração</u>${g}ª</span><span><u>Conceito</u>${esc(S.conceito)}</span><span><u>Crônica</u>${esc(cronica())}</span></div>
<h4>Atributos</h4><div class="cols">${Object.values(ATTR).map(x=>`<div><h5>${x.n}</h5>${x.t.map(t=>row(t[1],attrVal(t[0]),attrVal(t[0])-v(S.b.attr,t[0]))).join('')}</div>`).join('')}</div>
<h4>Habilidades</h4><div class="cols">${Object.values(HAB).map(x=>`<div><h5>${x.n}</h5>${x.t.map(t=>row(t[1],habVal(t[0]),v(S.hab,t[0]))).join('')}</div>`).join('')}</div>
<h4>Vantagens</h4><div class="cols"><div><h5>Disciplinas</h5>${discs().filter(d=>discVal(d)||c[3]!=='*').map(d=>row(DISC[d][0],discVal(d),v(S.disc,d))).join('')||'<small>—</small>'}</div>
<div><h5>Antecedentes</h5>${ANT.filter(a=>antVal(a[0])).map(a=>row(a[1],antVal(a[0]),v(S.antec,a[0]))).join('')||'<small>—</small>'}</div>
<div><h5>Virtudes</h5>${VIR.map(x=>row(x[1],virVal(x[0]),virVal(x[0])-v(S.b.virt,x[0]))).join('')}</div></div>
<div class="cols" style="margin-top:6px"><div><h5>Humanidade ${hum()}</h5>${dots(hum(),virVal('cons')+virVal('auto'),10)}<h5>Força de Vontade ${fdv()}</h5>${dots(fdv(),virVal('cor'),10)}</div>
<div><h5>Sangue ${S.sangue||0} / ${GEN[g][0]}</h5>${box(S.sangue,GEN[g][0])}<h5>Gasta por turno</h5><small>${GEN[g][1]===1?'1 ponto':GEN[g][1]+' pontos'}</small></div>
<div><h5>Vitalidade</h5>${[['Escoriado',''],['Machucado','−1'],['Ferido','−1'],['Ferido gravemente','−2'],['Espancado','−2'],['Aleijado','−5'],['Incapacitado','']].map(x=>`<div class="row"><span>${x[0]} ${x[1]}</span>${box(0,1)}</div>`).join('')}</div></div>
${c?`<h4>Fraqueza</h4><p style="font-size:14px;margin:0">${c[4]}${S.presa?' Presa: '+esc(S.presa)+'.':''}</p>`:''}
<p class="legend">Preto: pontos normais. Vermelho: pontos de bônus.</p>`}

function paradas(){const A=attrVal,Hb=habVal,par=(a,h)=>A(a)+Hb(h);const fort=discVal('for'),pot=discVal('pot'),rap=discVal('rap');const dd=n=>n===1?'1 dado':n+' dados';
 const r=[['Iniciativa','1d10 + '+(A('des')+A('rac')),'Destreza + Raciocínio, soma ao dado'],
 ['Soco',dd(par('des','bri')),'Destreza + Briga. Dano contusivo: '+dd(A('for'))+(pot?` + ${pot} ${pot===1?'sucesso':'sucessos'} de Potência`:'')],
 ['Mordida',dd(par('des','bri')),'Destreza + Briga, só depois de agarrar. Dano agravado: '+dd(A('for')+1)+(pot?` + ${pot} ${pot===1?'sucesso':'sucessos'} de Potência`:'')],
 ['Faca, taco',dd(par('des','bra')),'Destreza + Armas Brancas. Dano letal ou contusão: Força + arma + sucessos além do 1º'],
 ['Tiro',dd(par('des','fog')),'Destreza + Armas de Fogo. Dano: o da arma + sucessos além do 1º (sem Força)'],
 ['Desviar',dd(par('des','esq')),'Destreza + Esquiva'],
 ['Absorver dano',dd(A('vig')+fort),'Vigor'+(fort?' + Fortitude (inclusive fogo e sol)':'; fogo e sol não dá para absorver')],
 ['Notar perigo',dd(par('per','pro')),'Percepção + Prontidão'],
 ['Caçar (por hora)',dd(A('per'))+(antVal('reb')?` + ${antVal('reb')}`:''),'Percepção'+(antVal('reb')?' + Rebanho':'')+'; dificuldade depende do bairro'],
 ['Enganar',dd(par('man','lab')),'Manipulação + Lábia'],
 ['Perceber mentira',dd(par('per','emp')),'Percepção + Empatia'],
 ['Andar sem ser visto',dd(par('des','fur')),'Destreza + Furtividade'],
 ['Investigar',dd(par('per','inv')),'Percepção + Investigação'],
 ['Resistir ao frenesi',dd(Math.min(virVal('auto'),hum())),'Autocontrole (nunca mais dados que a Humanidade); 5 sucessos somados'+(S.cla==='bru'?'; Brujah: +2 na dificuldade':'')],
 ['Encarar fogo ou sol',dd(Math.min(virVal('cor'),hum())),'Coragem (nunca mais dados que a Humanidade); 5 sucessos somados'],
 ['Depois de um pecado',dd(Math.min(virVal('cons'),hum())),'Consciência, dificuldade 8 (nunca mais dados que a Humanidade)']];
 if(rap)r.push(['Rapidez','+'+dd(rap),'Em testes de Destreza; gaste sangue para ações extras']);
 return r}
function buildPdf(J){const doc=new J({unit:'mm',format:'a4'});const W=210,M=12,CW=W-2*M;
 const RED=[109,15,29],INK=[29,20,22],GR=[107,90,85],BR=[193,31,54],LN=[185,167,157];
 const col=(c,f)=>{doc.setTextColor(...c);if(f)doc.setFillColor(...c)};
 const font=(st,sz,f='helvetica')=>{doc.setFont(f,st);doc.setFontSize(sz)};
 const clean=t=>String(t??'').replace(/−/g,'-').replace(/[“”]/g,'"').replace(/…/g,'...');
 const T=(t,x,y,o)=>doc.text(clean(t),x,y,o);
 const c=clan(),g=geracao();
 const title=(t,y)=>{font('bold',13,'times');col(RED);const w=doc.getTextWidth(t);T(t,W/2,y,{align:'center'});doc.setDrawColor(...RED);doc.setLineWidth(.5);doc.line(M,y-1.3,W/2-w/2-3,y-1.3);doc.line(W/2+w/2+3,y-1.3,W-M,y-1.3)};
 const dts=(x,y,val,base,max=5,r=1.25,sp=3.4)=>{doc.setLineWidth(.25);for(let i=1;i<=max;i++){const cx=x+(i-1)*sp;if(i<=base){doc.setDrawColor(...INK);doc.setFillColor(...INK);doc.circle(cx,y,r,'FD')}else if(i<=val){doc.setDrawColor(...BR);doc.setFillColor(...BR);doc.circle(cx,y,r,'FD')}else{doc.setDrawColor(...GR);doc.circle(cx,y,r,'S')}}};
 const sqs=(x,y,n,max,per=10,s=3.2)=>{doc.setLineWidth(.25);for(let i=0;i<max;i++){const cx=x+(i%per)*(s+.6),cy=y+Math.floor(i/per)*(s+.8);if(i<n){doc.setFillColor(...BR);doc.setDrawColor(...BR);doc.rect(cx,cy,s,s,'FD')}else{doc.setDrawColor(...GR);doc.rect(cx,cy,s,s,'S')}}};
 const row=(x,y,w,name,val,base,spec,max=5)=>{font('normal',9.5);col(INK);T(name,x,y);if(spec){const nw=doc.getTextWidth(clean(name));font('italic',7.5);col(BR);const room=w-nw-max*3.4-3;let s=clean(spec);while(s.length>2&&doc.getTextWidth(' ('+s+')')>room)s=s.slice(0,-2)+'…';T(' ('+s+')',x+nw,y)}dts(x+w-(max-1)*3.4-1.3,y-1.1,val,base,max);doc.setDrawColor(...LN);doc.setLineWidth(.1);doc.setLineDashPattern([.4,.6],0);doc.line(x,y+1.3,x+w,y+1.3);doc.setLineDashPattern([],0)};
 const field=(x,y,w,l,v)=>{font('normal',7.5);col(GR);T(l,x,y);const lw=doc.getTextWidth(l)+2;font('bold',10);col(INK);let s=clean(v);while(s&&doc.getTextWidth(s)>w-lw)s=s.slice(0,-1);T(s,x+lw,y);doc.setDrawColor(...LN);doc.setLineWidth(.2);doc.line(x,y+1.2,x+w,y+1.2)};
 const h5=(t,x,w,y)=>{font('bold',10);col(RED);T(t,x+w/2,y,{align:'center'})};
 const C3=(CW-12)/3,cx=i=>M+i*(C3+6);
 const wrap=(t,x,y,w,sz=8,st='normal',cl=GR,lh=3.4)=>{font(st,sz);col(cl);const ls=doc.splitTextToSize(clean(t),w);ls.forEach((l,i)=>T(l,x,y+i*lh));return y+ls.length*lh};
 // página 1
 font('bold',24,'times');col(RED);T('Vampiro: A Máscara',W/2,18,{align:'center'});
 font('normal',9);col(GR);T('3ª edição · ficha de personagem feita por fãs',W/2,23,{align:'center'});
 const hd=[['Nome',S.nome],['Natureza',S.nat],['Clã',c?c[1]:''],['Jogador',S.jogador],['Comportamento',S.com],['Geração',g+'ª'],['Crônica',cronica()],['Conceito',S.conceito],['Senhor','']];
 hd.forEach((f,i)=>field(cx(i%3),31+Math.floor(i/3)*7,C3,f[0],f[1]));
 let y=54;title('Atributos',y);
 Object.values(ATTR).forEach((gr,i)=>{h5(gr.n,cx(i),C3,y+6);gr.t.forEach((t,j)=>row(cx(i),y+12+j*5.6,C3,t[1],attrVal(t[0]),attrVal(t[0])-v(S.b.attr,t[0]),S.esp['a'+t[0]]))});
 y=87;title('Habilidades',y);
 Object.values(HAB).forEach((gr,i)=>{h5(gr.n,cx(i),C3,y+6);gr.t.forEach((t,j)=>row(cx(i),y+12+j*5.3,C3,t[1],habVal(t[0]),v(S.hab,t[0]),S.esp['h'+t[0]]))});
 y=156;title('Vantagens',y);
 h5('Disciplinas',cx(0),C3,y+6);h5('Antecedentes',cx(1),C3,y+6);h5('Virtudes',cx(2),C3,y+6);
 const ds=discs().filter(d=>discVal(d));const an=ANT.filter(a=>antVal(a[0]));
 for(let j=0;j<6;j++){const yy=y+12+j*5.6;
  if(ds[j])row(cx(0),yy,C3,DISC[ds[j]][0],discVal(ds[j]),v(S.disc,ds[j]));else{doc.setDrawColor(...LN);doc.setLineWidth(.1);doc.line(cx(0),yy+1.3,cx(0)+C3,yy+1.3)}
  if(an[j])row(cx(1),yy,C3,an[j][1],antVal(an[j][0]),v(S.antec,an[j][0]));else{doc.setDrawColor(...LN);doc.setLineWidth(.1);doc.line(cx(1),yy+1.3,cx(1)+C3,yy+1.3)}}
 VIR.forEach((x,j)=>row(cx(2),y+12+j*11.2,C3,x[1],virVal(x[0]),virVal(x[0])-v(S.b.virt,x[0])));
 y=203;doc.setDrawColor(...RED);doc.setLineWidth(.5);doc.line(M,y,W-M,y);
 h5('Humanidade '+hum(),cx(0),C3,y+6);dts(cx(0)+C3/2-15.3,y+10,hum(),virVal('cons')+virVal('auto'),10,1.25,3.4);
 h5('Força de Vontade '+fdv(),cx(0),C3,y+19);dts(cx(0)+C3/2-15.3,y+23,fdv(),virVal('cor'),10,1.25,3.4);sqs(cx(0)+C3/2-16.9,y+26.5,0,10,10,2.8);
 wrap('Gaste 1 ponto de Força de Vontade para ganhar 1 sucesso automático (antes de rolar) ou resistir a um impulso por um turno.',cx(0),y+35,C3,7.5);
 h5(`Pontos de sangue ${S.sangue||0} de ${GEN[g][0]}`,cx(1),C3,y+6);sqs(cx(1)+C3/2-18.8,y+8.5,S.sangue,GEN[g][0],10,3.2);
 let yy=wrap(`Gasta até ${GEN[g][1]} por turno. Perde 1 ao acordar. Cada ponto cura 1 nível de dano, dá +1 em Força, Destreza ou Vigor até o fim da cena, ou ativa uma Disciplina.`,cx(1),y+(GEN[g][0]>10?20:16.5),C3,7.5);
 h5('Fraqueza',cx(1),C3,yy+4);wrap((c?c[4]:'')+(S.presa?' Presa: '+S.presa+'.':''),cx(1),yy+8.5,C3,8,'normal',INK);
 h5('Vitalidade',cx(2),C3,y+6);[['Escoriado',''],['Machucado','-1'],['Ferido','-1'],['Ferido gravemente','-2'],['Espancado','-2'],['Aleijado','-5'],['Incapacitado','']].forEach((x,j)=>{const ry=y+12+j*5;font('normal',9);col(INK);T(x[0],cx(2),ry);font('bold',9);col(RED);T(x[1],cx(2)+C3-7,ry,{align:'right'});doc.setDrawColor(...GR);doc.setLineWidth(.25);doc.rect(cx(2)+C3-4,ry-2.8,3.2,3.2,'S')});
 wrap('O número é quantos dados você perde em toda rolagem.',cx(2),y+48,C3,7.5);
 y=262;doc.setDrawColor(...RED);doc.setLineWidth(.5);doc.line(M,y,W-M,y);
 h5('Qualidades e defeitos',cx(0),C3,y+6);h5('Pertences e refúgio',cx(1),C3,y+6);h5('Experiência',cx(2),C3,y+6);
 for(let i=0;i<3;i++)for(let j=0;j<2;j++){doc.setDrawColor(...LN);doc.setLineWidth(.2);doc.line(cx(i),y+13+j*6.5,cx(i)+C3,y+13+j*6.5)}
 font('normal',7.5);col(GR);T('Bolinhas pretas: pontos normais. Vermelhas: pontos de bônus. Linhas em branco: preencha com o mestre.',W/2,285.6,{align:'center'});
 // página 2
 doc.addPage();y=18;const ensure=h=>{if(y+h>280){doc.addPage();y=18}};
 font('bold',18,'times');col(RED);T((S.nome||'Seu vampiro')+' · guia de mesa',W/2,y,{align:'center'});y+=10;
 if(S.conceito||arq(S.nat)){title('Personalidade',y);y+=7;if(S.conceito)y=wrap('Conceito: '+S.conceito,M,y,CW,9.5,'normal',INK,4.2);if(S.nat)y=wrap('Natureza: '+S.nat+(arq(S.nat)?'. Recupera Força de Vontade: '+arq(S.nat)[2]:''),M,y,CW,9.5,'normal',INK,4.2);if(S.com)y=wrap('Comportamento: '+S.com+(arq(S.com)?' ('+arq(S.com)[1]+')':''),M,y,CW,9.5,'normal',INK,4.2);y+=7}
 title('Paradas prontas',y);font('normal',8);col(GR);T('Dificuldade 6, salvo aviso. Cada dado com 6 ou mais é um sucesso; cada 1 cancela um sucesso.',W/2,y+5,{align:'center'});y+=11;
 font('bold',9);col(RED);T('Para fazer',M,y);T('Role',M+48,y);T('Conta',M+78,y);doc.setDrawColor(...RED);doc.setLineWidth(.4);doc.line(M,y+1.5,W-M,y+1.5);y+=6;
 paradas().forEach(r=>{font('normal',8.5);const ls=doc.splitTextToSize(clean(r[2]),CW-78);const h=Math.max(1,ls.length)*3.8+2.2;ensure(h);col(INK);T(r[0],M,y);font('bold',9.5);T(r[1],M+48,y);font('normal',8.5);col(GR);ls.forEach((l,i)=>T(l,M+78,y+i*3.8));doc.setDrawColor(...LN);doc.setLineWidth(.15);doc.line(M,y+h-3.2,W-M,y+h-3.2);y+=h});
 if(ds.length){y+=6;ensure(14);title('Seus poderes',y);y+=7;ds.forEach(d=>{const n=discVal(d);ensure(12);font('bold',10);col(INK);T(`${DISC[d][0]} ${n}`,M,y);const dw=doc.getTextWidth(`${DISC[d][0]} ${n}`);font('normal',8.5);col(GR);T(clean(DISC[d][1]),M+dw+2.5,y);y+=4.2;
  DISC[d][2].slice(0,Math.min(n,3)).forEach((p,i)=>{ensure(5);y=wrap(`Nível ${i+1}. ${p}`,M+4,y,CW-4,8.5,'normal',INK,3.8)+.8});if(n>3){y=wrap('Níveis 4 e 5: ver livro, cap. 4.',M+4,y,CW-4,8.5,'italic',GR,3.8)}y+=2.5})}
 if(an.length){y+=4;ensure(14);title('Seus antecedentes',y);y+=7;an.forEach(a=>{ensure(6);font('bold',9.5);col(INK);T(`${a[1]} ${antVal(a[0])}:`,M,y);const w0=doc.getTextWidth(`${a[1]} ${antVal(a[0])}: `);y=wrap(FUN[a[0]][antVal(a[0])]+' '+a[2],M+w0,y,CW-w0,8.5,'normal',GR,3.8)+1.5})}
 const eqs=eqL();if(eqs.length){y+=4;ensure(14);title('Equipamentos',y);y+=7;eqs.forEach(e=>{ensure(6);font('bold',9.5);col(INK);T(clean(e.nome),M,y);y+=4.2;const r=eqResumo(e).join(' · ');if(r)y=wrap(r,M+4,y,CW-4,8.5,'normal',GR,3.8);if(e.nota)y=wrap(e.nota,M+4,y,CW-4,8.5,'italic',GR,3.8);y+=1.5})}
 const qa=hqList(S);
 if(qa.length){y+=4;ensure(14);title('História',y);y+=7;qa.forEach(([q,a])=>{ensure(10);y=wrap(q,M,y,CW,9,'bold',INK,4)+.3;y=wrap(a,M,y,CW,9,'normal',GR,4)+2.5})}
 const n=doc.getNumberOfPages();for(let i=1;i<=n;i++){doc.setPage(i);font('normal',6.5);col(GR);
  T('Material de fã, não oficial (Dark Pack). Portions of the materials are the copyrights and trademarks of Paradox Interactive AB,',M,288.5);
  T('and are used with permission. All rights reserved. For more information please visit worldofdarkness.com.',M,291.5);
  font('normal',7.5);T(`${i} de ${n}`,W-M,291.5,{align:'right'})}
 return doc}
function loadLib(){return window.jspdf?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='vendor/jspdf-2.5.1.umd.min.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)})}
async function salvarPdf(b){const m=document.getElementById('pdfmsg');const say=t=>{if(m)m.textContent=t};
 try{b.disabled=true;say('Montando o PDF…');
  await loadLib();
  const doc=buildPdf(window.jspdf.jsPDF);
   try{doc.setProperties({title:'Ficha '+(S.nome||''),subject:'Ficha de Vampiro: A Máscara 3ª edição',creator:'Criação de Vampiro (ferramenta de fã)',keywords:'VTMJSON:'+b64(JSON.stringify({formato:'ficha-vampiro-v3',versao:1,ficha:exportavel(S)}))})}catch(e){}
  const nome=(S.nome||'personagem').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^\w -]+/g,'').trim()||'personagem';
  doc.save(`Ficha ${nome}.pdf`);
  say('PDF salvo. Abra o arquivo e imprima.')}
 catch(e){say('Não deu para gerar o PDF. Confira a internet e tente de novo.')}
 finally{b.disabled=false}}
function render(){if(!GM){const x=document.getElementById('nresf');x&&x.remove()}requestAnimationFrame(()=>{try{arrows()}catch(e){}try{const h=document.querySelector('.stage .sh');if(h)document.documentElement.style.setProperty('--shh',h.offsetHeight+'px')}catch(e){}});
 document.body.classList.toggle('gm',!!GM);document.body.classList.toggle('home',!!HOME&&!GM);document.body.classList.toggle('anon',!USER);document.body.classList.toggle('jogo',!GM&&!HOME&&!!S.travada&&!NPCED);document.body.classList.toggle('npced',!!NPCED);if(!(S.travada&&!GM&&!HOME&&JG.tab==='ficha'))document.body.classList.remove('rol-open');document.body.classList.toggle('compacto',!HOME&&(!!GM||!!S.travada&&!NPCED||STEPS[S.step][0]!=='ini'));pedBar();if(!GM&&!HOME&&!NPCED&&USER&&!S.travada&&S.status==='trava_pendente')HOME={pronto:true,papel:'jogador'};try{ligarMesaJ();ligarMestre()}catch(e){}if(GM)return renderGM();if(HOME)return renderHome();if(S.travada&&!NPCED)return renderJogo();
 htitle();{const sr=document.getElementById('srst'),t=`Passo ${S.step+1} de ${STEPS.length}: ${STEPS[S.step][1]}`;if(sr&&sr.textContent!==t)sr.textContent=t}
 document.getElementById('steps').innerHTML=STEPS.map((s,i)=>`<button class="${S.step===i?'on':''}" data-go="${i}"${S.step===i?' aria-current="step"':''}><i class="${stepState(s[0])}"></i>${s[1]}</button>`).join('');
 document.getElementById('stage').innerHTML=(NPCED?npcBanner():'')+(BDEV?`<p class="cok" role="status">Com essa mudança, ${BDEV===1?'1 ponto de bônus voltou':BDEV+' pontos de bônus voltaram'} para você gastar de novo: o valor tinha passado do máximo.</p>`:'')+R[STEPS[S.step][0]]();BDEV=0;
 document.getElementById('sheet').innerHTML=sheet();
 document.querySelector('main').classList.toggle('wide',STEPS[S.step][0]==='fic');document.querySelector('main').classList.toggle('narrow',['ini','dis'].includes(STEPS[S.step][0]));
 const i=S.step,fic=STEPS[i][0]==='fic';
 const lab=(t,n)=>`<span>${t}</span><small>${n}</small>`;
 document.getElementById('mbar').innerHTML=`${i>0?`<button class="btn" data-go="${i-1}" aria-label="Voltar para ${STEPS[i-1][1]}">${lab('‹ Voltar',STEPS[i-1][1])}</button>`:'<span></span>'}${fic?'<span></span>':`<button class="btn ficha" data-ficha="1">${lab('Ver ficha','sua ficha')}</button>`}${i<STEPS.length-1?`<button class="btn pri" data-go="${i+1}" aria-label="Próximo: ${STEPS[i+1][1]}">${lab('Próximo ›',STEPS[i+1][1])}</button>`:'<span></span>'}<div class="stp">Passo ${i+1} de ${STEPS.length}: ${STEPS[i][1]}</div>`;
 document.getElementById('prog').textContent=`Passo ${i+1} de ${STEPS.length}`;document.getElementById('pbar').style.width=(100*i/(STEPS.length-1))+'%';
 requestAnimationFrame(()=>{const a=document.querySelector('#steps .on');if(a){const n=document.getElementById('steps');n.scrollLeft=a.offsetLeft-n.clientWidth/2+a.offsetWidth/2}arrows()});
 document.getElementById('roster').innerHTML=Object.values(db.list).map(p=>`<option value="${esc(p.id)}" ${p.id===S.id?'selected':''}>${esc(p.nome||'Sem nome')}</option>`).join('');}
function soft(){document.getElementById('sheet').innerHTML=sheet();document.querySelectorAll('#steps i').forEach((el,i)=>el.className=stepState(STEPS[i][0]));save();
 const t=document.getElementById('txt');if(t)t.textContent=texto();}
function ajustaBonus(){if(!S.b||S.travada)return 0;let dev=0;const B=S.b;
 const cap=(cat,base,max)=>{for(const k of Object.keys(B[cat]||{})){const exc=base(k)+B[cat][k]-max(k);if(exc>0){const n=Math.min(exc,B[cat][k]);B[cat][k]-=n;dev+=n*{attr:5,hab:2,disc:7,antec:1,virt:2}[cat];if(!B[cat][k])delete B[cat][k]}}};
 cap('attr',k=>k==='apa'&&nos()?0:1+v(S.attr,k),k=>k==='apa'&&nos()?0:5);cap('hab',k=>v(S.hab,k),()=>5);cap('disc',k=>v(S.disc,k),()=>5);cap('antec',k=>v(S.antec,k),()=>5);cap('virt',k=>1+v(S.virt,k),()=>5);
 const hb=virB('cons')+virB('auto'),fb=virB('cor');
 if(B.hum>0&&hb+B.hum>10){const n=Math.min(B.hum,hb+B.hum-10);B.hum-=n;dev+=n}
 if(B.fdv>0&&fb+B.fdv>10){const n=Math.min(B.fdv,fb+B.fdv-10);B.fdv-=n;dev+=n}
 return dev}
let BDEV=0;function change(fn){fn();const d=ajustaBonus();if(d)BDEV=d;save();render()}
function go(i){document.body.classList.remove('sheet-open');S.step=+i;save();render();const st=document.getElementById('stage');const bh=document.getElementById('topbar').offsetHeight;if(st.getBoundingClientRect().top<bh)window.scrollTo({top:st.getBoundingClientRect().top+scrollY-bh-8})}
function swap(arr,g,val,P){const i=P.indexOf(+val),j=arr.indexOf(g);const o=arr[i];arr[i]=g;arr[j]=o}
let arqT='nat',arqBack=null;
function drawArq(){const f=(document.getElementById('arqf').value||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
 const nm=arqT==='nat'?'Natureza':'Comportamento';
 document.querySelectorAll('[data-arqt]').forEach(x=>x.classList.toggle('on',x.dataset.arqt===arqT));
 const L=ARQ.filter(a=>!f||a.join(' ').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').includes(f));
 document.getElementById('arql').innerHTML=L.map(a=>`<div class="acard ${S[arqT]===a[0]?'on':''}"><b>${a[0]}</b>${S.nat===a[0]?'<span class="tg">Sua Natureza</span>':''}${S.com===a[0]?'<span class="tg">Seu Comportamento</span>':''}<p>${a[1]}</p><p class="wp">Recupera Força de Vontade: ${a[2]}</p><button class="btn ${S[arqT]===a[0]?'':'pri'}" data-arqp="${esc(a[0])}">${S[arqT]===a[0]?'Escolhido':'Usar como '+nm}</button></div>`).join('')||'<p class="mut">Nenhum arquétipo com essa palavra.</p>'}
function openArq(t){arqT=t;arqBack=document.activeElement;const m=document.getElementById('arqm');m.hidden=false;document.body.classList.add('modal-open');document.getElementById('arqf').value='';drawArq();document.getElementById('arql').scrollTop=0;document.getElementById('arqx').focus()}
function closeArq(){document.getElementById('arqm').hidden=true;document.body.classList.remove('modal-open');arqBack&&arqBack.focus&&arqBack.focus()}
function pickArq(n){S[arqT]=n;save();render();closeArq();const el=document.getElementById(arqT==='nat'?'s-nat':'s-com');if(el){el.scrollIntoView({block:'center'});el.focus()}}
document.getElementById('arqm').addEventListener('click',e=>{if(e.target.id==='arqm')closeArq()});
/* ===== Rolagem de dados =====
   Aleatoriedade: crypto.getRandomValues (gerador criptográfico do navegador) com amostragem por rejeição,
   para que cada face do d10 tenha exatamente a mesma chance (sem o viés do "valor % 10").
   Os números vêm em lotes de 256 para ficar rápido mesmo em rolagens grandes. */
const RNG=(()=>{const buf=new Uint32Array(256);let i=buf.length;const LIM=4294967296-(4294967296%10);
 const next=()=>{if(i>=buf.length){crypto.getRandomValues(buf);i=0}return buf[i++]};
 return{d10(){let x;do{x=next()}while(x>=LIM);return x%10+1}}})();
function rollPool(n,dif,spec){const dados=[],extras=[];for(let k=0;k<n;k++)dados.push(RNG.d10());
 if(spec){let t=dados.filter(x=>x===10).length;while(t>0&&extras.length<50){const x=RNG.d10();extras.push(x);t--;if(x===10)t++}}
 const suc=dados.filter(x=>x>=dif).length+extras.filter(x=>x>=dif).length,uns=dados.filter(x=>x===1).length;return{dados,extras,suc,uns}}
const CFG=window.ROLAGENS_CONFIG||{};
const SID=(()=>{let v=sessionStorage.getItem('rolagens-sessao');if(!v){v=crypto.randomUUID?crypto.randomUUID():[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('').replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,'$1-$2-$3-$4-$5');sessionStorage.setItem('rolagens-sessao',v)}return v})();
let HIST=[];try{HIST=JSON.parse(sessionStorage.getItem('rolagens-hist'))||[]}catch(e){}
const remoto=()=>!!(CFG.supabaseUrl&&CFG.supabaseAnonKey);
async function rolarServidor(a){if(!remoto())return null;
 const base={p_sessao:SID,p_descricao:a.desc.slice(0,120),p_parada:a.n,p_dificuldade:a.dif,p_especializacao:a.spec,p_forca_vontade:a.fv,p_personagem:(S.nome||'').slice(0,80)||null,p_jogador:(S.jogador||'').slice(0,80)||null,p_ficha:(USER&&S.cloudId)||null};
 const novo=V11?Object.assign({},base,{p_atributo:a.src||null,p_habilidade:a.sec||null,p_mod:a.mod||0,p_pedido:a.pedido||null}):base;
 const chama=async body=>{const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),8000);
  try{const res=await fetch(CFG.supabaseUrl.replace(/\/$/,'')+'/rest/v1/rpc/rolar_dados',{method:'POST',signal:ctl.signal,headers:{'apikey':CFG.supabaseAnonKey,'Authorization':'Bearer '+((SESSAO&&SESSAO.access_token)||CFG.supabaseAnonKey),'Content-Type':'application/json'},body:JSON.stringify(body)});
   const j=await res.json().catch(()=>null);if(!res.ok)return{erro:(j&&j.message)||('erro '+res.status),code:j&&j.code};return j}catch(e){return{erro:'sem conexão'}}finally{clearTimeout(to)}};
 let r=await chama(novo);if(r&&r.code==='PGRST202'&&novo!==base)r=await chama(base);return r}
let DS={src:'attr:des',sec:'hab:bri',dif:6,mod:0,spec:false,fv:false,last:null,pedido:null,err:''};
const QUICK=[['Soco','attr:des','hab:bri',6,'soco'],['Mordida','attr:des','hab:bri',6,'mordida'],['Faca, taco','attr:des','hab:bra',6],['Tiro','attr:des','hab:fog',6],['Desviar','attr:des','hab:esq',6],['Notar perigo','attr:per','hab:pro',6],['Andar sem ser visto','attr:des','hab:fur',6],['Investigar','attr:per','hab:inv',6],['Enganar','attr:man','hab:lab',6],['Perceber mentira','attr:per','hab:emp',6],['Caçar','attr:per','',6],['Absorver dano','attr:vig','disc:for',6],['Resistir ao frenesi','vir:auto','',6],['Encarar fogo ou sol','vir:cor','',6],['Depois de um pecado','vir:cons','',8]];
function srcVal(x){return Math.max(0,srcVal0(x)+(x?eqBonus(x):0)-(x==='attr:des'?eqPen():0))}
function srcVal0(x){if(!x)return 0;const[t,k]=x.split(':');return t==='attr'?attrVal(k):t==='hab'?habVal(k):t==='vir'?Math.min(virVal(k),hum()):t==='disc'?discVal(k):t==='fdv'?fdv():t==='hum'?hum():0}
function srcName(x){if(!x)return '';const[t,k]=x.split(':');if(t==='attr')return Object.values(ATTR).flatMap(g=>g.t).find(a=>a[0]===k)[1];if(t==='hab')return Object.values(HAB).flatMap(g=>g.t).find(a=>a[0]===k)[1];if(t==='vir')return VIR.find(v=>v[0]===k)[1];if(t==='disc')return DISC[k][0];return t==='fdv'?'Força de Vontade':'Humanidade'}
const specKey=x=>{if(!x)return null;const[t,k]=x.split(':');return t==='attr'?'a'+k:t==='hab'?'h'+k:null};
function specOf(){for(const x of [DS.src,DS.sec]){const k=specKey(x);if(k&&srcVal0(x)>=4&&S.esp[k])return S.esp[k]}return ''}
function poolN(){return Math.max(0,srcVal(DS.src)+srcVal(DS.sec)+(+DS.mod)-(danoN()>=7?0:penal()))}
let LOGJ={c:null,l:[],t:0};
async function carregaLogJ(force){const c=S.campanhaId;if(!SB||!USER||!V11||!c)return;if(!force&&LOGJ.c===c&&Date.now()-LOGJ.t<15000)return;LOGJ.t=Date.now();
 let r,g;try{[r,g]=await Promise.all([SB.from('rolagens_sessao').select('id,personagem,descricao,sucessos,resultado,rolado_em,autor').eq('campanha_id',c).order('rolado_em',{ascending:false}).limit(15),SB.rpc('log_mesa',{p_campanha:c})])}catch(e){return}
 if(r.error||S.campanhaId!==c)return;const ev=(g&&!g.error&&g.data||[]).filter(x=>x.tipo!=='teste_respondido').map(x=>({ev:1,descricao:x.texto,rolado_em:x.criado_em}));LOGJ={c,l:[...(r.data||[]),...ev].sort((a,b)=>String(b.rolado_em).localeCompare(String(a.rolado_em))).slice(0,15),t:Date.now()};const el=document.getElementById('jlog');if(el)el.innerHTML=logJHTML()}
function logJHTML(){if(LOGJ.c!==S.campanhaId)return '<li class="mut">Carregando…</li>';return LOGJ.l.map(r=>r.ev?`<li class="mut">${esc(r.descricao||'')} <small>${new Date(r.rolado_em).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</small></li>`:`<li><b>${esc(r.autor==='mestre'?'Mestre':r.personagem||'Jogador')}</b> ${esc(r.descricao||'')}: <b class="${r.resultado==='sucesso'?'ok':'bad'}">${r.resultado==='sucesso'?r.sucessos+' suc.':esc(r.resultado)}</b> <small class="mut">${new Date(r.rolado_em).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</small></li>`).join('')||'<li class="mut">Nada na mesa ainda.</li>'}
document.addEventListener('toggle',e=>{if(e.target.id==='rmaj')JG.ajOpen=e.target.open;if(e.target.id==='rmhist')JG.histOpen=e.target.open;const g=e.target.dataset&&e.target.dataset.gnab;if(g&&GM){GM.nab=GM.nab||{};GM.nab[g]=e.target.open}},true);
setInterval(()=>{if(!document.hidden&&document.getElementById('jlog'))carregaLogJ(true)},60000);
function diceUI(){const el=document.getElementById('dbody')||document.getElementById('dmini');if(!el)return;const mini=el.id==='dmini';const sp=specOf();if(!sp)DS.spec=false;const e=EST();if(e.fdv<1)DS.fv=false;const n=poolN();const P=DS.pedido;const inc=danoN()>=7;
 const o1=`<optgroup label="Atributos">${ATTRL.map(a=>`<option value="attr:${a[0]}">${a[1]} (${attrVal(a[0])})</option>`).join('')}</optgroup><optgroup label="Virtudes e outros">${VIR.map(v=>`<option value="vir:${v[0]}">${v[1]} (${virVal(v[0])})</option>`).join('')}<option value="fdv:x">Força de Vontade (${fdv()})</option><option value="hum:x">Humanidade (${hum()})</option></optgroup>`;
 const o2=`<option value="">Nenhuma</option><optgroup label="Habilidades">${HABL.map(a=>`<option value="hab:${a[0]}">${a[1]} (${habVal(a[0])})</option>`).join('')}</optgroup><optgroup label="Atributos">${ATTRL.map(a=>`<option value="attr:${a[0]}">${a[1]} (${attrVal(a[0])})</option>`).join('')}</optgroup>${discs().filter(d=>discVal(d)&&['for','pot','rap'].includes(d)).map(d=>`<option value="disc:${d}">${DISC[d][0]} (${discVal(d)})</option>`).join('')}`;
 const L=DS.last;const sel=(h,v)=>h.replace(`value="${v}"`,`value="${v}" selected`);const dn=danoN();
 const hs=USER&&V11&&S.cloudId&&HSV.ficha===S.cloudId?HSV.l.map(h=>({res:h.resultado,net:h.sucessos,desc:h.descricao,dados:h.dados||[],extras:h.extras||[],t:h.rolado_em,aud:true})):HIST.filter(h=>!h.f||h.f===S.id);
 if(mini){const opt=(a,b)=>`<option value="${a}">${b}</option>`;el.innerHTML=`<div class="rmh"><h3>Rolar dados</h3><button class="btn rx" id="rolx" aria-label="Fechar o rolador">×</button></div>
${P?`<div class="tip"><b>Teste pedido pelo mestre:</b> ${esc(descTeste(P))}${P.texto?`<br>${esc(P.texto)}`:''}</div>`:''}${DS.err?`<p class="cerro" role="alert">${esc(DS.err)}</p>`:''}
<div class="rmf"><label class="full">Característica<select class="in" id="d-src" ${P?'disabled':''}>${sel(o1,DS.src)}</select></label>
<label class="full">+ Somar com<select class="in" id="d-sec" ${P?'disabled':''}>${sel(o2,DS.sec)}</select></label>
<label>Dificuldade<select class="in" id="d-dif" ${P?'disabled':''}>${[3,4,5,6,7,8,9,10].map(d=>`<option ${d==DS.dif?'selected':''}>${d}</option>`).join('')}</select></label>
<label>Ajuste<select class="in" id="d-mod" ${P?'disabled':''}>${[-3,-2,-1,0,1,2,3].map(d=>`<option value="${d}" ${d==DS.mod?'selected':''}>${d>0?'+'+d:d}</option>`).join('')}</select></label></div>
${sp?`<label class="chk"><input type="checkbox" id="d-spec" ${DS.spec?'checked':''}> Especialização (${esc(sp)})</label>`:''}
${e.fdv>0?`<label class="chk"><input type="checkbox" id="d-fv" ${DS.fv?'checked':''}> +1 sucesso: gasta 1 Força de Vontade (${e.fdv})</label>`:''}
${dn?`<p class="rmd">${inc?'Incapacitado: não rola.':PEN[dn]?`Ferido: −${PEN[dn]} já descontado.`:''}</p>`:''}
<div class="rmb">${P?'<button class="btn" id="d-pedx">Agora não</button>':''}<button class="btn pri" id="d-roll" ${(n<1&&!DS.fv)||inc?'disabled':''}>${P?'Rolar o teste':`Rolar ${n} ${n===1?'dado':'dados'}`} <small>dif. ${DS.dif}</small></button></div>
<div class="rmr" aria-live="polite">${L?`<div class="hd ${L.res==='sucesso'?'ok':L.res==='falha crítica'?'botch':'bad'}">${resTit(L)}</div><div class="dice">${L.dados.map(x=>`<span class="die ${x===1?'one':x>=L.dif?'s':''} ${x===10&&L.spec?'x':''}">${x}</span>`).join('')}${L.extras.map(x=>`<span class="die x ${x>=L.dif?'s':''}">${x}</span>`).join('')}</div><small class="mut">${esc(L.desc)} · ${L.aud?'registrada':'não auditada'}</small>${eqResExtra(L)}`:'<small class="mut">Toque em 🎲 ao lado de qualquer característica para montar a rolagem aqui.</small>'}</div>
<div class="rmscroll">${USER&&V11&&S.campanhaId?'':`<details class="rmaj" id="rmhist"${JG.histOpen?' open':''}><summary>Suas últimas rolagens</summary><ol class="jlog">${hs.slice().sort((a,b)=>String(b.t).localeCompare(String(a.t))).slice(0,8).map(h=>`<li><b class="${h.res==='sucesso'?'ok':'bad'}">${h.res==='sucesso'?h.net+' suc.':esc(h.res)}</b> ${esc(h.desc)} <small class="mut">${new Date(h.t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</small></li>`).join('')||'<li class="mut">Nenhuma ainda.</li>'}</ol></details>`}${USER&&V11&&S.campanhaId?`<h4 class="bh">Na mesa</h4><ol class="jlog" id="jlog">${logJHTML()}</ol>`:''}<details class="rmaj" id="rmaj"${JG.ajOpen?' open':''}><summary>Ajuda</summary><div class="rmajb">${ajudaBox()}</div></details></div>`;carregaLogJ();return}
 el.innerHTML=`${P?`<div class="tip"><b>Teste pedido pelo mestre:</b> ${esc(descTeste(P))}${P.texto?`<br>${esc(P.texto)}`:''}</div>`:''}${DS.err?`<p class="cerro" role="alert">${esc(DS.err)}</p>`:''}<div class="dgrid"><div>
${P?'':'<h3>Monte a rolagem</h3>'}
<div class="dform"><label>Característica<select class="in" id="d-src" ${P?'disabled':''}>${sel(o1,DS.src)}</select></label>
<label>Somar com<select class="in" id="d-sec" ${P?'disabled':''}>${sel(o2,DS.sec)}</select></label>
<label>Dificuldade<select class="in" id="d-dif" ${P?'disabled':''}>${[3,4,5,6,7,8,9,10].map(d=>`<option ${d==DS.dif?'selected':''}>${d}</option>`).join('')}</select></label>
${P?'<span></span>':`<label>Dados extras ou a menos<select class="in" id="d-mod">${[-3,-2,-1,0,1,2,3].map(d=>`<option value="${d}" ${d==DS.mod?'selected':''}>${d>0?'+'+d:d}</option>`).join('')}</select></label>`}
<p class="full ${dn?'':'mut'}" style="margin:0;font-size:14px">${dn?`Ferimentos: ${VITN[dn-1]}${inc?'. Incapacitado não rola.':PEN[dn]?`, −${PEN[dn]} já descontado da parada.`:', sem penalidade.'}`:'Sem ferimentos.'} <button class="linkb" data-jtab="ficha">Ajustar na ficha</button></p>
<label class="chk full"><input type="checkbox" id="d-spec" ${DS.spec?'checked':''} ${sp?'':'disabled'}> ${sp?`Usar especialização (${esc(sp)}): cada 10 rola de novo`:'Especialização: só com 4+ bolinhas e especialização escolhida'}</label>
<label class="chk full"><input type="checkbox" id="d-fv" ${DS.fv?'checked':''} ${e.fdv<1?'disabled':''}> Gastar 1 Força de Vontade temporária: +1 sucesso garantido. Sai dos seus pontos ao rolar (você tem ${e.fdv} de ${fdv()}).</label></div>
<div class="dsum">Parada: <b>${n}</b> ${n===1?'dado':'dados'} · dificuldade ${DS.dif}<span style="margin-left:auto;display:flex;gap:8px">${P?'<button class="btn" id="d-pedx">Agora não</button>':''}<button class="btn pri" id="d-roll" ${(n<1&&!DS.fv)||inc?'disabled':''}>${P?'Rolar o teste':`Rolar ${n} d10`}</button></span></div>
${P?'':`<h3 style="margin-top:16px">Paradas prontas</h3><div class="qk">${QUICK.map((q,i)=>`<button class="chip" data-qk="${i}">${q[0]}</button>`).join('')}</div>`}</div><div><div class="dres" aria-live="polite">${L?`<div class="hd ${L.res==='sucesso'?'ok':L.res==='falha crítica'?'botch':'bad'}">${resTit(L)}</div><div class="mut" style="font-size:14px">${esc(L.desc)}</div><div class="dice">${L.dados.map(x=>`<span class="die ${x===1?'one':x>=L.dif?'s':''} ${x===10&&L.spec?'x':''}">${x}</span>`).join('')}</div>${L.extras.length?`<div class="mut" style="font-size:13px">Dados extras da especialização:</div><div class="dice">${L.extras.map(x=>`<span class="die ${x>=L.dif?'s':''}">${x}</span>`).join('')}</div>`:''}${L.aud?'<p class="sync on" style="margin:4px 0 0">Rolada no servidor e registrada para o mestre.</p>':`<p class="sync" style="margin:4px 0 0">Rolada neste navegador, não auditada${L.aviso?` (${esc(L.aviso)})`:''}.</p>`}<p class="mut" style="font-size:13px;margin:6px 0 0">${L.suc} ${L.suc===1?'sucesso':'sucessos'} com ${L.dif} ou mais, ${L.uns} ${L.uns===1?'dado':'dados'} com 1${L.fv?', +1 da Força de Vontade':''}.</p>${eqResExtra(L)}`:`<p class="mut">Escolha uma parada e role. Cada dado com ${DS.dif} ou mais é um sucesso; cada 1 cancela um sucesso. Sem nenhum sucesso e com algum 1, é falha crítica.</p>`}</div>

<div class="hist"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>Últimas rolagens</b><span class="sync ${remoto()?'on':''}">${remoto()?'Rolagens no servidor, auditáveis':'Rolagens neste navegador'}</span></div>
<ol>${hs.slice().sort((a,b)=>String(b.t).localeCompare(String(a.t))).slice(0,30).map(h=>`<li><b>${h.res==='sucesso'?h.net+' suc.':h.res}</b> · ${esc(h.desc)} <small>· [${h.dados.join(' ')}${h.extras.length?' + '+h.extras.join(' '):''}] · ${new Date(h.t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}${h.aud?' · auditada':' · não auditada'}</small></li>`).join('')||'<li class="mut">Nenhuma ainda.</li>'}</ol>
<p class="mut" style="font-size:12px;margin-top:6px">${USER&&V11&&S.cloudId?'As rolagens são apagadas do servidor 6 horas depois de feitas.':'O histórico some ao fechar a aba.'}</p></div></div></div>`}
async function doRoll(){if(danoN()>=7)return;const n=poolN();const sp=DS.spec&&specOf();const fv=!!DS.fv&&EST().fdv>0;const dif=+DS.dif;const P=DS.pedido;const pen=penal();DS.err='';
 const desc=P?('Teste do mestre: '+descTeste(P)):`${DS.arma?'Ataque: '+DS.arma.nome+' · ':DS.item?DS.item+': ':''}${srcName(DS.src)}${DS.sec?' + '+srcName(DS.sec):''}${+DS.mod?` ${DS.mod>0?'+':''}${DS.mod}`:''}${pen?` −${pen} ferimento`:''}, dif. ${dif}${sp?', especialização':''}${fv?', Força de Vontade':''}`;
 const btn=document.getElementById('d-roll');if(btn){btn.disabled=true;btn.textContent='Rolando…'}
 let rec=null,aviso='';
 const sv=await rolarServidor({n,dif,spec:!!sp,fv,desc,src:DS.src,sec:DS.sec,mod:P?0:(+DS.mod||0),pedido:P&&P.id});
 if(P&&(!sv||sv.erro)){const ex=sv&&/expirou/.test(traduz(sv.erro||''));DS.err=ex?traduz(sv.erro):'Não deu para rolar o teste pedido: '+((sv&&sv.erro)||'sem conexão com o servidor')+'. Tente de novo.';if(ex){DS.pedido=null;carregarPedidos()}return diceUI()}
 if(sv&&!sv.erro){rec={dados:sv.dados,extras:sv.extras||[],suc:sv.acertos,uns:sv.uns,net:sv.sucessos,res:sv.resultado,id:sv.id,aud:true}}
 else{if(sv&&sv.erro)aviso=sv.erro;const r=rollPool(n,dif,!!sp);let net=r.suc-r.uns,res;
  if(r.suc===0&&r.uns>0&&!fv)res='falha crítica';else{net=Math.max(0,net)+(fv?1:0);res=net>0?'sucesso':'falha'}
  rec={...r,net:res==='sucesso'?net:0,res,aud:false}}
 Object.assign(rec,{n:sv&&sv.parada!=null?sv.parada:n,dif,spec:!!sp,fv,desc,aviso,t:new Date().toISOString(),f:S.id});if(DS.arma&&!P)rec.arma=DS.arma;
 if(fv){if(sv&&sv.estado&&!sv.erro){S.estado=sv.estado;EST()}else EST().fdv--;save()}
 if(P){PED=PED.filter(x=>x.id!==P.id);DS.pedido=null;pedBar()}
 DS.last=rec;DS.fv=false;HIST.push(rec);if(HIST.length>200)HIST.shift();sessionStorage.setItem('rolagens-hist',JSON.stringify(HIST));
 LOGJ.t=0;if(S.travada&&!GM&&!HOME)render();else diceUI();if(rec.aud)carregarHist()}
/* ===== Conta, fichas na conta e campanhas (Supabase Auth) ===== */
let SB=null,USER=null,SESSAO=null,PERFIL=null,syncT=null,syncMsg='';
const BASE=location.origin+location.pathname;
function libSB(){return window.supabase?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='vendor/supabase-2.120.0.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)})}
async function iniciarConta(){if(!remoto())return;
 try{await libSB()}catch(e){CT.erro='Não deu para conectar ao servidor de contas. Confira a internet e recarregue a página.';contaBtn();if(HOME){HOME=null;render()}return}
 SB=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseAnonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
 SB.auth.onAuthStateChange((ev,ses)=>{SESSAO=ses;const u=ses?ses.user:null;const mudou=(u&&u.id)!==(USER&&USER.id);USER=u;
  if(ev==='PASSWORD_RECOVERY'){CT.tela='novasenha';abrirConta()}
  if(mudou){if(USER){carregarPerfil();baixarFichas()}else{PERFIL=null;V11=null;desligarRT();PED=[];if(GM)sairGM();sessionStorage.removeItem('inicio');HOME={pronto:true}}contaBtn();if(HOME)render()}});
 const {data}=await SB.auth.getSession();SESSAO=data.session;USER=SESSAO?SESSAO.user:null;contaBtn();
 if(USER){carregarPerfil();baixarFichas();const g=sessionStorage.getItem('gm');if(g)abrirGM(g)}
 const cod=new URLSearchParams(location.search).get('entrar');if(cod){CT.codigo=cod.toUpperCase();history.replaceState(null,'',BASE);if(!HOME)HOME={};HOME.papel='jogador';localStorage.removeItem('semconta')}
 if(HOME){HOME.pronto=true;render()}else if(cod)abrirCamp()}
async function carregarPerfil(){const {data}=await SB.from('perfis').select('nome').eq('id',USER.id).maybeSingle();PERFIL=data||{nome:''};contaBtn()}
function contaBtn(){const b=document.getElementById('conta'),c=document.getElementById('camps');if(!b)return;
 b.hidden=!remoto();c.hidden=true;const hi=document.getElementById('hinicio');if(hi)hi.hidden=!USER;
 b.innerHTML=USER?`<span class="av">${esc(((PERFIL&&PERFIL.nome)||USER.email||'?').slice(0,1).toUpperCase())}</span> ${esc((PERFIL&&PERFIL.nome)||'Minha conta')}`:'Entrar';
 const st=document.getElementById('syncst');if(st){st.textContent=USER?syncMsg:'';st.hidden=!USER}}
/* --- fichas na conta --- */
function agendarSync(){if(!USER)return;clearTimeout(syncT);syncMsg='Salvando…';contaBtn();syncT=setTimeout(subirFicha,1500)}
async function subirFicha(f){f=f||S;if(!USER||(NPCED&&f===S))return;const dados=JSON.parse(JSON.stringify(f));delete dados.cloudId;delete dados.syncJ;
 if(V11)['campanhaId','status','estado','travada'].forEach(k=>delete dados[k]);
 const row={nome:(f.nome||'').slice(0,80),dados};const novaF=!f.cloudId;
 let r;if(f.cloudId)r=await SB.from('fichas').update(V11&&f.travada?{nome:row.nome}:row).eq('id',f.cloudId).select('id').maybeSingle();
 if(!f.cloudId||(r&&!r.error&&!r.data))r=await SB.from('fichas').insert(V11?{...row,estado:f.estado||{}}:row).select('id').single();
 if(r.error){syncMsg='Não salvou na conta';contaBtn();return}
 if(!f.cloudId){f.cloudId=r.data.id;try{localStorage.setItem('jejum-fichas-v1',JSON.stringify(db))}catch(e){}}
 if(V11&&novaF&&f.travada&&!f.campanhaId)await SB.rpc('travar_ficha',{p_ficha:f.cloudId});
 syncMsg='Salvo na conta';contaBtn()}
async function baixarFichas(){await detectaV11();const {data,error}=await SB.from('fichas').select('id,dados,atualizado_em,campanha_id'+(V11?',travada,status,estado':'')).eq('dono_id',USER.id);if(error)return;
 for(const r of data){const d=r.dados||{};if(!d.id)continue;d.cloudId=r.id;d.campanhaId=r.campanha_id;if(V11){d.travada=!!r.travada;d.status=r.status;d.estado=r.estado||{}}const loc=db.list[d.id];
  if(!loc||!(loc.upd>Date.parse(r.atualizado_em))||(V11&&r.travada))db.list[d.id]=Object.assign(blank(),migraQ(d));else if(V11){loc.status=r.status;loc.campanhaId=r.campanha_id;loc.travada=!!r.travada;if(Array.isArray(d.eq))loc.eq=limpaEq(d.eq)}}
 if(V11){const ids=new Set(data.map(r=>r.id));for(const f of Object.values(db.list))if(f.cloudId&&f.campanhaId&&!ids.has(f.cloudId))delete db.list[f.id];if(!db.list[S.id])S=Object.values(db.list)[0]||blank();ligarPedidos()}
 const sobe=Object.values(db.list).filter(x=>!x.cloudId&&(x.nome||x.cla));for(const f of sobe)await subirFicha(f);
 if(db.list[S.id])S=db.list[S.id];try{localStorage.setItem('jejum-fichas-v1',JSON.stringify(db))}catch(e){}carregarCamps();render();syncMsg='Salvo na conta';contaBtn()}
/* --- janela de conta --- */
const CT={tela:'entrar',msg:'',erro:'',codigo:'',email:''};
let modalBack=null;function abrirModal(t,html){const hc=HOME&&!USER&&document.getElementById('hconta');if(hc){hc.innerHTML=html;return}if(document.getElementById('contam').hidden)modalBack=document.activeElement;document.getElementById('contat').textContent=t;document.getElementById('cbody').innerHTML=html;const m=document.getElementById('contam');m.hidden=false;document.body.classList.add('modal-open');document.getElementById('contax').focus()}
function fecharModal(){document.getElementById('contam').hidden=true;document.body.classList.remove('modal-open');clearInterval(painelT);const b=modalBack;modalBack=null;if(b&&b.isConnected&&b.focus)b.focus()}
const aviso=()=>`${CT.erro?`<p class="cerro" role="alert">${esc(CT.erro)}</p>`:''}${CT.msg?`<p class="cok" role="status">${esc(CT.msg)}</p>`:''}`;
function abrirConta(){if(USER&&CT.tela!=='novasenha'){abrirModal('Minha conta',`${aviso()}<p>Conectado como <b>${esc(USER.email)}</b>.</p>
<form id="f-perfil" class="cform"><label>Seu nome (aparece para o mestre)<input type="text" name="nome" maxlength="60" value="${esc((PERFIL&&PERFIL.nome)||'')}" autocomplete="nickname"></label><button class="btn pri">Salvar nome</button></form>
<p class="mut">Suas fichas ficam salvas na conta e aparecem em qualquer aparelho em que você entrar.</p>
<div class="nav" style="justify-content:flex-start"><button class="btn" id="c-camps">Minhas campanhas</button><button class="btn" id="c-sair">Sair da conta</button></div>`);return}
 const t=CT.tela;const tabs=`<div class="seg" role="tablist"><button data-ctela="entrar" class="${t==='entrar'?'on':''}">Entrar</button><button data-ctela="criar" class="${t==='criar'?'on':''}">Criar conta</button></div>`;
 const html=t==='novasenha'?`${aviso()}<form id="f-novasenha" class="cform">${campoSenha('Nova senha')}<button class="btn pri" disabled>Salvar nova senha</button></form>`
 :t==='esqueci'?`${aviso()}<p>Digite seu email. Mandamos um link para você criar uma senha nova.</p><form id="f-esqueci" class="cform"><label>Email<input type="email" name="email" required autocomplete="email"></label><button class="btn pri">Enviar link</button></form><button class="linkb" data-ctela="entrar">Voltar para entrar</button>`
 :t==='criar'?`${tabs}${aviso()}<form id="f-criar" class="cform"><label>Seu nome<input type="text" name="nome" maxlength="60" required autocomplete="nickname" value="${esc(CT.nome||'')}"></label><label>Email<input type="email" name="email" required autocomplete="email" value="${esc(CT.email||'')}"></label>${campoSenha('Senha')}<button class="btn pri" disabled>Criar conta</button></form><p class="mut">Vamos mandar um email para confirmar que ele é seu. A conta só funciona depois de clicar no link.</p>`
 :`${tabs}${aviso()}<form id="f-entrar" class="cform"><label>Email<input type="email" name="email" required autocomplete="email" value="${esc(CT.email||'')}"></label><label>Senha<input type="password" name="senha" required autocomplete="current-password"></label><button class="btn pri">Entrar</button></form><button class="linkb" data-ctela="esqueci">Esqueci a senha</button><p class="mut semc">Sem conta, a ferramenta continua funcionando: as fichas ficam só neste aparelho.</p>`;
 abrirModal(t==='novasenha'?'Criar senha nova':'Sua conta',html)}
// Regra de senha do Supabase Auth (projeto): mínimo 8, com minúscula, maiúscula, número e símbolo da lista abaixo.
const REQSENHA=[['8 caracteres ou mais',s=>s.length>=8],['uma letra minúscula (a-z)',s=>/[a-z]/.test(s)],['uma letra maiúscula (A-Z)',s=>/[A-Z]/.test(s)],['um número (0-9)',s=>/[0-9]/.test(s)],['um símbolo, como ! @ # $ % & * ? -',s=>/[!@#$%^&*()_+\-=\[\]{};'\\:"|<>?,.\/`~]/.test(s)]];
const senhaOk=s=>s.length<=72&&REQSENHA.every(r=>r[1](s));
const campoSenha=l=>`<label>${l}<input type="password" name="senha" minlength="8" maxlength="72" required autocomplete="new-password" aria-describedby="sreq sok"></label><p class="mut sreqt">A senha precisa ter:</p><ul id="sreq" class="sreq">${REQSENHA.map((r,i)=>`<li data-sr="${i}">${r[0]}</li>`).join('')}</ul><p id="sok" class="sok" role="status" aria-live="polite"></p>`;
function checaSenha(f){const s=f.senha.value;f.querySelectorAll('[data-sr]').forEach(li=>li.classList.toggle('ok',REQSENHA[+li.dataset.sr][1](s)));const ok=senhaOk(s);const o=f.querySelector('#sok');o.textContent=ok?'✓ Senha válida':'';f.querySelector('button.pri').disabled=!ok;return ok}
document.addEventListener('input',e=>{const t=e.target;if(t.name==='senha'&&t.form&&/^f-(criar|novasenha)$/.test(t.form.id))checaSenha(t.form)});
const traduz=m=>/Failed to fetch|NetworkError|fetch failed|Load failed/i.test(m)?'Sem conexão. Tente de novo.':/at least one character of each/i.test(m)?'A senha precisa ter letra minúscula, letra maiúscula, número e símbolo (por exemplo ! @ # $ %).':/Password should be at least (\d+)/i.test(m)?`A senha precisa ter pelo menos ${m.match(/at least (\d+)/i)[1]} caracteres.`:/known to be weak|pwned|leaked/i.test(m)?'Essa senha aparece em vazamentos conhecidos na internet. Escolha outra.':/cannot be longer than/i.test(m)?'Senha longa demais: use até 72 caracteres.':/different from the old/i.test(m)?'A nova senha precisa ser diferente da atual.':/email rate limit|over_email_send_rate_limit/i.test(m)?'O site atingiu o limite de emails enviados por hora. Tente de novo mais tarde.':/Error sending|sending (confirmation|recovery)/i.test(m)?'Não conseguimos enviar o email agora. Tente de novo em alguns minutos.':/invalid format|validate email|Email address .* is invalid|email_address_invalid/i.test(m)?'Esse email não parece válido. Confira o endereço.':/Signups? not allowed|signup.* disabled/i.test(m)?'O cadastro de contas novas está fechado no momento.':/already (been )?registered|email_exists/i.test(m)?'Já existe uma conta com esse email. Entre ou use "Esqueci a senha".':/Invalid login/i.test(m)?'Email ou senha errados.':/Email not confirmed/i.test(m)?'Confirme seu email antes de entrar: procure o link na sua caixa de entrada.':/rate limit|security purposes/i.test(m)?'Muitas tentativas. Espere um minuto e tente de novo.':/Password should|weak_password/i.test(m)?'Senha fraca: siga os requisitos abaixo do campo de senha.':/limite de 5 campanhas/i.test(m)?'Você já mestra 5 campanhas, o máximo durante o beta gratuito. Para criar outra, exclua uma das atuais.':/limite de (\d+) ficha/i.test(m)?`Você já tem ${m.match(/limite de (\d+)/)[1]==='1'?'a única ficha permitida':m.match(/limite de (\d+)/)[1]+' fichas, o limite'} nesta campanha. Peça ao mestre para aumentar o limite.`:/100 favoritos/i.test(m)?'Você já tem 100 favoritos. Desfavorite um para guardar este.':/50 NPCs/i.test(m)?'Você chegou a 50 NPCs. Apague um para abrir espaço.':/ficha travada/i.test(m)?'Esta ficha está em jogo. Para mudar uma característica, use o Aprimorar.':/pedido de teste não encontrado/i.test(m)?'Este pedido expirou ou já foi respondido. Se ainda precisar, o mestre pede de novo.':/sem Força de Vontade/i.test(m)?'Sem Força de Vontade temporária para gastar.':m;
async function enviarForm(f){const v=Object.fromEntries(new FormData(f));if(v.email)CT.email=v.email;if(f.id==='f-criar')CT.nome=v.nome;CT.erro='';CT.msg='';
 if(/^f-(criar|novasenha)$/.test(f.id)&&!senhaOk(v.senha||'')){CT.erro='A senha ainda não cumpre todos os requisitos.';return abrirConta()}
 const btn=f.querySelector('button');btn.disabled=true;let r;
 try{if(f.id==='f-entrar'){r=await SB.auth.signInWithPassword({email:v.email,password:v.senha});if(!r.error){CT.tela='entrar';fecharModal();return}}
 else if(f.id==='f-criar'){r=await SB.auth.signUp({email:v.email,password:v.senha,options:{data:{nome:v.nome},emailRedirectTo:BASE}});if(!r.error&&r.data&&r.data.user&&Array.isArray(r.data.user.identities)&&!r.data.user.identities.length){CT.erro='Já existe uma conta com esse email. Entre ou use "Esqueci a senha".';r=null}else if(!r.error){CT.tela='entrar';CT.nome='';CT.msg='Conta criada. Abra o email que mandamos e clique no link para confirmar. Depois é só entrar.'}}
 else if(f.id==='f-esqueci'){r=await SB.auth.resetPasswordForEmail(v.email,{redirectTo:BASE});if(!r.error)CT.msg='Se esse email tiver conta, o link chega em instantes.'}
 else if(f.id==='f-novasenha'){r=await SB.auth.updateUser({password:v.senha});if(!r.error){CT.tela='entrar';CT.msg='Senha trocada. Você já está conectado.'}}
 else if(f.id==='f-perfil'){r=await SB.from('perfis').update({nome:v.nome.trim().slice(0,60)}).eq('id',USER.id);if(!r.error){PERFIL={nome:v.nome.trim()};CT.msg='Nome salvo.';contaBtn()}}
 else if(f.id==='f-ccriar'){r=await SB.rpc('criar_campanha',{p_nome:v.nome});if(!r.error)return abrirGM(r.data.id);CT.erro=traduz(r.error.message);return abrirCamp()}
 else if(f.id==='f-centrar'){r=await SB.rpc('entrar_campanha',{p_codigo:v.codigo});if(!r.error&&r.data&&r.data.erro){CT.erro=traduz(r.data.erro);return abrirCamp()}if(!r.error){CT.codigo='';CT.msg=r.data.status==='aprovado'?`Você já participa de ${r.data.nome}.`:`Pedido enviado para ${r.data.nome}. Agora é esperar o mestre aprovar.`}return abrirCamp()}
 if(r&&r.error){const m=String(r.error.message||r.error.code||'');CT.erro=traduz(m);if(f.id==='f-criar'&&CT.erro===m)CT.erro=`Não deu para criar a conta (${m}). Tente de novo.`}}catch(e){CT.erro='Sem conexão. Tente de novo.'}
 finally{btn.disabled=false}
 if(f.id==='f-ccriar'||f.id==='f-centrar')abrirCamp();else abrirConta()}
/* --- campanhas --- */
async function abrirCamp(){if(!USER){CT.tela='entrar';CT.msg='Entre na sua conta para usar campanhas.';return abrirConta()}
 {const m=CT.erro||CT.msg||'',er=CT.erro?1:0;CT.erro='';CT.msg='';if(GM){GM=null;clearInterval(painelT);sessionStorage.removeItem('gm')}fecharModal();HOME={pronto:true,msg:m,erro:er,papel:HOME&&HOME.papel};render();window.scrollTo({top:0});return}
 abrirModal('Campanhas','<p class="mut">Carregando…</p>');
 const {data:cs,error}=await SB.rpc('minhas_campanhas');if(error){CT.erro=traduz(error.message)}
 const lista=cs||[];const mestre=lista.filter(c=>c.papel==='mestre');let pend={};
 if(mestre.length){const {data:ps}=await SB.from('participantes').select('campanha_id,usuario_id,status,perfis(nome)').in('campanha_id',mestre.map(c=>c.campanha_id)).eq('status','pendente');(ps||[]).forEach(p=>(pend[p.campanha_id]=pend[p.campanha_id]||[]).push(p))}
 const st={pendente:'Esperando o mestre aprovar',aprovado:'Participando',recusado:'Pedido recusado'};
 const atual=S.campanhaId;
 abrirModal('Campanhas',`${aviso()}<div class="g2"><div><h3>Entrar numa campanha</h3><form id="f-centrar" class="cform"><label>Código que o mestre passou<input type="text" name="codigo" required placeholder="NOITE-7K2QAB9X" value="${esc(CT.codigo)}" autocapitalize="characters" style="text-transform:uppercase"></label><button class="btn pri">Pedir para entrar</button></form></div>
<div><h3>Criar uma campanha (mestre)</h3><form id="f-ccriar" class="cform"><label>Nome da campanha<input type="text" name="nome" maxlength="80" required placeholder="Ex.: Noites sem Lua"></label><button class="btn">Criar campanha</button></form></div></div>
<h3>Minhas campanhas</h3>${lista.length?`<div class="clist">${lista.map(c=>`<div class="ccard"><div class="ch"><b>${esc(c.nome)}</b><span class="pill ${c.status==='aprovado'?'ok':c.status==='recusado'?'bad':''}">${c.papel==='mestre'?'Você é o mestre':st[c.status]}</span></div>
${c.papel==='mestre'?`<p class="mut">${pend[c.campanha_id]?`${pend[c.campanha_id].length===1?'1 pedido esperando você.':pend[c.campanha_id].length+' pedidos esperando você.'}`:'Nenhum pedido esperando.'}</p><button class="btn pri" data-cgm="${c.campanha_id}">Abrir gerenciador da campanha</button>`:c.status==='aprovado'?(atual===c.campanha_id?`<p class="cok">A ficha "${esc(S.nome||'sem nome')}" ${V11&&S.status==='pendente'?'está esperando o mestre aprovar nesta campanha.':'está nesta campanha. O mestre vê a ficha e as rolagens dela.'}</p>${!V11||S.status==='pendente'?`<button class="chip" data-cdesv="1">${S.status==='pendente'?'Cancelar o pedido':'Tirar a ficha desta campanha'}</button>`:'<p class="mut">Para tirar a ficha da campanha, use Excluir: o mestre aprova.</p>'}`:`<button class="btn" data-cvinc="${c.campanha_id}">${V11?'Pedir para usar':'Usar'} a ficha "${esc(S.nome||'sem nome')}" nesta campanha</button>`):''}</div>`).join('')}</div>`:(error?'<p class="cerro">Não deu para carregar suas campanhas.</p><button class="btn" data-retry="camp">Tentar de novo</button>':'<p class="mut">Você ainda não está em nenhuma campanha.</p>')}`)}
async function acaoCamp(d){CT.erro='';CT.msg='';let r;
 if(d.capr||d.crec)r=await SB.rpc('responder_participante',{p_campanha:d.capr||d.crec,p_usuario:d.cu,p_aprovar:!!d.capr});
 if(d.cnovo){r=await SB.rpc('novo_codigo',{p_campanha:d.cnovo});if(!r.error)CT.msg='Código trocado. O antigo não funciona mais.'}
 if(d.cvinc||d.cdesv){if(!S.cloudId)await subirFicha();
   if(V11){if(d.cvinc){r=await SB.rpc('pedir_vinculo',{p_ficha:S.cloudId,p_campanha:d.cvinc});if(!r.error){S.campanhaId=d.cvinc;S.status='pendente';CT.msg='Pedido enviado. A ficha entra na campanha quando o mestre aprovar.'}}else{r=await SB.rpc('cancelar_vinculo',{p_ficha:S.cloudId});if(!r.error){S.campanhaId=null;S.status=null}}}
   else{S.campanhaId=d.cvinc||null;r=await SB.from('fichas').update({campanha_id:S.campanhaId}).eq('id',S.cloudId)}save();carregarCamps();render()}
 if(r&&r.error)CT.erro=traduz(r.error.message);abrirCamp()}
/* --- página inicial: login, papel e campanha --- */
let HOME=null;
function renderHome(){const h=document.getElementById('htitle');h.dataset.gm=1;h.innerHTML=USER?`<span class="k">Boa noite</span><em>${esc((PERFIL&&PERFIL.nome)||'')}</em>`:'Suas campanhas';document.body.classList.toggle('named',!!USER);
 document.getElementById('hsub').textContent=USER?'Escolha como vai jogar hoje e em qual campanha.':'Entre na sua conta para jogar suas campanhas, como mestre ou como jogador.';document.title='Início · Criação de Vampiro';
 document.querySelector('main').classList.add('narrow');document.getElementById('sheet').innerHTML='';document.getElementById('mbar').innerHTML='';
 const st=document.getElementById('stage');
 if(!HOME.pronto){st.innerHTML='<p class="mut">Carregando…</p>';return}
 if(!USER){st.innerHTML=`<div id="hconta"></div><div class="hsem"><button class="linkb" id="hsem">Usar sem conta</button><span class="mut">Você está sem conta. A ficha fica salva só neste navegador: se limpar os dados ou trocar de aparelho, ela some. Baixe o PDF no fim ou entre na sua conta.</span></div>`;if(!['entrar','criar','esqueci','novasenha'].includes(CT.tela))CT.tela='entrar';abrirConta();return}
 HOME.papel=HOME.papel||localStorage.getItem('papel')||'jogador';localStorage.setItem('papel',HOME.papel);const pm=HOME.papel==='mestre';
 st.innerHTML=`${head('Como você vai jogar?')}<div class="hpap" role="group" aria-label="Papel"><button class="${!pm?'on':''}" data-hpapel="jogador" aria-pressed="${!pm}"><b>Jogador</b><small>Crie e use sua ficha numa campanha</small></button><button class="${pm?'on':''}" data-hpapel="mestre" aria-pressed="${pm}"><b>Mestre</b><small>Prepare a campanha e acompanhe a mesa</small></button></div>
${HOME.msg?`<p class="${HOME.erro?'cerro':'cok'}" role="status">${esc(HOME.msg)}</p>`:''}<h3>${pm?'Campanhas que você mestra':'Suas campanhas'}</h3><div id="hlist" class="clist"><p class="mut">Carregando…</p></div>
${pm?`<form id="f-hcriar" class="hform"><label>Criar campanha<input type="text" name="nome" maxlength="80" required placeholder="Nome da campanha"></label><button class="btn pri">Criar campanha</button></form>`
:`<form id="f-hcod" class="hform"><label>Entrar com código de convite<input type="text" name="codigo" required placeholder="NOITE-7K2QAB9X" value="${esc(CT.codigo||'')}" autocapitalize="characters" style="text-transform:uppercase"></label><button class="btn pri">Pedir para entrar</button></form>
<p class="mut"><button class="linkb" id="hlivre">Criar uma ficha sem campanha</button></p>`}
<p class="mut hfoot">Conectado como ${esc(USER.email)}. <button class="linkb" id="hsair">Sair da conta</button></p>`;
 listaHome()}
async function listaHome(){let cs;try{const r=await SB.rpc('minhas_campanhas');cs=r.data||[];if(r.error)throw r.error;await detectaV11();if(V11){const {data:mp}=await SB.from('participantes').select('campanha_id,max_fichas').eq('usuario_id',USER.id);HOME.max={};(mp||[]).forEach(x=>HOME.max[x.campanha_id]=x.max_fichas)}}catch(e){cs=null}
 const el=document.getElementById('hlist');if(!el||!HOME)return;if(!cs){el.innerHTML='<p class="cerro" role="alert">Não deu para carregar as campanhas. Confira a internet e tente de novo.</p><button class="btn" data-retry="1">Tentar de novo</button>';return}
 const pm=HOME.papel==='mestre';const st={pendente:'Esperando o mestre aprovar',recusado:'Pedido recusado'};
 const l=cs.filter(c=>pm?c.papel==='mestre':c.papel==='jogador');
 el.innerHTML=l.map(c=>pm?`<button class="hcamp" data-cgm="${c.campanha_id}"><b>${esc(c.nome)}</b><span>Abrir gerenciador ›</span></button>`
  :c.status==='aprovado'?homeJog(c)
  :`<div class="hcamp off"><b>${esc(c.nome)}</b><span>${st[c.status]||c.status}</span></div>`).join('')||`<p class="mut">${pm?'Você ainda não mestra nenhuma campanha. Crie uma abaixo.':'Você ainda não está em nenhuma campanha. Peça o código de convite ao mestre.'}</p>`}
async function enviarHome(f){const v=Object.fromEntries(new FormData(f));const btn=f.querySelector('button');btn.disabled=true;HOME.msg='';HOME.erro=0;let r;
 try{if(f.id==='f-hcriar'){r=await SB.rpc('criar_campanha',{p_nome:v.nome});if(!r.error)return abrirGM(r.data.id)}
  else{r=await SB.rpc('entrar_campanha',{p_codigo:v.codigo});if(!r.error&&r.data&&r.data.erro){HOME.erro=1;HOME.msg=traduz(r.data.erro)}else if(!r.error){CT.codigo='';HOME.msg=r.data.status==='aprovado'?`Você já participa de ${r.data.nome}.`:`Pedido enviado para ${r.data.nome}. Quando o mestre aprovar, ela aparece aqui.`}}
  if(r.error){HOME.erro=1;HOME.msg=traduz(r.error.message)}}catch(e){HOME.erro=1;HOME.msg='Sem conexão. Tente de novo.'}
 btn.disabled=false;render()}
const impCamp=id=>`<label class="linkb" style="cursor:pointer">Importar uma ficha (PDF ou JSON)<input type="file" data-impf="${esc(id)}" accept=".json,.pdf,application/json,application/pdf" hidden></label>`;
async function importarFicha(file,camp){let f;try{f=await lerArquivoFicha(file)}catch(e){const m='Não reconhecemos este arquivo como uma ficha do site. Use um PDF gerado aqui a partir de 04/12/2026 ou o JSON exportado.';if(HOME){HOME.erro=1;HOME.msg=m;return render()}CT.erro=m;return gerFichas()}
 const xp=Object.values(f.x).some(v=>v&&(typeof v==='number'?v:Object.keys(v).length));f.x={attr:{},hab:{},disc:{},antec:{},virt:{},hum:0,fdv:0};f.travada=false;f.estado={};f.status=null;f.campanhaId=null;f.id='p'+Date.now().toString(36);
 const nm=f.nome||'Sem nome',av=xp?' O que foi comprado com XP não vem junto: a ficha volta aos valores de criação.':'';
 if(camp&&USER&&V11){S=f;S.campanhaId=camp;S.status='pendente';save();try{await subirFicha(S);if(S.cloudId){const r=await SB.rpc('pedir_vinculo',{p_ficha:S.cloudId,p_campanha:camp});if(r.error){S.campanhaId=null;S.status=null;save();if(HOME){HOME.erro=1;HOME.msg=`"${nm}" foi importada, mas não entrou na campanha: ${traduz(r.error.message)}`;return render()}}}}catch(e){}
  if(HOME){HOME.erro=0;HOME.msg=`"${nm}" importada. Pedido enviado: a ficha entra na campanha quando o mestre aprovar.${av}`;return render()}}
 S=f;save();if(USER)try{await subirFicha(S)}catch(e){}
 if(HOME){HOME.erro=0;HOME.msg=`"${nm}" importada.${av}`;return render()}CT.erro='';CT.msg=`"${nm}" importada e aberta.${av}`;render();gerFichas()}
function homeJog(c){const fs=Object.values(db.list).filter(f=>f.campanhaId===c.campanha_id);const mx=(HOME.max||{})[c.campanha_id]||1;
 if(!fs.length)return `<button class="hcamp" data-hjog="${c.campanha_id}"><b>${esc(c.nome)}</b><span>${V11?'Criar minha ficha (o mestre aprova) ›':'Criar minha ficha ›'}</span></button>${V11?impCamp(c.campanha_id):''}`;
 return `<div class="ccard"><div class="ch"><b>${esc(c.nome)}</b><small class="mut">${fs.length} de ${mx} ficha${mx>1?'s':''}</small></div>${fs.map(f=>f.status==='trava_pendente'&&!f.travada?`<div class="hcamp hesp"><b>${esc(f.nome||'Sem nome')}</b><span class="mut">Esperando o mestre aprovar</span><button class="btn" data-hedit="${f.id}">Editar</button></div>`:`<button class="hcamp" data-hfic="${f.id}"><b>${esc(f.nome||'Sem nome')}</b><span>${f.status&&f.status!=='ativa'?STF[f.status]:f.travada?'Jogar ›':'Continuar a ficha ›'}</span></button>`).join('')}${V11&&fs.length<mx?`<button class="linkb" data-hjog="${c.campanha_id}" data-nova="1">+ Pedir uma nova ficha ao mestre</button>${impCamp(c.campanha_id)}`:''}</div>`}
async function abrirComoJogador(id,nova){let f=nova?null:Object.values(db.list).filter(x=>x.campanhaId===id).sort((a,b)=>(b.upd||0)-(a.upd||0))[0];
 if(!f){S=blank();S.campanhaId=id;if(V11)S.status='pendente';save();try{await subirFicha(S);if(S.cloudId){if(V11){const r=await SB.rpc('pedir_vinculo',{p_ficha:S.cloudId,p_campanha:id});if(r.error){S.campanhaId=null;S.status=null;save();HOME.erro=1;HOME.msg=traduz(r.error.message);return render()}}else await SB.from('fichas').update({campanha_id:id}).eq('id',S.cloudId)}}catch(e){}}else S=f;
 HOME=null;sessionStorage.setItem('inicio','ok');S.step=0;save();render();carregarCamps();window.scrollTo({top:0})}
/* --- gerenciador de campanha (mestre) --- */
let painelT=null,GM=null;
let CAMPS={};try{CAMPS=JSON.parse(localStorage.getItem('jejum-camps')||'{}')}catch(e){}
async function carregarCamps(){if(!USER)return;const ids=[...new Set(Object.values(db.list).map(f=>f.campanhaId).filter(Boolean))];if(!ids.length)return;
 const {data,error}=await SB.from('campanhas').select('id,nome,descricao,destaque_titulo,destaque_texto').in('id',ids);if(error||!data)return;
 data.forEach(c=>CAMPS[c.id]=c);try{localStorage.setItem('jejum-camps',JSON.stringify(CAMPS))}catch(e){}if(!GM&&STEPS[S.step][0]==='ini')render()}
const paras=t=>String(t||'').split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean).map(x=>`<p>${esc(x).replace(/\n/g,'<br>')}</p>`).join('');
function boasVindas(c){return `${head('Bem-vindo à campanha '+esc(c.nome||''))}${c.descricao?`<div class="lead cdesc">${paras(c.descricao)}</div>`:'<p class="lead">O mestre ainda não escreveu a apresentação desta campanha.</p>'}${c.destaque_texto||c.destaque_titulo?`<div class="tip">${c.destaque_titulo?`<b>${esc(c.destaque_titulo)}</b>${c.destaque_texto?'<br>':''}`:''}${esc(c.destaque_texto||'').replace(/\n/g,'<br>')}</div>`:''}`}
const GMT=[['camp','Campanha'],['jog','Jogadores'],['mesa','Mesa'],['npc','NPCs']];
async function abrirGM(id){fecharModal();await detectaV11();const {data,error}=await SB.from('campanhas').select('id,nome,descricao,destaque_titulo,destaque_texto,mestre_id').eq('id',id).maybeSingle();
  if(data){const {data:cs}=await SB.rpc('minhas_campanhas');const cc=(cs||[]).find(c=>c.campanha_id===id);data.codigo=cc&&cc.codigo||''}
 if(error||!data||data.mestre_id!==USER.id){sessionStorage.removeItem('gm');CT.erro='Não deu para abrir esta campanha. Ela pode ter sido excluída, ou você não é mais o mestre dela.';return abrirCamp()}
 HOME=null;sessionStorage.setItem('inicio','ok');GM=Object.assign(data,{tab:(GM&&GM.id===id&&GM.tab)||'camp',msg:''});sessionStorage.setItem('gm',id);document.body.classList.remove('sheet-open');render();window.scrollTo({top:0})}
function sairGM(){GM=null;clearInterval(painelT);try{if(RTG)SB.removeChannel(RTG);if(RTM)SB.removeChannel(RTM)}catch(e){}RTG=RTM=null;sessionStorage.removeItem('gm');render();window.scrollTo({top:0})}
async function contaPend(){const id=GM&&GM.id;if(!id||!SB)return;let n=0;
 try{const q=[SB.from('participantes').select('usuario_id',{count:'exact',head:true}).eq('campanha_id',id).eq('status','pendente')];if(V11)q.push(SB.from('fichas').select('id',{count:'exact',head:true}).eq('campanha_id',id).in('status',['pendente','exclusao_pendente','trava_pendente']));
  const rs=await Promise.all(q);rs.forEach(r=>{if(!r.error)n+=r.count||0})}catch(e){return}
 if(!GM||GM.id!==id)return;const el=document.getElementById('gpend');if(el){el.textContent=n?String(n):'';el.setAttribute('aria-label',n?n+(n===1?' pedido esperando':' pedidos esperando'):'')}}
function renderGM(){clearInterval(painelT);
 const h=document.getElementById('htitle');h.dataset.gm=1;h.innerHTML=`<span class="k">Mestre da campanha</span><em>${esc(GM.nome)}</em>`;document.body.classList.add('named');
 document.getElementById('hsub').textContent='Aqui você prepara a campanha, aprova jogadores e acompanha fichas e rolagens.';document.title=`${GM.nome} · Mestre · Criação de Vampiro`;
 document.getElementById('steps').innerHTML=GMT.map(t=>`<button class="${GM.tab===t[0]?'on':''}" data-gmtab="${t[0]}"${GM.tab===t[0]?' aria-current="page"':''}>${t[1]}${t[0]==='jog'?'<span class="gpend" id="gpend"></span>':''}</button>`).join('');contaPend();
 document.getElementById('prog').textContent='';document.getElementById('pbar').style.width='0';document.getElementById('mbar').innerHTML='';
 document.getElementById('sheet').innerHTML='';const mn=document.querySelector('main');mn.classList.add('wide');mn.classList.toggle('narrow',GM.tab!=='camp');
 const st=document.getElementById('stage');
 if(GM.tab==='camp'){st.innerHTML=telaCamp();contadores();return}
 st.innerHTML=`${head((GMT.find(t=>t[0]===GM.tab)||GMT[2])[1])}<p class="mut">Carregando…</p>`;
 if(GM.tab==='jog')return V11?telaJog2():telaJog();
 if(GM.tab==='npc')return telaNpc();
 telaMesa()}
const erroCarga=(t,m)=>`${head(t)}<p class="cerro" role="alert">${m} Confira a internet e tente de novo.</p><button class="btn pri" data-retry="1">Tentar de novo</button>`;
const gmAviso=()=>GM.msg?`<p class="${GM.erro?'cerro':'cok'}" role="status">${esc(GM.msg)}</p>`:'';
function telaCamp(){return `${head('Campanha')}<p>O que você escrever aqui é a primeira coisa que os jogadores leem: no lugar de "Antes de começar", a ficha deles abre com <b>Bem-vindo à campanha</b> e este texto.</p>${gmAviso()}
<form id="f-gcamp" class="gcamp"><div class="gg"><div>
<label>Nome da campanha<input type="text" name="nome" maxlength="80" required value="${esc(GM.nome)}"></label>
<label>Descrição da campanha <small class="cnt" data-cnt="descricao"></small><textarea name="descricao" maxlength="5000" rows="12" placeholder="Onde e quando se passa, quem são os personagens, o tom da história, o que os jogadores precisam saber antes de criar a ficha. Deixe uma linha em branco para começar um parágrafo novo.">${esc(GM.descricao||'')}</textarea></label>
<fieldset class="gdest"><legend>Bloco especial (opcional)</legend><p class="mut">Um quadro em destaque: um juramento do grupo, as regras da casa ou uma frase que resume a campanha.</p>
<label>Título do bloco <small class="cnt" data-cnt="destaque_titulo"></small><input type="text" name="destaque_titulo" maxlength="140" placeholder="Ex.: Regras da casa" value="${esc(GM.destaque_titulo||'')}"></label>
<label>Texto do bloco <small class="cnt" data-cnt="destaque_texto"></small><textarea name="destaque_texto" maxlength="1000" rows="4" placeholder="Ex.: 1. Não matamos humanos. 2. Não deixamos um de nós passar fome.">${esc(GM.destaque_texto||'')}</textarea></label></fieldset>
<button class="btn pri">Salvar campanha</button></div>
<div><h3>Como os jogadores veem</h3><div class="gprev" id="gprev">${boasVindas(GM)}</div></div></div></form>`}
function contadores(){const f=document.getElementById('f-gcamp');if(!f)return;const v=Object.fromEntries(new FormData(f));
 f.querySelectorAll('[data-cnt]').forEach(el=>{const k=el.dataset.cnt,mx=+f.elements[k].maxLength;el.textContent=`${(v[k]||'').length} de ${mx}`});
 document.getElementById('gprev').innerHTML=boasVindas({nome:v.nome,descricao:v.descricao,destaque_titulo:v.destaque_titulo,destaque_texto:v.destaque_texto})}
async function salvarGM(f){const v=Object.fromEntries(new FormData(f));const btn=f.querySelector('button.pri');btn.disabled=true;
 let r;try{r=await SB.rpc('atualizar_campanha',{p_campanha:GM.id,p_nome:v.nome,p_descricao:v.descricao,p_destaque_titulo:v.destaque_titulo,p_destaque_texto:v.destaque_texto})}catch(e){r={error:{message:'Sem conexão. Tente de novo.'}}}
 btn.disabled=false;if(r.error){GM.erro=1;GM.msg=traduz(r.error.message)}else{Object.assign(GM,r.data);GM.erro=0;GM.msg='Campanha salva. Os jogadores já veem a versão nova.';CAMPS[GM.id]=r.data;try{localStorage.setItem('jejum-camps',JSON.stringify(CAMPS))}catch(e){}}
 render()}
async function telaJog(){const {data:ps,error:e0}=await SB.from('participantes').select('usuario_id,status,papel,perfis(nome)').eq('campanha_id',GM.id);if(!GM||GM.tab!=='jog')return;if(e0){document.getElementById('stage').innerHTML=erroCarga('Jogadores','Não deu para carregar os jogadores.');return}
 const nm=p=>esc(p.perfis&&p.perfis.nome||'Jogador sem nome');const js=(ps||[]).filter(p=>p.papel==='jogador');const pend=js.filter(p=>p.status==='pendente'),apr=js.filter(p=>p.status==='aprovado'),rec=js.filter(p=>p.status==='recusado');
 document.getElementById('stage').innerHTML=`${head('Jogadores')}${gmAviso()}<div class="g2"><div>
<h3>Convite</h3><p>Passe este código para os jogadores, ou mande o link: quem abrir já cai no pedido para entrar.</p><p>Código: <b class="cod">${esc(GM.codigo)}</b></p>
<div class="chips"><button class="chip" data-ccopiar="${esc(GM.codigo)}">Copiar link de convite</button><button class="chip" data-gnovo="1">Gerar código novo</button></div>
<p class="mut">Gerar um código novo invalida o antigo. Quem já entrou continua na campanha.</p></div>
<div><h3>Pedidos para entrar (${pend.length})</h3>${pend.map(p=>`<div class="prow"><span>${nm(p)} quer entrar na campanha.</span><button class="btn pri" data-gapr="${p.usuario_id}">Aceitar</button><button class="btn" data-grec="${p.usuario_id}" data-n="${nm(p)}">Recusar</button></div>`).join('')||'<p class="mut">Nenhum pedido esperando.</p>'}
<h3>Na campanha (${apr.length})</h3>${apr.map(p=>`<div class="prow"><span>${nm(p)}</span></div>`).join('')||'<p class="mut">Ninguém aprovado ainda.</p>'}
${rec.length?`<p class="mut">Recusados (dá para aceitar depois):</p>${rec.map(p=>`<div class="prow"><span class="mut">${nm(p)}</span><button class="btn" data-gapr="${p.usuario_id}">Aceitar</button></div>`).join('')}`:''}</div></div>`}
async function acaoGM(d){if(!d.ok&&d.gnovo){return abrirModal('Gerar código novo',`<p>O código <b>${esc(GM.codigo||'')}</b> e o link de convite atual param de funcionar. Quem já entrou continua na campanha. Gerar um código novo?</p><div class="nav" style="justify-content:flex-start"><button class="btn pri" data-gnovo="1" data-ok="1">Gerar código novo</button><button class="btn" id="contax2">Manter o atual</button></div>`)}
 if(!d.ok&&d.grec){return abrirModal('Recusar pedido',`<p>Recusar o pedido de <b>${esc(d.n||'este jogador')}</b>? Ele não vê nada da campanha e não consegue pedir de novo com o código. Se mudar de ideia, aceite depois na lista de recusados.</p><div class="nav" style="justify-content:flex-start"><button class="btn pri" data-grec="${esc(d.grec)}" data-ok="1">Recusar</button><button class="btn" id="contax2">Cancelar</button></div>`)}
 if(!d.ok&&d.grem){return abrirModal('Remover da campanha',`<p>Remover <b>${esc(d.n||'este jogador')}</b> da campanha? As fichas dele saem da mesa e os testes abertos são cancelados. Ele só volta se pedir de novo com o código e você aceitar.</p><div class="nav" style="justify-content:flex-start"><button class="btn pri" data-grem="${esc(d.grem)}" data-ok="1">Remover</button><button class="btn" id="contax2">Cancelar</button></div>`)}
 if(d.ok)fecharModal();GM.msg='';GM.erro=0;let r;
 if(d.grem){r=await SB.rpc('remover_participante',{p_campanha:GM.id,p_usuario:d.grem});if(r.error){GM.erro=1;GM.msg=/remover_participante|function|schema cache/i.test(r.error.message)?'Remover jogador depende de uma atualização do servidor que ainda não foi aplicada.':traduz(r.error.message)}else GM.msg='Jogador removido da campanha.';return render()}
 if(d.gnovo){r=await SB.rpc('novo_codigo',{p_campanha:GM.id});if(!r.error){GM.codigo=r.data;GM.msg='Código trocado. O antigo não funciona mais.'}}
 else r=await SB.rpc('responder_participante',{p_campanha:GM.id,p_usuario:d.gapr||d.grec,p_aprovar:!!d.gapr});
 if(r&&r.error){GM.erro=1;GM.msg=traduz(r.error.message)}render()}
function textoDe(d){const old=S;try{S=fichaSegura(d);return texto()}catch(e){return 'Não deu para mostrar esta ficha. Recarregue a página. Se continuar, a ficha pode ter sido excluída.'}finally{S=old}}
document.getElementById('contam').addEventListener('click',e=>{if(e.target.id==='contam')fecharModal()});
document.getElementById('contam').addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='f-ajuste')return enviarAjuste(e.target);if(e.target.id==='f-equip'){const r=enviarItem(e.target);if(!r&&CT.erro){const er=document.querySelector('#f-equip .cerro')||document.createElement('p');er.className='cerro';er.setAttribute('role','alert');er.textContent=CT.erro;e.target.prepend(er)}return}if(e.target.id==='f-gfren')return renomearFicha(e.target);enviarForm(e.target)});
document.getElementById('contam').addEventListener('input',e=>{if(e.target.closest('#f-ajuste'))custoCura();if(e.target.closest('#f-equip'))eqFormSec()});
document.getElementById('contam').addEventListener('change',e=>{if(e.target.closest('#f-ajuste'))custoCura();if(e.target.closest('#f-equip'))eqFormSec()});
document.getElementById('stage').addEventListener('submit',e=>{const f=e.target;e.preventDefault();if(f.id==='f-gcamp')return salvarGM(f);if(f.id==='f-mroll')return rolarMestre(f,e.submitter);if(f.dataset.gform)return gmForm(f,e.submitter);if(f.id==='f-npc')return salvarNpc(f);if(f.id==='f-hcod'||f.id==='f-hcriar')return enviarHome(f);if(/^f-(entrar|criar|esqueci|novasenha)$/.test(f.id))return enviarForm(f)});
document.getElementById('stage').addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.mr&&e.target.closest('#f-mroll'))mrMuda(e.target)});
document.getElementById('stage').addEventListener('input',e=>{if(e.target.dataset&&/^(mod|n)$/.test(e.target.dataset.mr||'')&&e.target.closest('#f-mroll'))mrMuda(e.target);if(e.target.closest('#f-gcamp'))contadores();if(GM&&e.target.closest('#fgrid'))GM.sujo=true});
function setClan(id){S.cla=id;const ok=discs();for(const k of Object.keys(S.disc))if(!ok.includes(k))delete S.disc[k];for(const k of Object.keys(S.b.disc))if(!ok.includes(k))delete S.b.disc[k];if(nos()){delete S.attr.apa;delete S.b.attr.apa}}
document.body.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.jtab){JG.tab=d.jtab;return render()}
  if(d.rl)return prepRoll(d.rl);
  if(d.aj){JG.aj=d.aj;const a=document.querySelector('.jga');if(a){a.innerHTML=ajudaBox();if(matchMedia('(max-width:1099px)').matches)a.scrollIntoView({behavior:'smooth',block:'start'})}return}
  if(d.aju)return abrirAjuste(d.aju);
  if(d.eqatk)return eqAtacar(d.eqatk);
  if(b.id==='d-dano')return rolarDano();
  if(b.id==='d-golpe')return enviarGolpe();
  if(d.golabs)return absorverGolpe(d.golabs,b);
  if(d.ggabs||d.ggx||d.gnzera)return acaoGolpe(d);
  if(d.eqcat){CT.erro='';CT.msg='';return abrirCatalogo(d.fid||null)}
  if(d.eqnovo){CT.erro='';CT.msg='';return abrirItem(d.fid||null)}
  if(d.eqadd){CT.erro='';return addCat(d.eqadd,d.fid||null)}
  if(b.id==='eqmaisb'){const h=document.querySelector('#f-equip .eqbon[hidden]');if(h)h.hidden=false;if(!document.querySelector('#f-equip .eqbon[hidden]'))b.hidden=true;return}
  if(d.eqedit){const e=eqL().find(x=>x.id===d.eqedit);if(e){CT.erro='';CT.msg='';abrirItem(null,e)}return}
  if(d.equsar)return eqUsar(d.equsar);
  if(d.eqrol){const e=eqL().find(x=>x.id===d.eqrol);return e&&e.rol&&rolarItem(e)}
  if(d.eqon){const e=eqL().find(x=>x.id===d.eqon);return e&&eqOp('on',{id:e.id,on:!emUso(e)}).then(()=>render())}
  if(d.eqdel){const e=eqL().find(x=>x.id===d.eqdel);if(!e)return;if(b.dataset.ok!=='1'){b.dataset.ok='1';b.textContent='Remover?';b.classList.add('ok2');return}return eqOp('del',{id:e.id}).then(()=>render())}
  if(d.geqdel){if(b.dataset.ok!=='1'){b.dataset.ok='1';b.textContent='Remover?';b.classList.add('ok2');return}return eqOp('del',{id:d.geqdel},d.fid).then(()=>telaMesa())}
  if(d.xpc)return confirmaXP(d.xpc,d.xpk);
  if(d.xpok)return comprarXP(d.xpok,d.xpk);
  if(d.ped){const c=document.querySelector(`[data-pedfv="${CSS.escape(d.ped)}"]`);return abrirPedido(d.ped,!!(c&&c.checked))}
  if(b.id==='d-pedx'){DS.pedido=null;DS.err='';return diceUI()}
  if(b.id==='travar')return travar(b);if(b.id==='travcanc')return cancelarTrava();
  if(b.id==='destravar')return destravar();
  if(b.id==='excluir'){CT.erro='';CT.msg='';return pedirExcluir()}
  if(b.id==='gfichas'){CT.erro='';CT.msg='';GF.ren=null;return gerFichas()}
  if(d.gfr){GF.ren=d.gfr;gerFichas();const i=document.querySelector('#cbody input[name=nome]');if(i){i.focus();i.select()}return}
  if(d.gfx&&db.list[d.gfx]){S=db.list[d.gfx];save();render();CT.erro='';CT.msg='';return pedirExcluir()}
  if(d.xok)return excluirFicha();
  if(d.xpedir||d.xcancel)return acaoExcluir(d);
  if(b.id==='contax2'){if(GM)GM.anu=null;return fecharModal()}
  if(b.id==='exportar')return baixarJSON();
  if(d.gdest||d.glogf||d.gfav||d.ganular||d.gcteste||d.gmv)return acaoMesa(d);
  if(d.gver)return verFicha(d.gver);
  if(d.gfap||d.gfrec)return acaoJog2(d);
  if(d.gnnovo||d.gnedit||d.gnpcx||d.gncopiar||d.gndel||d.gndelok||d.gnselm||d.gnsel||d.gnseldel||d.gnseldelok||d.gncop||d.gncomp||d.gncriador||d.gnroll||d.gnativo||d.gnvis||d.gnrl||d.gnpan)return acaoNpc(d,b);
  if(d.gnresx)return nresMostra('');
  if(d.gatv){GM.atv=d.gatv;document.querySelectorAll('.chips.atv').forEach(x=>x.outerHTML=atalhoChips());return}
  if(b.id==='npcsalvar')return salvarNpcCriador(true);
  if(b.id==='npcsalvar2')return salvarNpcCriador(false);
  if(b.id==='npcsair'&&NPCED){const c=NPCED.camp;S=NPCED.voltar;NPCED=null;return abrirGM(c).then(()=>{if(GM){GM.tab='npc';render()}})}
  if(d.hedit)return editarPedido(d.hedit,b);
  if(d.hfic){const f=db.list[d.hfic];if(f){S=f;HOME=null;sessionStorage.setItem('inicio','ok');save();render();window.scrollTo({top:0})}return}
 if(d.go!==undefined)return go(d.go);
 if(d.qq!==undefined){const first=!(S.qz&&S.qz[d.qq]!==undefined);change(()=>{S.qz=S.qz||{};S.qz[d.qq]=+d.qo;S.qzOk=false});
  if(first){let n=-1;for(let k=1;k<=QZ.length;k++){const j=(+d.qq+k)%QZ.length;if(S.qz[j]===undefined){n=j;break}}
   const el=document.getElementById(n<0?'qres':'qh-'+n);el&&setTimeout(()=>el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}),60)}
  return}
 if(d.jump){const el=document.getElementById(d.jump);el&&el.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(b.id==='aplicar'){const r=rec();S.pa=r.pa;S.ph=r.ph;if(r.cl.length)setClan(r.cl[0][0]);S.qzOk=true;return go(S.step+1)}
 if(d.cla)return change(()=>setClan(d.cla));
 if(d.pa)return change(()=>swap(S.pa,d.pa,d.v,PA));
 if(d.ph)return change(()=>swap(S.ph,d.ph,d.v,PH));
 if(d.a){const{c,k,m}=d;if(d.a==='inc'&&!canInc(c,k,m))return;if(d.a==='dec'&&!canDec(c,k,m))return;const dl=d.a==='inc'?1:-1;
  return change(()=>{if(c==='hum'||c==='fdv'){S.b[c]+=dl;return}const o=m==='b'?S.b[c]:S[c];o[k]=(o[k]||0)+dl;if(!o[k])delete o[k];
   })}
 if(b.id==='rolar')return change(()=>S.sangue=1+Math.floor(Math.random()*10));
 if(b.id==='conta'){CT.erro='';CT.msg='';return abrirConta()}
 if(b.id==='camps'||b.id==='c-camps'){CT.erro='';CT.msg='';return abrirCamp()}
 if(b.id==='contax')return fecharModal();
 if(b.id==='c-sair'){SB.auth.signOut();return fecharModal()}
 if(d.ctela){CT.tela=d.ctela;CT.erro='';CT.msg='';return abrirConta()}
 if(d.ccopiar){const l=BASE+'?entrar='+d.ccopiar;(navigator.clipboard?navigator.clipboard.writeText(l):Promise.reject()).then(()=>{b.textContent='Link copiado'},()=>{b.textContent=l});return}
 if(d.capr||d.crec||d.cnovo||d.cvinc||d.cdesv)return acaoCamp(d);
 if(d.cgm)return abrirGM(d.cgm);
 if(b.id==='hinicio'){if(GM){GM=null;clearInterval(painelT);sessionStorage.removeItem('gm')}fecharModal();HOME={pronto:true};render();return window.scrollTo({top:0})}
 if(d.hpapel){HOME.papel=d.hpapel;HOME.msg='';return render()}
 if(d.hjog)return abrirComoJogador(d.hjog,!!d.nova);
 if(b.id==='hsem'){localStorage.setItem('semconta','1');HOME=null;return render()}
 if(b.id==='hlivre'){sessionStorage.setItem('inicio','ok');HOME=null;return render()}
 if(b.id==='hsair'){SB.auth.signOut();return}
 if(b.id==='gmsair')return sairGM();
 if(d.gmtab){GM.tab=d.gmtab;GM.msg='';return render()}
 if(d.retry){if(d.retry==='camp'){CT.erro='';return abrirCamp()}return render()}
 if(d.gpa){GM.pa=d.gpa;const p=document.querySelector('.gpanel');if(p){const fs=MESA.f;const t=document.createElement('div');t.innerHTML=gmPainel(fs);p.replaceWith(t.firstElementChild)}return}
 if(d.gapr||d.grec||d.gnovo||d.grem)return acaoGM(d);
 if(b.id==='d-roll')return doRoll();
 if(b.id==='rolx'){document.body.classList.remove('rol-open');return}
 if(d.qk!==undefined){const q=QUICK[+d.qk];DS.src=q[1];DS.sec=q[2];DS.dif=q[3];DS.mod=0;DS.pedido=null;DS.item=null;DS.arma=q[4]?{id:q[4],nome:q[0]}:null;DS.spec=!!(specOf());JG.aj=ajTopic();const a=document.querySelector('.jga:not(.jrol)');if(a)a.innerHTML=ajudaBox();return diceUI()}
 if(d.arq)return openArq(d.arq);
 if(d.arqt){arqT=d.arqt;return drawArq()}
 if(d.arqp)return pickArq(d.arqp);
 if(b.id==='arqx')return closeArq();
 if(d.espk)return change(()=>S.esp[d.espk]=d.espv);
 if(d.conc!==undefined)return change(()=>S.conceito=d.conc);
 if(d.ficha){document.body.classList.add('sheet-open');document.getElementById('sheet').scrollTop=0;return}
 if(b.id==='fechar'){document.body.classList.remove('sheet-open');return}
 if(b.id==='novo')return change(()=>{S=blank()});
 if(b.id==='pdf')return salvarPdf(b);
 if(b.id==='copiar'){const t=texto(),m=document.getElementById('cpmsg');const ok=()=>m.textContent='Copiado.';const no=()=>{m.textContent='Não deu para copiar: selecione o texto abaixo.';const r=document.createRange();r.selectNodeContents(document.getElementById('txt'));const s=getSelection();s.removeAllRanges();s.addRange(r)};
  try{navigator.clipboard.writeText(t).then(ok,no)}catch(x){no()}}});
document.body.addEventListener('input',e=>{const t=e.target,d=t.dataset;
 if(d.f){S[d.f]=t.value;if(d.f==='nome')render0();soft()}
 else if(d.e){S.esp[d.e]=t.value;soft()}
 else if(d.q){S.q[d.q]=t.value;soft()}
 else if(t.id==='arqf')drawArq()});
function render0(){const o=document.querySelector(`#roster option[value="${S.id}"]`);if(o)o.textContent=S.nome||'Sem nome';htitle()}
function htitle(){const n=(S.nome||'').trim();const h=document.getElementById('htitle');if(h.dataset.gm){h.innerHTML='';delete h.dataset.gm}const em=h.querySelector('em');if(n&&em)em.textContent=n;else h.innerHTML=n?`<span class="k">Criando</span><em>${esc(n)}</em>`:'Criação de personagem';document.body.classList.toggle('named',!!n);document.getElementById('hsub').textContent=n?'Volte a qualquer passo quando quiser. A ficha se preenche sozinha.':'Um passo de cada vez, sem precisar saber as regras. Sua ficha se preenche sozinha.';document.title=n?`Criando ${n} · Criação de Vampiro`:'Criação de Vampiro'}
document.body.addEventListener('change',e=>{const t=e.target;
  if(t.dataset.gmax)return mudaMax(t.dataset.gmax,t.value);
  if(t.dataset.tm){const k=t.dataset.tm,on=t.checked;return aplicarAjuste({[k]:on?1:0},(k==='torpor'?(on?'Entrou em torpor':'Saiu do torpor'):(on?'Morte Final':'Morte Final desmarcada'))).then(ok=>{if(!ok){t.checked=!on;const m=/chave inválida/i.test(CT.erro)?'Torpor e Morte Final dependem de uma atualização do servidor que ainda não foi aplicada.':CT.erro;abrirModal('Vitalidade',`<p class="cerro">${esc(m)}</p><button class="btn" id="contax2">Fechar</button>`)}render()})}
  if(t.name==='fid'&&t.closest('#f-gpanel'))GM.pf=t.value;
  if(t.id==='npcfile'&&t.files&&t.files[0])return importarNpc(t.files[0]);
  if(t.dataset.impf!==undefined&&t.files&&t.files[0])return importarFicha(t.files[0],t.dataset.impf||null);
  {const m={'d-src':'src','d-sec':'sec','d-dif':'dif','d-mod':'mod'};if(m[t.id]){DS[m[t.id]]=t.value;if(t.id==='d-src'||t.id==='d-sec'){DS.arma=null;DS.item=null}JG.aj=ajTopic();const a=document.querySelector('.jga:not(.jrol)');if(a)a.innerHTML=ajudaBox();return diceUI()}
   if(t.id==='d-spec'){DS.spec=t.checked;return diceUI()}if(t.id==='d-fv'){DS.fv=t.checked;return diceUI()}}
 if(t.dataset.s)return change(()=>S[t.dataset.s]=t.value);
 if(t.id==='roster'&&db.list[t.value]){S=db.list[t.value];save();render()}});
document.addEventListener('click',e=>{if(document.body.classList.contains('sheet-open')&&!e.target.closest('#sheet')){e.preventDefault();e.stopPropagation();document.body.classList.remove('sheet-open')}},true);
function arrows(){const n=document.getElementById('steps');const l=n.scrollLeft>4,r=n.scrollLeft+n.clientWidth<n.scrollWidth-4;document.getElementById('sl').classList.toggle('show',l);document.getElementById('sr').classList.toggle('show',r)}
document.getElementById('steps').addEventListener('scroll',arrows,{passive:true});
document.getElementById('sl').addEventListener('click',e=>{e.stopPropagation();const n=document.getElementById('steps');n.scrollBy({left:-n.clientWidth*.7})});
document.getElementById('sr').addEventListener('click',e=>{e.stopPropagation();const n=document.getElementById('steps');n.scrollBy({left:n.clientWidth*.7})});
const setBar=()=>{const pb=document.getElementById('pedbar'),ph=pb&&!pb.hidden&&getComputedStyle(pb).position==='sticky'?pb.offsetHeight:0,ds=document.documentElement.style;ds.setProperty('--pedh',ph+'px');ds.setProperty('--barh',(document.getElementById('topbar').offsetHeight+ph)+'px');arrows()};
addEventListener('resize',setBar);{const ro=new ResizeObserver(setBar);ro.observe(document.getElementById('topbar'));const pb=document.getElementById('pedbar');if(pb)ro.observe(pb)}
const mq=matchMedia('(max-width:900px)');mq.addEventListener?.('change',e=>{if(!e.matches)document.body.classList.remove('sheet-open')});
document.addEventListener('keydown',e=>{if(e.key==='Tab'){const m=[...document.querySelectorAll('.modal')].find(x=>!x.hidden);if(m){const f=[...m.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(x=>x.offsetParent!==null);if(f.length){const a=f[0],z=f[f.length-1];if(!m.contains(document.activeElement)){e.preventDefault();a.focus()}else if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}}}if(e.key==='Escape'){if(document.body.classList.contains('rol-open')){document.body.classList.remove('rol-open');return}if(!document.getElementById('arqm').hidden)return closeArq();if(!document.getElementById('contam').hidden)return fecharModal();document.body.classList.remove('sheet-open')}});
document.documentElement.classList.toggle('touch',matchMedia('(pointer:coarse)').matches);
/* ===== v1.1: modo jogo, XP, pedidos de teste, área do mestre, NPCs ===== */
let V11=null;// banco já tem a migração v1.1? (null = ainda não conferido)
async function detectaV11(){if(!SB||!USER){V11=false;return false}if(V11!==null)return V11;try{const r=await SB.from('fichas').select('travada').limit(1);V11=!r.error}catch(e){V11=false}return V11}
const HABA={pro:'per',esp:'des',bri:'des',esq:'des',emp:'per',exp:'car',inti:'man',lid:'car',man:'rac',lab:'man',ani:'car',ofi:'des',con:'des',eti:'car',fog:'des',bra:'des',perf:'car',seg:'des',fur:'des',sob:'per',aca:'int',comp:'int',fin:'int',inv:'per',lei:'int',lin:'int',med:'int',ocu:'int',pol:'int',cie:'int'};
const ATTRL=Object.values(ATTR).flatMap(g=>g.t),HABL=Object.values(HAB).flatMap(g=>g.t);
const PEN=[0,0,1,1,2,2,5,99];
const VITN=['Escoriado','Machucado','Ferido','Ferido gravemente','Espancado','Aleijado','Incapacitado'];
function EST(){const e=S.estado=S.estado||{};if(e.sangue==null)e.sangue=S.sangue||0;if(e.fdv==null)e.fdv=fdv();e.sangue=Math.max(0,Math.floor(+e.sangue)||0);e.fdv=Math.max(0,Math.floor(+e.fdv)||0);if(!e.dano||typeof e.dano!=='object')e.dano={};for(const k of['c','l','a'])e.dano[k]=Math.max(0,+e.dano[k]||0);return e}
const danoN=()=>{const d=EST().dano;return Math.min(7,d.c+d.l+d.a)};
const penal=()=>PEN[danoN()];
const comFicha=(d,fn)=>{const old=S;try{S=fichaSegura(d);return fn()}finally{S=old}};
const fichaNome=f=>esc((f&&(f.nome||(f.dados&&f.dados.nome)))||'Sem nome');
const STF={pendente:'Esperando o mestre',ativa:'Na campanha',exclusao_pendente:'Exclusão pendente',trava_pendente:'Esperando o mestre colocar em jogo'};
let JG={tab:'ficha',aj:'rolar'};
const podeXP=()=>!!(USER&&V11&&S.cloudId&&S.campanhaId&&S.status==='ativa');
/* --- ajuda contextual (resumos próprios, sem copiar o livro) --- */
const AJV={rolar:['Como rolar','Junte um Atributo e uma Habilidade e role essa quantidade de dados de 10 lados. Cada dado que tirar o número da dificuldade ou mais conta como um sucesso. Um sucesso já basta para conseguir. Quanto mais sucessos, melhor o resultado.'],dif:['Dificuldade','Vai de 2 a 10 e quem define é o mestre. O normal é 6. Uma tarefa fácil fica em 4 ou 5, uma difícil em 7 ou 8, e 9 ou 10 é quase impossível.'],um:['O 1 cancela','Cada 1 que sair apaga um sucesso. Se todos os sucessos forem apagados, a ação simplesmente falha.'],critica:['Falha crítica','Acontece quando nenhum dado dá sucesso e sai pelo menos um 1. Aí não é só falhar: algo dá errado de verdade, e o mestre decide o quê.'],espec:['Especialização','Ela aparece quando uma característica chega a 4. Se a rolagem tiver a ver com a especialização, cada 10 conta como sucesso e é rolado de novo. Um novo sucesso nessa segunda rolagem também vale.'],fdvrol:['Força de Vontade na rolagem','Antes de rolar, você pode gastar 1 ponto de Força de Vontade para ganhar 1 sucesso garantido. Esse sucesso não é apagado por 1. O limite é 1 ponto por turno.'],pen:['Penalidade por ferimento','A partir de Machucado, você perde dados em toda rolagem: −1, −2 ou −5, conforme a linha marcada na Vitalidade. Se a parada chegar a zero, não há como rolar.'],tipos:['Tipos de dano','O dano de contusão vem de soco, queda e pancada, e o vampiro quase não sente. Em vampiros, tiro também causa contusão, a menos que acerte a cabeça. O dano letal vem de faca, espada e tiro na cabeça. O dano agravado vem de fogo, sol e presas ou garras de vampiros e outras criaturas sobrenaturais. Esse é o perigoso.'],absorver:['Absorver dano','Depois de sofrer o golpe, role Vigor, mais Fortitude se tiver, contra dificuldade 6. Cada sucesso anula um nível de dano. Vampiros absorvem contusão e letal assim. O dano agravado só se absorve com Fortitude.'],contusao:['Contusão em vampiros','O que sobra de contusão depois da absorção cai pela metade, arredondando para baixo.'],niveis:['Os níveis de Vitalidade','São sete: Escoriado, Machucado, Ferido, Ferido gravemente, Espancado, Aleijado e Incapacitado. Cada nível de dano marca uma linha. Abaixo de Incapacitado, o vampiro entra em torpor. Se o dano for agravado, ele pode ser destruído.'],curar:['Curar','Gaste 1 ponto de sangue para curar 1 nível de contusão ou de dano letal. Para curar 1 nível de dano agravado, são 5 pontos de sangue e um dia inteiro de descanso. No fim desse dia, dá para curar mais níveis agravados, cada um por 5 pontos de sangue e 1 de Força de Vontade.'],reserva:['Reserva de sangue','É o sangue que o vampiro tem no corpo. O máximo e o quanto dá para gastar por turno dependem da Geração. Todo anoitecer, ao acordar, você perde 1 ponto.'],gastar:['No que gastar','1 ponto pode curar 1 nível de dano (não agravado), dar +1 em Força, Destreza ou Vigor até o fim da cena, ou ativar uma Disciplina que peça sangue.'],baixo:['Sangue baixo','Com fome, o sangue chama a Besta. Sentir o cheiro de sangue pede um teste de Autocontrole com dificuldade 3. Ver sangue pede dificuldade 4, e sentir o gosto pede 6. O mestre decide quando o personagem está com fome e pode subir a dificuldade se a fome for grande. Você nunca rola mais dados de Autocontrole do que os pontos de sangue que tem.'],alim:['Alimentação','Cada ponto de sangue que você bebe de um mortal sai da vida dele. Beber demais mata, e matar pesa na Humanidade.'],frenesi:['Frenesi','Fome, raiva ou humilhação podem acordar a Besta. Role Autocontrole contra a dificuldade que o mestre definir, em geral de 6 a 8. Cada sucesso segura a Besta por um turno, e com 5 sucessos somados você vence o impulso. Se falhar, a Besta assume e o personagem ataca, foge ou se alimenta sem pensar. Numa falha crítica, o frenesi dura até o mestre encerrar.'],rot:['Rötschreck (pânico)','É o medo animal de fogo e de sol. Diante deles, role Coragem. Se falhar, o personagem foge de qualquer jeito, sem ligar para quem fica para trás.'],clas:['Brujah e Gangrel','O Brujah resiste ao frenesi com +2 de dificuldade. Cada frenesi deixa um traço animal no Gangrel.'],hum:['Humanidade: o que é','Mede o quanto o vampiro ainda é gente. Começa em Consciência + Autocontrole. Quanto mais baixa, mais perto da Besta ele fica.'],cons:['Perder Humanidade','Depois de um ato grave, o mestre pede um teste de Consciência. Se falhar, você perde 1 ponto de Humanidade. Quanto mais alta a Humanidade, menores os atos que já pedem teste.'],fdv:['Força de Vontade','Começa igual à Coragem. Gaste para ganhar 1 sucesso garantido ou para resistir a um impulso por um turno. Ela se recupera quando o personagem age de acordo com a Natureza, ou quando o mestre decidir.'],xp:['Aprimorar','Gaste XP para subir as características do personagem. O custo de cada ponto aparece ao lado da característica. Para subir dois pontos, compre um de cada vez. O mestre vê cada compra e pode anular uma delas.'],pedido:['Teste pedido pelo mestre','O mestre escolheu a característica e a dificuldade. Você só aperta Rolar, e pode gastar Força de Vontade se quiser. O resultado vai direto para o mestre.'],secreta:['Rolagem secreta (mestre)','Só você vê o resultado. Use quando o jogador não deve saber se acertou, como ao procurar uma pista escondida.']};
const AJG={rolar:['rolar','dif','um','critica'],espec:['espec'],fdv:['fdvrol','fdv'],sangue:['reserva','gastar','baixo','alim'],vit:['tipos','pen','niveis','curar','contusao'],absorver:['absorver','contusao','tipos'],frenesi:['frenesi','clas','baixo'],rot:['rot'],cons:['cons','hum'],hum:['hum','cons'],xp:['xp'],pedido:['pedido','rolar','fdvrol'],secreta:['secreta']};
const AJSEC=[['Rolagem',['rolar','dif','um','critica','espec','fdvrol','pen']],['Dano e Vitalidade',['tipos','absorver','contusao','niveis','curar']],['Sangue',['reserva','gastar','baixo','alim']],['Frenesi e Rötschreck',['frenesi','rot','clas']],['Humanidade e Força de Vontade',['hum','cons','fdv']],['Experiência',['xp']]];
const AJ=Object.fromEntries(Object.keys(AJG).map(k=>[k,[AJV[AJG[k][0]][0],'']]));
function ajTopic(){const s=DS.src||'',x=DS.sec||'';if(DS.pedido)return 'pedido';if(s==='vir:auto')return 'frenesi';if(s==='vir:cor')return 'rot';if(s==='vir:cons')return 'cons';if(s==='hum:x')return 'hum';if(s==='fdv:x')return 'fdv';if(s==='attr:vig'&&(x===''||x==='disc:for'))return 'absorver';return 'rolar'}
function ajudaBox(){const k=JG.aj||'rolar';let h;const ver='<button class="linkb" data-jtab="ajuda">Ver todas as regras rápidas</button>';
 if(k.startsWith('disc:')){const dk=k.slice(5),d=DISC[dk];h=`<h3>${d[0]}</h3><p>${esc(d[1])} ${DISCX[dk]||''}</p><ul class="lv">${d[2].map((l,i)=>`<li style="${i<discVal(dk)?'color:var(--ink)':''}">Nível ${i+1}. ${l}</li>`).join('')}</ul><p>Usar uma Disciplina pode custar sangue, Força de Vontade ou só a ação. Os detalhes de cada poder estão no livro básico.</p><p>Algumas Disciplinas (Rapidez, Fortitude e Potência) não são roladas: elas somam dados ou sucessos.</p>`}
 else h=(AJG[k]||AJG.rolar).map((v,i)=>`<${i?'h4 class="bh"':'h3'}>${AJV[v][0]}</${i?'h4':'h3'}><p>${AJV[v][1]}</p>`).join('');
 return `${h}<p class="mut">Na dúvida, vale o que o mestre decidir.</p>${ver}`}

/* --- v1.2: ajustes de Sangue, Força de Vontade e dano, com motivo e log --- */
const MOTA={'sangue-':['Despertar (nova noite)','Aumentar Força, Destreza ou Vigor','Ativar Disciplina','Outro'],'sangue+':['Alimentação','Outro'],'fdv-':['Resistir a um impulso','Outro'],'fdv+':['Agiu de acordo com a Natureza','Decisão do mestre','Outro']};
function abrirAjuste(a){const e=EST(),g=geracao();JG.aj=a.startsWith('sangue')?'sangue':a.startsWith('fdv')?'fdv':'vit';
 const mot=l=>`<label>Motivo<select class="in" name="motivo">${l.map(x=>`<option>${x}</option>`).join('')}</select></label><label>Detalhe (opcional)<input type="text" name="det" maxlength="80"></label>`;
 const qt=(max,v=1)=>`<label>Quantos pontos<input type="number" name="n" min="1" max="${Math.max(1,max)}" value="${Math.min(v,Math.max(1,max))}" required></label>`;
 const tit={'sangue-':'Gastar sangue','sangue+':'Ganhar sangue','fdv-':'Gastar Força de Vontade','fdv+':'Recuperar Força de Vontade',dano:'Tomar dano',cura:'Curar dano'}[a];
 let h='';
 if(a==='sangue-')h=e.sangue<1?'<p>Sua reserva de sangue está vazia.</p>':qt(Math.min(e.sangue,GEN[g][1]))+`<p class="mut">Pela sua Geração (${g}ª), você gasta até ${GEN[g][1]} ponto${GEN[g][1]>1?'s':''} de sangue por turno.</p>`+mot(MOTA[a]);
 if(a==='sangue+')h=e.sangue>=GEN[g][0]?'<p>Sua reserva já está cheia.</p>':qt(GEN[g][0]-e.sangue)+mot(MOTA[a]);
 if(a==='fdv-')h=e.fdv<1?'<p>Você não tem Força de Vontade temporária para gastar.</p>':qt(e.fdv)+mot(MOTA[a])+'<p class="mut">Para usar na rolagem, marque a opção no rolador: o ponto sai sozinho.</p>';
 if(a==='fdv+')h=e.fdv>=fdv()?'<p>A Força de Vontade temporária já está no máximo (igual à permanente).</p>':qt(fdv()-e.fdv)+mot(MOTA[a]);
 if(a==='dano')h=`${danoN()>=7?'<p class="cerro">O personagem já está Incapacitado. Mais dano de contusão ou letal leva ao torpor; dano agravado leva à Morte Final.</p>':''}<label>Tipo<select class="in" name="tipo"><option value="c">Contusão (soco, queda)</option><option value="l">Letal (faca, tiro)</option><option value="a">Agravado (fogo, sol, garras, presas)</option></select></label><label>Dano do ataque (níveis, antes da absorção)<input type="number" name="n" min="1" max="30" value="1" required></label><label class="chk"><input type="checkbox" name="abs" checked> <span id="cabs"></span></label>${armHTML()}<p class="mut" id="cdano"></p><label>O que aconteceu (opcional)<input type="text" name="det" maxlength="80"></label>`;
 if(a==='cura'){const d=e.dano;h=!danoN()?'<p>Não há dano para curar.</p>':`<label>Tipo<select class="in" name="tipo">${d.c?'<option value="c">Contusão</option>':''}${d.l?'<option value="l">Letal</option>':''}${d.a?'<option value="a">Agravado</option>':''}</select></label>${qt(7)}<label class="chk"><input type="checkbox" name="sangue" checked> Pagar com sangue</label><p id="ccura" class="mut"></p>`}
 abrirModal(tit,`${aviso()}<form id="f-ajuste" class="cform" data-a="${a}">${h}<div class="nav" style="justify-content:flex-start;margin-top:4px">${/<label/.test(h)?'<button class="btn pri">Confirmar</button>':''}<button class="btn" type="button" id="contax2">${/<label/.test(h)?'Cancelar':'Fechar'}</button></div></form>`);custoCura()}
const absN=t=>t==='a'?srcVal('disc:for'):srcVal('attr:vig')+srcVal('disc:for');
function dicaDano(f){const t=f.tipo.value,k=absN(t)+armSoma(f),el=document.getElementById('cabs'),d=document.getElementById('cdano');if(!el)return;
 const ar=armSoma(f)?' + armadura':'';el.textContent=t==='a'?(k?`Rolar absorção: Fortitude${ar}, ${k} dado${k>1?'s':''}, dif. 6`:'Sem Fortitude nem armadura: dano agravado não pode ser absorvido'):`Rolar absorção: Vigor + Fortitude${ar}, ${k} dado${k>1?'s':''}, dif. 6`;
 f.abs.disabled=!k;if(!k)f.abs.checked=false;d.textContent=t==='c'?'Contusão contra vampiro: depois da absorção, o dano cai pela metade (arredonda para baixo).':t==='a'?'Agravado: só Fortitude absorve.':'Letal: Vigor + Fortitude absorvem.'}
function custoCura(){const f=document.getElementById('f-ajuste');if(f&&f.dataset.a==='dano')return dicaDano(f);if(!f||f.dataset.a!=='cura')return;const el=document.getElementById('ccura');const t=f.tipo&&f.tipo.value,n=Math.max(1,Math.min(+f.n.value||1,EST().dano[t]||0)),c=t==='a'?5*n:n;
 el.textContent=f.sangue.checked?`Custa ${c} ponto${c>1?'s':''} de sangue${t==='a'?' e um dia inteiro de descanso por nível':''}. Você tem ${EST().sangue}.`:'Sem gastar sangue (descanso ou decisão do mestre).'}
async function enviarAjuste(f){const a=f.dataset.a,v=new FormData(f),n=Math.max(1,+v.get('n')||1),det=String(v.get('det')||'').trim();let mud={},mot='';const e=EST();CT.erro='';
 if(a==='sangue-'){const lim=GEN[geracao()][1];if(n>lim){CT.erro=`Pela sua Geração, o limite é ${lim} ponto${lim>1?'s':''} de sangue por turno.`;return abrirAjuste(a)}mud.sangue=-Math.min(n,e.sangue);mot=v.get('motivo')}
 if(a==='sangue+'){mud.sangue=n;mot=v.get('motivo')}
 if(a==='fdv-'){mud.fdv=-Math.min(n,e.fdv);mot=v.get('motivo')}
 if(a==='fdv+'){mud.fdv=n;mot=v.get('motivo')}
 if(a==='dano'){const t=v.get('tipo');let k=absN(t),suc=0,dd='';
  const arms=v.getAll('arm').map(String),ka=arms.reduce((a,id)=>{const e=eqL().find(y=>y.id===id);return a+(e?e.abs:0)},0);k=k+ka;
  if(v.get('abs')&&k>0){let sv=null;
   if(USER&&V11&&S.cloudId){let r;try{r=await SB.rpc('rolar_equip',{p_sessao:SID,p_ficha:S.cloudId,p_acao:'absorver',p_tipo:t,p_armaduras:arms})}catch(e){r={error:{}}}if(!r.error&&r.data)sv=r.data}
   if(!sv&&!ka)sv=await rolarServidor({n:k,dif:6,spec:false,fv:false,desc:'Absorção de dano '+{c:'de contusão',l:'letal',a:'agravado'}[t],src:t==='a'?'disc:for':'attr:vig',sec:t==='a'?'':'disc:for',mod:0});
   if(sv&&!sv.erro){suc=Math.max(0,sv.acertos||0);dd=(sv.dados||[]).join(' ')}else{const r=rollPool(k,6,false);suc=r.suc;dd=r.dados.join(' ')}}
  let dano=Math.max(0,n-suc);const antes=dano;if(t==='c')dano=Math.floor(dano/2);
  const cabe=7-danoN(),marca=Math.min(dano,cabe),sobra=dano-marca;mud[t]=marca;
  if(sobra>0){if(t==='a')mud.morte=1;else mud.torpor=1}
  mot=('Dano '+{c:'de contusão',l:'letal',a:'agravado'}[t]+` ${n}`+(v.get('abs')&&k?`, absorveu ${suc}`:'')+(t==='c'?', metade':'')+` = ${dano}`).slice(0,80);
  DANO={n,suc,dd,antes,dano,t,sobra,k:v.get('abs')&&k?k:0};if(!marca&&!sobra){const motivo=(mot+(det?': '+det:'')).slice(0,120);fecharModal();return mostraDano()}}
 if(a==='cura'){const t=v.get('tipo'),k=Math.min(n,e.dano[t]||0);mud[t]=-k;mot='Curar dano';if(v.get('sangue')){const c=t==='a'?5*k:k;if(c>e.sangue){CT.erro=`Falta sangue: curar custa ${c} e você tem ${e.sangue}.`;return abrirAjuste(a)}const lim=GEN[geracao()][1];if(t!=='a'&&c>lim){CT.erro=`Pela sua Geração, você gasta até ${lim} ponto${lim>1?'s':''} de sangue por turno: cure ${lim} ${lim>1?'níveis':'nível'} agora e o resto nos próximos turnos.`;return abrirAjuste(a)}mud.sangue=-c;mot='Curar dano com sangue'}}
 if(mot==='Outro'&&!det){CT.erro='Diga o motivo no campo Detalhe.';return abrirAjuste(a)}
 const motivo=(mot==='Outro'?det:mot+(det?': '+det:'')).slice(0,120);
 const ok=await aplicarAjuste(mud,motivo);if(!ok)return abrirAjuste(a);fecharModal();render();if(a==='dano')mostraDano()}
let DANO=null;function mostraDano(){const d=DANO;if(!d)return;const tp={c:'contusão',l:'letal',a:'agravado'}[d.t];
 abrirModal('Dano recebido',`<p>Ataque: <b>${d.n}</b> de ${tp}.</p>${d.k?`<p>Absorção (${d.k} dado${d.k>1?'s':''}, dif. 6): ${d.dd?`<span class="mut">[${esc(d.dd)}]</span> `:''}<b>${d.suc}</b> sucesso${d.suc===1?'':'s'}.</p>`:''}${d.t==='c'?`<p>Contusão pela metade: ${d.antes} → <b>${d.dano}</b>.</p>`:''}<p class="${d.dano?'cerro':'cok'}">${d.dano?`${d.dano} ${d.dano>1?'níveis':'nível'} de dano marcado${d.dano>1?'s':''}.`:'Nenhum dano: o ataque foi absorvido.'}${d.sobra?` O dano passou de Incapacitado: ${d.t==='a'?'<b>Morte Final</b>.':'<b>torpor</b>.'}`:''}</p><div class="nav" style="justify-content:flex-start"><button class="btn" id="contax2">Fechar</button></div>`);DANO=null}
async function aplicarAjuste(mud,motivo,fid){
 if(USER&&V11&&(fid||S.cloudId)){let r;try{r=await SB.rpc('ajustar_estado',{p_ficha:fid||S.cloudId,p_mudancas:mud,p_motivo:motivo})}catch(e){r={error:{message:'Sem conexão. Nada foi alterado.'}}}
  if(!r.error){if(!fid&&r.data){S.estado=r.data;EST();db.list[S.id]=S;try{localStorage.setItem('jejum-fichas-v1',JSON.stringify(db))}catch(e){}}return true}
  if(r.error.code!=='PGRST202'||fid){CT.erro=traduz(r.error.message);if(fid){GM.erro=1;GM.msg=CT.erro}return false}}
 if(fid)return false;const e=EST(),g=geracao();
 if(mud.sangue)e.sangue=Math.max(0,Math.min(GEN[g][0],e.sangue+mud.sangue));if(mud.fdv)e.fdv=Math.max(0,Math.min(fdv(),e.fdv+mud.fdv));
 for(const k of['c','l','a'])if(mud[k]){e.dano[k]=Math.max(0,e.dano[k]+mud[k]);while(danoN()>7&&e.dano[k]>0)e.dano[k]--}
 for(const k of['torpor','morte'])if(k in mud)e[k]=!!mud[k];
 save();return true}
/* --- ficha de jogo --- */
function fichaJogo(ro){const c=clan(),g=geracao(),e=EST();
 const rb=(x,lab)=>NPCRB?`<button class="rb" data-gnrl="${x}" data-gnid="${NPCRB}" aria-label="Rolar ${esc(lab)}" title="Rolar ${esc(lab)}">🎲</button>`:ro?'':`<button class="rb" data-rl="${x}" aria-label="Rolar ${esc(lab)}" title="Rolar ${esc(lab)}">🎲</button>`;
 const sp=k=>S.esp[k]?`<em>${esc(S.esp[k])}</em>`:'';
 const row=(x,n,val,max,spk)=>`<div class="jr"><span>${esc(n)}${spk&&val>=4?sp(spk):''}</span>${dots(val,val,max||5)}${rb(x,n)}</div>`;
 const bt=(a,t)=>ro?'':`<button data-aju="${a}">${t}</button>`;
 const d=e.dano,cx=[...Array(d.a).fill('a'),...Array(d.l).fill('l'),...Array(d.c).fill('c')].slice(0,7),n=danoN();
 const hb=`<div class="hb" aria-label="Vitalidade: ${n} de 7 níveis de dano">${VITN.map((v,i)=>`<i class="${cx[i]||''}" title="${v}">${cx[i]==='a'?'✱':cx[i]==='l'?'X':cx[i]==='c'?'/':''}</i>`).join('')}</div>`;
 const pen=n?`${VITN[n-1]}${n===7?': não pode agir':PEN[n]?`: −${PEN[n]} dado${PEN[n]>1?'s':''}`:': sem penalidade'}`:'Sem dano';
 const ds=discs().filter(k=>discVal(k));
 const cntl=`<div class="cntl"><span><b>Sangue</b> ${+e.sangue||0}<small>/${GEN[g][0]}</small></span><span><b>FV</b> ${+e.fdv||0}<small>/${fdv()}</small></span><span><b>Vitalidade</b> ${hb}<small>${pen}</small></span></div>`;
 return `<div class="who jw"><span><u>Clã</u>${c?c[1]:'—'}</span><span><u>Geração</u>${g}ª</span><span><u>Natureza</u>${esc(S.nat)||'—'}</span><span><u>Comportamento</u>${esc(S.com)||'—'}</span><span><u>Conceito</u>${esc(S.conceito)||'—'}</span><span><u>Jogador</u>${esc(S.jogador)||'—'}</span></div>
${ro?cntl:`<div class="cnts"><div class="cnt3"><b>Sangue</b> <small class="mut">reserva atual</small><div class="pm"><b class="v">${e.sangue}</b><small>de ${GEN[g][0]} (máximo pela Geração) · gasta até ${GEN[g][1]} por turno</small></div><div class="pm pmb">${bt('sangue-','Gastar')}${bt('sangue+','Ganhar')}</div></div>
<div class="cnt3"><b>Força de Vontade</b><div class="fvp"><span>Permanente</span>${dots(fdv(),fdv(),10)}<small>${fdv()}: o máximo</small></div><div class="fvp"><span>Temporária</span><span class="box sqk">${Array.from({length:fdv()},(_,i)=>`<i class="${i<e.fdv?'f':''}"></i>`).join('')}</span><small>${e.fdv} para gastar</small></div><div class="pm pmb">${bt('fdv-','Gastar')}${bt('fdv+','Recuperar')}</div></div>
<div class="cnt3"><b>Vitalidade</b> <small class="mut">${pen}</small>${ro?hb:`<div class="hbv" aria-label="Vitalidade: ${n} de 7 níveis de dano">${VITN.map((v,i)=>`<div class="hbl${i<n?' on':''}"><i class="${cx[i]||''}">${cx[i]==='a'?'✱':cx[i]==='l'?'X':cx[i]==='c'?'/':''}</i><span>${v}</span><small>${PEN[i+1]>=99?'não age':PEN[i+1]?'−'+PEN[i+1]:'0'}</small></div>`).join('')}</div>`}${ro?(e.torpor||e.morte?`<p class="cerro" style="margin:4px 0 0">${e.morte?'Morte Final':'Em torpor'}</p>`:''):`<div class="tmb"><label class="chk"><input type="checkbox" data-tm="torpor"${e.torpor?' checked':''}${S.campanhaId&&e.torpor?' disabled title="Só o mestre tira do torpor"':''}> Torpor</label><label class="chk"><input type="checkbox" data-tm="morte"${e.morte?' checked':''}${S.campanhaId&&e.morte?' disabled title="Só o mestre desfaz a Morte Final"':''}> Morte Final</label></div>`}<div class="pm pmb">${bt('dano','Tomar dano')}${bt('cura','Curar')}</div></div></div>`}
<h3>Atributos</h3><div class="g3 jg3">${Object.values(ATTR).map(x=>`<div><h5 class="bh">${x.n}</h5>${x.t.map(t=>row('attr:'+t[0],t[1],attrVal(t[0]),5,'a'+t[0])).join('')}</div>`).join('')}</div>
<h3>Habilidades</h3><div class="g3 jg3">${Object.values(HAB).map(x=>`<div><h5 class="bh">${x.n}</h5>${x.t.filter(t=>!ENX||habVal(t[0])).map(t=>row('hab:'+t[0],t[1],habVal(t[0]),5,'h'+t[0])).join('')||'<p class="mut">Nenhuma.</p>'}</div>`).join('')}</div>${ENX?'<p class="mut" style="font-size:14px">Habilidades zeradas ficam ocultas na Mesa.</p>':''}
<div class="g3 jg3"><div><h3>Disciplinas</h3>${ds.map(k=>`<div class="jr"><span>${DISC[k][0]}</span>${dots(discVal(k),discVal(k))}${ro?'':`<button class="rb" data-aj="disc:${k}" aria-label="O que faz ${DISC[k][0]}" title="O que faz">?</button>`}</div>`).join('')||'<p class="mut">Nenhuma.</p>'}</div>
<div><h3>Antecedentes</h3>${ANT.filter(a=>antVal(a[0])).map(a=>`<div class="jr"><span>${a[1]}</span>${dots(antVal(a[0]),antVal(a[0]))}</div>`).join('')||'<p class="mut">Nenhum.</p>'}</div>
<div><h3>Virtudes</h3>${VIR.map(x=>row('vir:'+x[0],x[1],virVal(x[0]))).join('')}${row('hum:x','Humanidade',hum(),10)}${row('fdv:x','Força de Vontade',fdv(),10)}</div></div>
${equipHTML(ro)}
${c?`<p class="mut" style="margin-top:12px"><b>Fraqueza:</b> ${c[4]}${S.presa?' Presa: '+esc(S.presa)+'.':''}</p>`:''}`}
function telaJogoFicha(){const st=S.campanhaId&&S.status&&S.status!=='ativa'?`<p class="cerro">${STF[S.status]||''}</p>`:'';
 return `${head('Ficha',S.campanhaId&&CAMPS[S.campanhaId]?pill(esc(CAMPS[S.campanhaId].nome),0):'')}${st}${golpesJog()}${fichaJogo(false)}
<div class="nav" style="justify-content:flex-start"><button class="btn" id="pdf">Ficha para imprimir (PDF)</button><button class="btn" id="exportar">Exportar ficha (JSON)</button><button class="btn" id="copiar">Copiar em texto</button>${!S.campanhaId?'<button class="btn ghost" id="destravar">Voltar para a criação</button>':''}<span id="pdfmsg" class="mut" role="status"></span><span id="cpmsg" class="mut" role="status"></span></div><pre class="out" id="txt" hidden>${esc(texto())}</pre>`}
/* --- aprimorar (XP) --- */
let XPD={ficha:null,saldo:0,l:[],erro:''};
async function carregarXP(){if(!podeXP())return;const id=S.cloudId;const {data,error}=await SB.from('xp_lancamentos').select('id,tipo,valor,cat,chave,de,para,motivo,anulado,criado_em').eq('ficha_id',id).order('criado_em',{ascending:false}).limit(300);
 if(S.cloudId!==id)return;XPD={ficha:id,saldo:(data||[]).reduce((a,x)=>a+(x.valor||0),0),l:data||[],erro:error?'Não deu para carregar a experiência.':''};if(S.travada&&!GM&&!HOME)render()}
function valCat(cat,k){return cat==='attr'?attrVal(k):cat==='hab'?habVal(k):cat==='disc'?discVal(k):cat==='virt'?virVal(k):cat==='antec'?antVal(k):cat==='hum'?hum():fdv()}
function custoXP(cat,k){const val=valCat(cat,k),max=cat==='hum'||cat==='fdv'?10:5;if(val>=max)return null;if(cat==='attr'&&k==='apa'&&nos())return null;
 if(cat==='attr')return val*4;if(cat==='hab')return val?val*2:3;if(cat==='disc'){if(!val)return 10;return S.cla==='cai'?val*6:discs().includes(k)&&S.cla!=='cai'?val*5:val*7}
 if(cat==='virt'||cat==='hum')return val*2;if(cat==='fdv')return val;return null}
const nomeCat=(cat,k)=>cat==='attr'?(ATTRL.find(a=>a[0]===k)||[,k])[1]:cat==='hab'?(HABL.find(a=>a[0]===k)||[,k])[1]:cat==='disc'?(DISC[k]||[k])[0]:cat==='virt'?(VIR.find(a=>a[0]===k)||[,k])[1]:cat==='antec'?(ANT.find(a=>a[0]===k)||[,k])[1]:cat==='hum'?'Humanidade':cat==='fdv'?'Força de Vontade':k;
function xpHist(l,mestre){const N=x=>esc(nomeCat(x.cat,x.chave)),D=x=>new Date(x.criado_em).toLocaleDateString('pt-BR');
 return `<ul class="xpl">${l.map(x=>`<li><span>${x.tipo==='ganho'?`<b>+${x.valor} XP</b>${x.motivo?' · '+esc(x.motivo):''} · ${D(x)}`:x.tipo==='compra'?`<b>−${-x.valor} XP</b> · ${N(x)} ${x.de}→${x.para}${x.anulado?' <span class="pill bad">anulada</span>':''} · ${D(x)}`:x.tipo==='anulacao'?`<b>Anulada pelo mestre:</b> +${x.valor} XP devolvido · ${N(x)} voltou para ${x.de} · ${D(x)}`:`<b>Bônus do mestre:</b> ${N(x)} ${x.para>x.de?'+1':'−1'} · concedido pelo mestre${x.motivo?' · '+esc(x.motivo):''} · ${D(x)}`}</span>${mestre&&mestre.has(x.id)?`<button class="chip" data-ganular="${x.id}" data-n="${-x.valor}" data-c="${N(x)}" data-a="${x.de}">Anular</button>`:''}</li>`).join('')||'<li class="mut">Nenhum XP ainda. O mestre envia XP ao fim das sessões.</li>'}</ul>`}
function telaApr(){if(XPD.ficha!==S.cloudId){carregarXP();return `${head('Aprimorar')}<p class="mut">Carregando…</p>`}
 const sd=XPD.saldo;const it=(cat,k,n)=>{const c=custoXP(cat,k),val=valCat(cat,k);return `<div class="jr"><span>${esc(n)}</span>${dots(val,val,cat==='hum'||cat==='fdv'?10:5)}${c==null?`<small class="mut">No máximo (${cat==='hum'||cat==='fdv'?10:5})</small>`:sd>=c?`<button class="chip" data-xpc="${cat}" data-xpk="${k}">+1 (${c} XP)</button>`:`<button class="chip" disabled>${c} XP · faltam ${c-sd}</button>`}</div>`};
 const outras=Object.keys(DISC).filter(k=>!discs().includes(k)||S.cla==='cai');
 return `${head('Aprimorar',pill('Você tem '+sd+' XP.',sd>0?0:1))}${XPD.erro?`<p class="cerro">${XPD.erro}</p>`:''}${JG.msg?`<p class="${JG.erro?'cerro':'cok'}" role="status">${esc(JG.msg)}</p>`:''}
<p>Gaste XP para subir as características do personagem. O custo de cada ponto aparece ao lado da característica. Para subir dois pontos, compre um de cada vez. O mestre vê cada compra e pode anular uma delas.</p><p class="mut">Antecedentes não se compram com XP. Só o mestre concede. <button class="linkb" data-jtab="ajuda">Como funciona o custo</button></p>
<h3>Atributos</h3><div class="g3 jg3 jxp">${Object.values(ATTR).map(g=>`<div>${g.t.map(t=>it('attr',t[0],t[1])).join('')}</div>`).join('')}</div>
<h3>Habilidades</h3><div class="g3 jg3 jxp">${Object.values(HAB).map(g=>`<div>${g.t.map(t=>it('hab',t[0],t[1])).join('')}</div>`).join('')}</div>
<div class="g3 jg3 jxp"><div><h3>Disciplinas${S.cla==='cai'?'':' do clã'}</h3>${(S.cla==='cai'?[]:discs()).map(k=>it('disc',k,DISC[k][0])).join('')}${S.cla==='cai'?outras.map(k=>it('disc',k,DISC[k][0])).join(''):`<details><summary>Fora do clã (custo maior)</summary>${outras.map(k=>it('disc',k,DISC[k][0])).join('')}</details>`}</div>
<div><h3>Virtudes</h3>${VIR.map(x=>it('virt',x[0],x[1])).join('')}<p class="mut" style="font-size:13px">Comprar Virtude não muda Humanidade nem Força de Vontade.</p></div>
<div><h3>Humanidade e Força de Vontade</h3>${it('hum','x','Humanidade')}${it('fdv','x','Força de Vontade')}</div></div>
<h3>Histórico de experiência</h3>${xpHist(XPD.l)}`}
function confirmaXP(cat,k){const c=custoXP(cat,k),a=valCat(cat,k);if(c==null)return;if(XPD.saldo<c){JG.erro=1;JG.msg=`Falta XP: esta compra custa ${c} e você tem ${XPD.saldo}.`;return render()}
 abrirModal('Aprimorar',`<p>Subir ${esc(nomeCat(cat,k))} de ${a} para ${a+1} por ${c} XP? Seu saldo vai ficar em ${XPD.saldo-c}.</p><div class="nav" style="justify-content:flex-start"><button class="btn pri" data-xpok="${cat}" data-xpk="${k}">Comprar</button><button class="btn" id="contax2">Cancelar</button></div>`)}
async function comprarXP(cat,k){fecharModal();JG.msg='';JG.erro=0;const a=valCat(cat,k);let r;try{r=await SB.rpc('comprar_xp',{p_ficha:S.cloudId,p_cat:cat,p_chave:k})}catch(e){r={error:{message:'__sem'}}}
 if(r.error){JG.erro=1;JG.msg=r.error.message==='__sem'?'Sem conexão. A compra não foi feita.':'Não deu para comprar. Seu saldo e a ficha não mudaram. Tente de novo.'+(r.error.message?` (${traduz(r.error.message)})`:'')}
 else{if(r.data&&r.data.dados&&r.data.dados.x)S.x=r.data.dados.x;const sd=r.data&&r.data.saldo!=null?r.data.saldo:XPD.saldo-custoXP(cat,k);JG.msg=`${nomeCat(cat,k)} subiu para ${a+1}. Saldo: ${sd} XP.`;save()}XPD.ficha=null;render()}
/* --- abas do modo jogo --- */
function telaAjuda(){return `${head('Ajuda')}<p>Regras rápidas, resumidas com palavras próprias. Para as regras completas, use o livro básico de Vampiro: A Máscara. Na dúvida, vale o que o mestre decidir.</p>${AJSEC.map(([t,l])=>`<details class="dica"${l.some(v=>(AJG[JG.aj]||[]).includes(v))?' open':''}><summary>${t}</summary>${l.map(v=>`<p><b>${AJV[v][0]}.</b> ${AJV[v][1]}</p>`).join('')}</details>`).join('')}<details class="dica"><summary>Disciplinas</summary><p>Na aba Ficha, toque no ? ao lado de uma Disciplina para ver o que ela faz.</p><p>Usar uma Disciplina pode custar sangue, Força de Vontade ou só a ação. Os detalhes de cada poder estão no livro básico.</p><p>Algumas Disciplinas (Rapidez, Fortitude e Potência) não são roladas: elas somam dados ou sucessos.</p></details><details class="dica"><summary>Como funciona o custo da experiência</summary><ul class="lv" style="font-size:15px;color:var(--ink)"><li>Atributo: nível atual × 4</li><li>Habilidade: nível atual × 2. Habilidade nova: 3</li><li>Disciplina do clã: nível atual × 5</li><li>Disciplina de fora do clã: nível atual × 7</li><li>Disciplina para Caitiff: nível atual × 6</li><li>Disciplina nova: 10</li><li>Virtude: nível atual × 2</li><li>Humanidade: nível atual × 2</li><li>Força de Vontade: nível atual × 1</li><li>Antecedentes não se compram com XP. Só o mestre concede.</li></ul><p class="mut" style="font-size:14px;margin:6px 0 0">Subir uma Virtude com XP não muda a Humanidade nem a Força de Vontade. Cada uma é comprada à parte.</p></details>`}
function renderJogo(){const h=document.getElementById('htitle');h.dataset.gm=1;const cp=S.campanhaId&&CAMPS[S.campanhaId];
 h.innerHTML=`<span class="k">${esc(clan()?clan()[1]:'Vampiro')}${cp?' · '+esc(cp.nome):''}</span><em>${esc(S.nome||'Sem nome')}</em>`;document.body.classList.add('named');
 document.getElementById('hsub').textContent='Modo jogo: sua ficha, seus dados e as regras à mão.';document.title=(S.nome||'Ficha')+' · Modo jogo';
 const tabs=[['ficha','Ficha'+(GOLP.some(g=>g.alvo_ficha===S.cloudId&&g.status==='aberto')?' •':'')],['dados','Dados'+(PED.filter(p=>p.ficha_id===S.cloudId).length?' •':'')],...(podeXP()?[['apr','Aprimorar'+(XPD.ficha===S.cloudId&&XPD.saldo>0?' ('+XPD.saldo+')':'')]]:[]),['equip','Equipamentos'],['ajuda','Ajuda']];
 if(!tabs.some(t=>t[0]===JG.tab))JG.tab='ficha';
 document.getElementById('steps').innerHTML=tabs.map(t=>`<button class="${JG.tab===t[0]?'on':''}" data-jtab="${t[0]}"${JG.tab===t[0]?' aria-current="page"':''}>${t[1]}</button>`).join('');
 document.getElementById('prog').textContent='';document.getElementById('pbar').style.width='0';document.getElementById('mbar').innerHTML='';document.getElementById('sheet').innerHTML='';
 const mn=document.querySelector('main');mn.classList.add('wide');mn.classList.remove('narrow');
 const st=document.getElementById('stage');const aside=`<aside class="jga" aria-label="Ajuda">${ajudaBox()}</aside>`;
 if(JG.tab==='ficha')st.innerHTML=`<div class="jg"><div>${telaJogoFicha()}</div><aside class="jga jrol" aria-label="Rolar dados"><div id="dmini"></div></aside></div>`;
 else if(JG.tab==='dados')st.innerHTML=`<div class="jg"><div>${head('Dados')}<div id="dbody"></div></div>${aside}</div>`;
 else if(JG.tab==='equip')st.innerHTML=`<div class="jg"><div>${head('Equipamentos')}<p class="mut">Todos os equipamentos do sistema. Toque em Adicionar para pôr na sua ficha, ou crie um item com nome, efeito e bônus.</p>${EQMSG?`<p class="cerro" role="alert">${esc(EQMSG)}</p>`:''}<div class="pm pmb"><button class="btn" data-eqnovo="1">Criar item</button></div>${catHTML(null)}</div>${aside}</div>`;
 else if(JG.tab==='apr')st.innerHTML=`<div class="jg"><div>${telaApr()}</div><aside class="jga">${(()=>{const o=JG.aj;JG.aj='xp';const r=ajudaBox();JG.aj=o;return r})()}</aside></div>`;
 else st.innerHTML=telaAjuda();
 if(JG.tab==='dados'){diceUI();carregarHist()}else if(JG.tab==='ficha')diceUI();
 document.getElementById('roster').innerHTML=Object.values(db.list).map(p=>`<option value="${esc(p.id)}" ${p.id===S.id?'selected':''}>${esc(p.nome||'Sem nome')}</option>`).join('');
 if(USER&&V11&&S.cloudId&&(!S.syncJ||Date.now()-S.syncJ>30000)){S.syncJ=Date.now();atualizarFicha()}
 if(USER&&V11&&S.campanhaId&&Date.now()-GOLT>20000){GOLT=Date.now();carregarGolpes().then(()=>{if(GOLP.some(g=>g.alvo_ficha===S.cloudId)&&S.travada&&!GM&&!HOME&&JG.tab==='ficha')render()})}}
async function atualizarFicha(){const id=S.cloudId;if(!id||!V11)return;const {data}=await SB.from('fichas').select('dados,estado,status,travada,campanha_id').eq('id',id).maybeSingle();if(!data||S.cloudId!==id)return;
 let mud=JSON.stringify(data.dados&&data.dados.x||{})!==JSON.stringify(S.x||{})||data.status!==S.status||data.travada!==!!S.travada||data.campanha_id!==(S.campanhaId||null);
 if(data.dados&&Array.isArray(data.dados.eq)&&JSON.stringify(data.dados.eq)!==JSON.stringify(S.eq||[])){S.eq=limpaEq(data.dados.eq);mud=true}if(data.dados&&data.dados.x)S.x=data.dados.x;S.status=data.status;S.travada=data.travada;S.campanhaId=data.campanha_id;if(data.estado&&Object.keys(data.estado).length)S.estado=data.estado;
 db.list[S.id]=S;try{localStorage.setItem('jejum-fichas-v1',JSON.stringify(db))}catch(e){}if(mud)render()}
function prepRoll(x,pedido){const[t,k]=x.split(':');DS.mod=0;DS.fv=false;DS.pedido=pedido||null;DS.arma=null;DS.item=null;
 if(t==='hab'){DS.src='attr:'+(HABA[k]||'des');DS.sec=x}else{DS.src=x;DS.sec=''}
 DS.dif=t==='vir'&&k==='cons'?8:6;DS.spec=!!specOf();DS.err='';if(JG.tab==='ficha'&&document.getElementById('dmini')){diceUI();document.body.classList.add('rol-open');const r=document.getElementById('d-roll');if(r)r.focus({preventScroll:true});return}JG.tab='dados';JG.aj=ajTopic();render();window.scrollTo({top:0})}
/* --- travar e destravar --- */
async function travar(b){const is=issues();if(is.length)return;b&&(b.disabled=true);
 if(USER&&V11){clearTimeout(syncT);await subirFicha();if(S.cloudId&&S.campanhaId&&S.status==='ativa'){const r=await SB.rpc('pedir_trava',{p_ficha:S.cloudId});if(!r.error){S.status='trava_pendente';save();sessionStorage.setItem('inicio','ok');HOME={pronto:true,papel:'jogador',msg:`Pedido enviado. "${S.nome||'Sua ficha'}" entra em jogo quando o mestre aprovar. Se quiser mudar algo antes, use Editar.`};render();vigiaFichas();return window.scrollTo({top:0})}if(r.error.code!=='PGRST202'){b&&(b.disabled=false);const m=document.getElementById('travmsg');if(m)m.textContent=traduz(r.error.message);return}}
  if(S.cloudId){const r=await SB.rpc('travar_ficha',{p_ficha:S.cloudId});if(r.error){b&&(b.disabled=false);const m=document.getElementById('travmsg');if(m)m.textContent=traduz(r.error.message);return}}}
 S.travada=true;S.estado={};EST();JG={tab:'ficha',aj:'rolar'};save();render();window.scrollTo({top:0})}
async function cancelarTrava(){const r=await SB.rpc('cancelar_trava',{p_ficha:S.cloudId});if(r.error){const m=document.getElementById('travmsg');if(m)m.textContent=traduz(r.error.message);return}S.status='ativa';save();render()}
async function destravar(){if(S.campanhaId)return;if(USER&&V11&&S.cloudId){const r=await SB.rpc('destravar_ficha',{p_ficha:S.cloudId});if(r.error){JG.msg=traduz(r.error.message);return render()}}S.travada=false;S.step=STEPS.length-1;save();render();window.scrollTo({top:0})}
/* --- excluir ficha --- */
const GF={ren:null};
function gerFichas(){const l=Object.values(db.list).sort((a,b)=>(b.upd||0)-(a.upd||0));
 abrirModal('Suas fichas',`${aviso()}<div class="gfl">${l.map(f=>{const cp=f.campanhaId&&CAMPS[f.campanhaId];const id=esc(f.id);return `<div class="prow gfr"><span><b>${esc(f.nome||'Sem nome')}</b>${f.id===S.id?' <small class="mut">(aberta)</small>':''}<br><small class="mut">${cp?esc(cp.nome):f.campanhaId?'Em campanha':'Sem campanha'}${f.travada?' · travada':''}</small></span>${GF.ren===f.id?`<form class="gfren" id="f-gfren" data-id="${id}"><input type="text" name="nome" maxlength="60" required value="${esc(f.nome||'')}" aria-label="Novo nome"><button class="btn pri">Salvar</button><button type="button" class="btn" data-gfr="-">Cancelar</button></form>`:`${f.travada?'':`<button class="btn" data-gfr="${id}">Renomear</button>`}<button class="btn" data-gfx="${id}">Excluir</button>`}</div>`}).join('')||'<p class="mut">Nenhuma ficha ainda.</p>'}</div><label class="btn" style="display:inline-flex;align-items:center;cursor:pointer;margin-top:10px">Importar ficha (PDF ou JSON)<input type="file" data-impf="" accept=".json,.pdf,application/json,application/pdf" hidden></label><p class="mut" style="font-size:13px">Aceita o PDF gerado por este site ou o JSON exportado. A ficha entra como nova, sem campanha.</p>`)}
function renomearFicha(f){const id=f.dataset.id,n=String(new FormData(f).get('nome')||'').trim().slice(0,60);const x=db.list[id];GF.ren=null;if(!x||!n)return gerFichas();
 const old=S;S=x;S.nome=n;save();if(old.id!==x.id){S=old;save()}render();CT.msg='Nome trocado.';gerFichas()}
function pedirExcluir(){const nm=esc(S.nome||'sem nome');const cp=S.campanhaId&&CAMPS[S.campanhaId];
 if(S.campanhaId&&S.status==='exclusao_pendente')return abrirModal('Excluir personagem',`${aviso()}<p>Você já pediu ao mestre para excluir "${nm}". A ficha continua até ele responder.</p><div class="nav" style="justify-content:flex-start"><button class="btn" data-xcancel="1">Desistir do pedido</button></div>`);
 if(S.campanhaId&&S.status==='trava_pendente')return abrirModal('Excluir personagem',`${aviso()}<p>"${nm}" está esperando o mestre colocar a ficha em jogo. Depois que ele responder, você pode pedir a exclusão.</p>`);
 if(S.campanhaId&&(S.status==='ativa'||!V11))return abrirModal('Excluir personagem',`${aviso()}<p>"${nm}" está na campanha${cp?' '+esc(cp.nome):''}. Para excluir, o mestre precisa aprovar.</p>${V11?'<div class="nav" style="justify-content:flex-start"><button class="btn pri" data-xpedir="1">Pedir exclusão ao mestre</button></div>':'<p class="mut">Esta função ainda não está ligada no servidor. Fale com o mestre.</p>'}`);
 abrirModal('Excluir personagem',`${aviso()}<p>Excluir "${nm}"? A ficha some deste aparelho${USER?' e da sua conta':''}. Não dá para desfazer.</p><div class="nav" style="justify-content:flex-start"><button class="btn pri" data-xok="1">Excluir</button><button class="btn" id="contax2">Cancelar</button></div>`)}
async function excluirFicha(){CT.erro='';
 if(USER&&S.cloudId){if(V11&&S.status==='pendente'){const r=await SB.rpc('cancelar_vinculo',{p_ficha:S.cloudId});if(r.error){CT.erro=traduz(r.error.message);return pedirExcluir()}}
  const r=await SB.from('fichas').delete().eq('id',S.cloudId);if(r.error){CT.erro=traduz(r.error.message);return pedirExcluir()}}
 delete db.list[S.id];const resto=Object.values(db.list).sort((a,b)=>(b.upd||0)-(a.upd||0));S=resto[0]||blank();fecharModal();save();render();window.scrollTo({top:0})}
async function acaoExcluir(d){CT.erro='';CT.msg='';const fn=d.xpedir?'pedir_exclusao':'cancelar_exclusao';const r=await SB.rpc(fn,{p_ficha:S.cloudId});
 if(r.error)CT.erro=traduz(r.error.message);else{S.status=d.xpedir?'exclusao_pendente':'ativa';CT.msg=d.xpedir?'Pedido enviado. O mestre decide.':'Pedido de exclusão cancelado.';save();render()}pedirExcluir()}
/* --- pedidos de teste (jogador) e realtime --- */
let PED=[],RTJ=null,RTG=null,pedT=null;
async function carregarPedidos(){if(!USER||!V11){PED=[];return pedBar()}const {data}=await SB.from('pedidos_teste').select('id,ficha_id,campanha_id,atributo,habilidade,dificuldade,texto,status,criado_em').eq('jogador_id',USER.id).eq('status','aberto').gte('criado_em',new Date(Date.now()-6*36e5).toISOString()).order('criado_em');PED=data||[];pedBar();if(S.travada&&!GM&&!HOME&&JG.tab!=='dados')render()}
function ligarPedidos(){if(!SB||!USER||!V11||RTJ)return;ligarAvisos();try{RTJ=SB.channel('pedidos-'+USER.id).on('postgres_changes',{event:'*',schema:'public',table:'pedidos_teste',filter:'jogador_id=eq.'+USER.id},()=>carregarPedidos()).subscribe()}catch(e){}vigiaFichas();
 clearInterval(pedT);pedT=setInterval(carregarPedidos,30000);carregarPedidos()}
function desligarRT(){try{[RTJ,RTG,RTU,RTC,RTM].forEach(c=>c&&SB.removeChannel(c))}catch(e){}RTJ=RTG=RTU=RTC=RTM=null;clearInterval(pedT);clearInterval(vigT);vigT=null}
/* --- avisos ao vivo (Broadcast privado: u:<uid>, c:<campanha>, m:<campanha>) --- */
let RTU=null,RTC=null,RTM=null;const AVT={};const deb=(k,fn,ms=400)=>{clearTimeout(AVT[k]);AVT[k]=setTimeout(fn,ms)};
const canal=t=>SB.channel(t,{config:{private:true}});
function ligarAvisos(){if(!SB||!USER||!V11||RTU)return;try{RTU=canal('u:'+USER.id)
 .on('broadcast',{event:'ficha'},m=>{const p=m&&m.payload||{};if(p.ficha_id)deb('f'+p.ficha_id,()=>avisoFicha(p.ficha_id,p.op))})
 .on('broadcast',{event:'xp'},m=>{const p=m&&m.payload||{};if(p.ficha_id&&p.ficha_id===S.cloudId)deb('xp',async()=>{if(typeof carregarXP==='function')await carregarXP();if(S.travada&&!GM&&!HOME)render()})})
 .on('broadcast',{event:'golpe'},()=>deb('gol',async()=>{await carregarGolpes();if(S.travada&&!GM&&!HOME)render()}))
 .on('broadcast',{event:'participacao'},()=>deb('part',async()=>{try{await carregarCamps()}catch(e){}if(HOME&&!GM)render()}))
 .subscribe()}catch(e){}}
async function avisoFicha(id,op){if(op==='DELETE'){await baixarFichas();return render()}
 const {data,error}=await SB.from('fichas').select('id,status,travada,campanha_id,estado,dados').eq('id',id).maybeSingle();if(error)return;if(!data){await baixarFichas();return render()}
 const f=Object.values(db.list).find(x=>x.cloudId===id);if(!f)return;
 const x=data.dados&&data.dados.x;if(x&&JSON.stringify(x)!==JSON.stringify(f.x||{})){f.x=x;if(f.id===S.id){S=f;if(S.travada&&!GM&&!HOME)render()}}
 const eq=data.dados&&data.dados.eq;if(Array.isArray(eq)&&JSON.stringify(eq)!==JSON.stringify(f.eq||[])){f.eq=limpaEq(eq);if(f.id===S.id){S=f;if(!GM&&!HOME)render()}}
 if(f.travada&&data.travada&&data.estado&&JSON.stringify(data.estado)!==JSON.stringify(f.estado||{})){f.estado=data.estado;if(f.id===S.id&&S.travada&&!GM&&!HOME)render()}
 try{localStorage.setItem('jejum-fichas-v1',JSON.stringify(db))}catch(e){}aplicaServ([data])}
/* jogador no modo jogo: mesa da campanha ao vivo */
function ligarMesaJ(){const c=USER&&V11&&SB&&S.travada&&!GM&&!HOME&&!NPCED?S.campanhaId:null;if(RTC&&RTC.camp===c)return;
 try{if(RTC)SB.removeChannel(RTC)}catch(e){}RTC=null;if(!c)return;
 try{const k=()=>deb('logj',()=>carregaLogJ(true));RTC=canal('c:'+c).on('broadcast',{event:'mesa'},k).on('postgres_changes',{event:'*',schema:'public',table:'rolagens_sessao',filter:'campanha_id=eq.'+c},k).subscribe();RTC.camp=c}catch(e){}}
/* mestre: avisos da campanha em qualquer aba */
function ligarMestre(){const id=GM&&V11&&SB?GM.id:null;if(RTM&&RTM.camp===id)return;try{if(RTM)SB.removeChannel(RTM)}catch(e){}RTM=null;if(!id)return;
 try{const k=()=>deb('gm',()=>{if(!GM||GM.id!==id)return;contaPend();if(GM.tab==='mesa')atualizaMesa();else if(GM.tab==='jog'&&!GM.sujo&&!document.querySelector('#stage form :focus'))render()});
  RTM=canal('m:'+id).on('broadcast',{event:'ficha'},k).on('broadcast',{event:'participantes'},k).on('broadcast',{event:'golpe'},k).subscribe();RTM.camp=id}catch(e){}}
/* --- acompanha pedidos de ficha (aprovação, trava, exclusão) --- */
let vigT=null;const ESPERA=['pendente','trava_pendente','exclusao_pendente'];
const pendentes=()=>Object.values(db.list).filter(f=>f.cloudId&&f.campanhaId&&ESPERA.includes(f.status));
function vigiaFichas(){if(!SB||!USER||!V11)return;if(!pendentes().length){clearInterval(vigT);vigT=null;return}if(!vigT)vigT=setInterval(checaFichas,60000)}
async function checaFichas(){if(document.hidden)return;const l=pendentes();if(!l.length)return vigiaFichas();const {data,error}=await SB.from('fichas').select('id,status,travada,campanha_id,estado').in('id',l.map(f=>f.cloudId));if(error||!data)return;
 if(data.length<l.length){await baixarFichas();if(HOME||GM)render();else render()}aplicaServ(data)}
function aplicaServ(rows){let muda=0,aprov=null,abertaMudou=0;
 for(const r of rows){const f=Object.values(db.list).find(x=>x.cloudId===r.id);if(!f)continue;let m=0;
  if(r.travada!==undefined&&!!r.travada!==!!f.travada){f.travada=!!r.travada;m=1;if(f.travada){f.estado=r.estado||{};aprov=f}}
  if(r.status!==undefined&&(r.status||null)!==(f.status||null)){f.status=r.status;m=1}
  if(r.campanha_id!==undefined&&(r.campanha_id||null)!==(f.campanhaId||null)){f.campanhaId=r.campanha_id||null;m=1}
  if(m){muda=1;if(f.id===S.id){S=f;abertaMudou=1}}}
 if(!muda)return;try{localStorage.setItem('jejum-fichas-v1',JSON.stringify(db))}catch(e){}
 if(aprov){if(aprov.id===S.id)JG={tab:'ficha',aj:'rolar'};if(HOME){HOME.erro=0;HOME.msg=`O mestre aprovou "${aprov.nome||'sua ficha'}". Ela já está em jogo: toque nela para jogar.`}}
 if(HOME||abertaMudou)render();vigiaFichas()}
async function editarPedido(id,b){const f=db.list[id];if(!f)return;b&&(b.disabled=true);let r={error:null};try{r=await SB.rpc('cancelar_trava',{p_ficha:f.cloudId})}catch(e){r={error:{message:'Sem conexão. Tente de novo.'}}}
 if(r.error){b&&(b.disabled=false);if(/pedido de trava/.test(r.error.message||'')){const q=await SB.from('fichas').select('id,status,travada,campanha_id,estado').eq('id',f.cloudId);if(q.data&&q.data.length){aplicaServ(q.data);if(f.travada){HOME.erro=0;HOME.msg=`O mestre já aprovou "${f.nome||'sua ficha'}". Para mudar algo agora, só com XP ou pelo mestre.`;return render()}}}HOME.erro=1;HOME.msg=traduz(r.error.message);return render()}
 f.status='ativa';S=f;HOME=null;S.step=STEPS.length-1;save();render();window.scrollTo({top:0})}
const descTeste=p=>`${srcName(p.atributo)}${p.habilidade?' + '+srcName(p.habilidade):''}, dificuldade ${p.dificuldade}`;
function pedBar(){const el=document.getElementById('pedbar');if(!el)return;const l=GM?[]:PED;if(!l.length){el.hidden=true;el.innerHTML='';return}
 el.hidden=false;el.innerHTML=l.slice(0,3).map(p=>{const f=Object.values(db.list).find(x=>x.cloudId===p.ficha_id);return `<span><b>O mestre pediu um teste</b>${f?' ('+esc(f.nome||'sua ficha')+')':''} de ${esc(descTeste(p))}.${p.texto?' “'+esc(p.texto)+'”':''}</span><span class="pedr"><label class="chk"><input type="checkbox" data-pedfv="${p.id}"> +1 sucesso (gasta 1 Força de Vontade)</label><button class="btn pri" data-ped="${p.id}">Rolar agora</button></span>`}).join('')}
function abrirPedido(id,fv){const p=PED.find(x=>x.id===id);if(!p)return;const f=Object.values(db.list).find(x=>x.cloudId===p.ficha_id);if(f&&f.id!==S.id){S=f;save()}HOME=null;if(GM)sairGM();
 DS.src=p.atributo;DS.sec=p.habilidade||'';DS.dif=p.dificuldade;DS.mod=0;DS.fv=false;DS.pedido=p;DS.fv=!!fv&&EST().fdv>0;DS.spec=!!specOf();DS.err='';JG.aj='pedido';if(S.travada){JG.tab='ficha';render();document.body.classList.add('rol-open');return doRoll()}JG.tab='dados';render();window.scrollTo({top:0})}
/* --- histórico do jogador (servidor, 6 h) --- */
let HSV={ficha:null,l:[]};
async function carregarHist(){if(!USER||!V11||!S.cloudId)return;const id=S.cloudId;const {data}=await SB.from('rolagens_sessao').select('descricao,dados,extras,sucessos,resultado,rolado_em,dificuldade').eq('ficha_id',id).order('rolado_em',{ascending:false}).limit(30);
 if(S.cloudId!==id||!data)return;const novo=JSON.stringify(data);if(HSV.ficha===id&&HSV.raw===novo)return;HSV={ficha:id,l:data,raw:novo};if(JG.tab==='dados'&&S.travada&&!GM&&!HOME)diceUI()}
/* --- JSON da ficha: exportar, embutir no PDF, importar com lista branca --- */
function exportavel(f){const o=JSON.parse(JSON.stringify(f));['cloudId','campanhaId','status','estado','travada','syncJ','upd','id','step','qz','qzOk','hook','v2','v3'].forEach(k=>delete o[k]);return o}
const b64=t=>btoa(unescape(encodeURIComponent(t))),unb64=t=>decodeURIComponent(escape(atob(t)));
function baixarJSON(){const o={formato:'ficha-vampiro-v3',versao:1,ficha:exportavel(S)};const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o,null,1)],{type:'application/json'}));a.download=`Ficha ${(S.nome||'personagem').replace(/[^\wÀ-ÿ -]+/g,'').trim()||'personagem'}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function limpaFicha(o){if(!o||typeof o!=='object'||Array.isArray(o))throw new Error('arquivo sem ficha');if(o.ficha&&typeof o.ficha==='object')o=o.ficha;
 const f=blank(),T=(x,n)=>typeof x==='string'?x.slice(0,n):'',N=(x,max)=>Number.isInteger(x)&&x>=0&&x<=max?x:0,own=(x,k)=>x&&typeof x==='object'&&Object.prototype.hasOwnProperty.call(x,k)?x[k]:undefined;
 ['nome','jogador','conceito','presa'].forEach(k=>f[k]=T(o[k],k==='presa'?120:80));['nat','com'].forEach(k=>f[k]=ARQ.some(a=>a[0]===o[k])?o[k]:'');
 f.cla=CLAS.some(c=>c[0]===o.cla)?o.cla:'';
 const KS={attr:ATTRL.map(a=>a[0]),hab:HABL.map(a=>a[0]),disc:Object.keys(DISC),antec:ANT.map(a=>a[0]),virt:VIR.map(a=>a[0])};
 const cp=(src,cat)=>{const r={};KS[cat].forEach(k=>{const n=N(own(src,k),5);if(n)r[k]=n});return r};
 f.x={attr:{},hab:{},disc:{},antec:{},virt:{},hum:0,fdv:0};
 for(const cat of Object.keys(KS)){f[cat]=cp(o[cat],cat);f.b[cat]=cp(own(o,'b')&&o.b[cat],cat);f.x[cat]=cp(own(o,'x')&&o.x[cat],cat)}
 f.b.hum=N(own(o.b,'hum'),10);f.b.fdv=N(own(o.b,'fdv'),10);f.x.hum=N(own(o.x,'hum'),10);f.x.fdv=N(own(o.x,'fdv'),10);f.sangue=N(o.sangue,20);
 const perm=(a,ok)=>Array.isArray(a)&&a.length===3&&ok.every(x=>a.includes(x))?a.slice():ok.slice();f.pa=perm(o.pa,['soc','men','fis']);f.ph=perm(o.ph,['tal','per','con']);
 const esp=own(o,'esp');if(esp&&typeof esp==='object')[...KS.attr.map(k=>'a'+k),...KS.hab.map(k=>'h'+k)].forEach(k=>{const t=T(own(esp,k),60);if(t)f.esp[k]=t});
 const q=own(o,'q');if(q&&typeof q==='object'){const m={};Object.keys(q).slice(0,40).forEach(k=>{if(typeof q[k]==='string')m[k]=q[k]});migraQ({q:m});HQ.forEach(([id])=>{const t=T(m[id],1000);if(t)f.q[id]=t})}
 f.eq=limpaEq(o.eq).map(e=>{delete e.origem;return e});f.step=STEPS.length-1;return f}
/* ficha vinda de outra conta (mestre vendo jogador): só números, textos e escolhas válidas chegam ao HTML */
function limpaEstado(e){e=e&&typeof e==='object'&&!Array.isArray(e)?e:{};const N=(x,max)=>{x=Math.floor(+x);return x>=0?Math.min(max,x):0},d=e.dano&&typeof e.dano==='object'?e.dano:{},r={dano:{c:N(d.c,7),l:N(d.l,7),a:N(d.a,7)},torpor:e.torpor===true,morte:e.morte===true};if(e.sangue!=null)r.sangue=N(e.sangue,50);if(e.fdv!=null)r.fdv=N(e.fdv,10);return r}
function fichaSegura(d){d=d&&typeof d==='object'&&!Array.isArray(d)?d:{};const L=limpaFicha(d),T=x=>typeof x==='string'?x:'',txt=o=>{const r={};if(o&&typeof o==='object'&&!Array.isArray(o))for(const[k,x]of Object.entries(o))if(typeof x==='string')r[k]=x;return r};
 const f=Object.assign(blank(),migraQ(d));for(const k of['nat','com','cla','attr','hab','disc','antec','virt','b','x','sangue','pa','ph'])f[k]=L[k];
 for(const k of['nome','jogador','conceito','presa'])f[k]=T(d[k]);f.esp=txt(d.esp);f.q=txt(d.q);f.estado=limpaEstado(d.estado);f.eq=limpaEq(d.eq);return f}
window.vtmLerFicha=f=>lerArquivoFicha(f);
async function lerArquivoFicha(file){if(!file)throw new Error('nenhum arquivo');if(file.size>3e6)throw new Error('arquivo grande demais');
 const buf=await file.arrayBuffer();const txt=new TextDecoder('latin1').decode(buf);
 if(/^%PDF/.test(txt)){const m=txt.match(/VTMJSON:([A-Za-z0-9+/=]{20,200000})/);if(!m)throw new Error('este PDF não foi gerado por este site, ou é de uma versão antiga');return limpaFicha(JSON.parse(unb64(m[1])))}
 const t=new TextDecoder('utf-8').decode(buf);if(t.length>200000)throw new Error('arquivo grande demais');return limpaFicha(JSON.parse(t))}
/* ===== área do mestre ===== */
let MESA={f:[],r:[],ps:[],log:[],xp:[],ped:[],npcs:[],npcA:[]};let NPCRB=null,ENX=false;
const apro=()=>MESA.ps.filter(p=>p.papel==='jogador'&&p.status==='aprovado');
const nomeU=u=>{const p=MESA.ps.find(x=>x.usuario_id===u);return p&&p.perfis&&p.perfis.nome||'jogador'};
const saldoF=id=>MESA.xp.filter(x=>x.ficha_id===id).reduce((a,x)=>a+(x.valor||0),0);
function anulaveis(id){const s=new Set(),vis=new Set();MESA.xp.filter(x=>x.ficha_id===id&&x.tipo==='compra').sort((a,b)=>b.criado_em.localeCompare(a.criado_em)).forEach(x=>{const k=x.cat+':'+x.chave;if(vis.has(k))return;vis.add(k);if(!x.anulado)s.add(x.id)});return s}
const OPTA=(sel,pre)=>`<optgroup label="Atributos">${ATTRL.map(a=>`<option value="attr:${a[0]}"${sel==='attr:'+a[0]?' selected':''}>${a[1]}</option>`).join('')}</optgroup>${pre==='src'?`<optgroup label="Virtudes e outros">${VIR.map(x=>`<option value="vir:${x[0]}"${sel==='vir:'+x[0]?' selected':''}>${x[1]}</option>`).join('')}<option value="fdv:x">Força de Vontade</option><option value="hum:x">Humanidade</option></optgroup>`:''}`;
const OPTH=sel=>`<option value="">Nenhuma</option><optgroup label="Habilidades">${HABL.map(a=>`<option value="hab:${a[0]}"${sel==='hab:'+a[0]?' selected':''}>${a[1]}</option>`).join('')}</optgroup><optgroup label="Disciplinas">${['for','pot','rap'].map(d=>`<option value="disc:${d}">${DISC[d][0]}</option>`).join('')}</optgroup>`;
const OPTB=()=>[['attr','Atributos',ATTRL],['hab','Habilidades',HABL],['disc','Disciplinas',Object.keys(DISC).map(k=>[k,DISC[k][0]])],['antec','Antecedentes',ANT],['virt','Virtudes',VIR]].map(([c,n,l])=>`<optgroup label="${n}">${l.map(a=>`<option value="${c}:${a[0]}">${a[1]}</option>`).join('')}</optgroup>`).join('')+'<option value="hum:x">Humanidade</option><option value="fdv:x">Força de Vontade</option>';
const quando=t=>new Date(t).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
function rolHTML(r){const vis=r.autor==='mestre'?(!r.visivel_para||!r.visivel_para.length?' · 🔒 Secreta':r.visivel_para.length===apro().length?' · Vista pela mesa':` · Vista por ${r.visivel_para.map(u=>esc(nomeU(u))).join(', ')}`):'';
 return `<li><b>${r.resultado==='sucesso'?r.sucessos+' suc.':r.resultado}</b> · ${esc(r.autor==='mestre'?(r.personagem||'Mestre'):r.personagem||'?')}: ${esc(r.descricao)} <small>[${(r.dados||[]).join(' ')}${r.extras&&r.extras.length?' + '+r.extras.join(' '):''}] · ${quando(r.rolado_em)}${r.pedido_id?' · teste pedido':''}${vis}</small></li>`}
function feedHTML(){const lim=Date.now()-6*36e5,ab=MESA.ped.filter(p=>p.status==='aberto'&&new Date(p.criado_em)>lim);return `${ab.length?`<p class="mut" style="margin:0 0 6px">Testes esperando o jogador:</p><ul class="rlist" style="margin-bottom:8px">${ab.map(p=>{const f=MESA.f.find(x=>x.id===p.ficha_id);return `<li>${fichaNome(f)}: ${esc(descTeste(p))}${p.texto?' · '+esc(p.texto):''} <button class="chip" data-gcteste="${p.id}">Cancelar</button></li>`}).join('')}</ul>`:''}<ol class="rlist">${MESA.r.map(rolHTML).join('')||'<li class="mut">Nenhuma rolagem nas últimas 6 horas.</li>'}</ol><p class="mut" style="font-size:12px">As rolagens somem 6 horas depois de feitas.</p>`}
const trChaves=t=>String(t||'').replace(/\b(attr|hab|disc|virt|vir|antec|hum|fdv):([a-z_]*)/g,(m,c,k)=>{try{return nomeCat(c==='vir'?'virt':c,k)}catch(e){return m}}).replace(/\(dif\. (\d+)\)/g,'(dificuldade $1)');
function logHTML(){const l=MESA.log.filter(x=>GM.logf!=='fav'||x.favorito);return `<div class="chips" style="margin-bottom:6px"><button class="chip ${GM.logf!=='fav'?'on':''}" data-glogf="todos">Todos</button><button class="chip ${GM.logf==='fav'?'on':''}" data-glogf="fav">Favoritos (${MESA.log.filter(x=>x.favorito).length} de 100)</button></div><ul class="loglist">${l.map(x=>`<li><button class="star ${x.favorito?'on':''}" data-gfav="${x.id}" data-v="${x.favorito?0:1}" aria-label="${x.favorito?'Tirar dos favoritos':'Favoritar'}" aria-pressed="${!!x.favorito}">★</button><span>${esc(trChaves(x.texto))} <small class="mut">${quando(x.criado_em)}</small></span></li>`).join('')||'<li class="mut">Nada por aqui.</li>'}</ul><p class="mut" style="font-size:12px">Guarda os 100 eventos mais recentes. Os favoritados ficam até a campanha ser excluída (até 100).</p>`}
function cardFicha(f){const d=Object.assign({},f.dados||{},{estado:f.estado||{}});const dest=GM.dest===f.id;
 const mini=comFicha(d,()=>{const e=EST();return `<span><u>Clã</u> ${clan()?clan()[1]:'Sem clã'}</span><span><u>Sangue</u> ${+e.sangue||0} de ${GEN[geracao()][0]}</span><span><u>Força de Vontade</u> ${+e.fdv||0} de ${fdv()}</span><span><u>Vitalidade</u> ${danoN()?VITN[danoN()-1]:'Sem dano'}</span>`});
 const xs=V11?saldoF(f.id):0;
 return `<div class="fcard${dest?' dest':''}" id="fc-${f.id}"><button class="fh" data-gdest="${f.id}" aria-expanded="${dest}"><span><b>${esc(nomeU(f.dono_id))}</b> · ${fichaNome(f)}</span><span class="mut">${f.status==='exclusao_pendente'?'<span class="pill bad">Exclusão pendente</span> ':''}${V11?xs+' XP':''} ${dest?'▲':'▼'}</span></button>
<div class="fmini">${mini}</div>${dest?`<div class="fbody">${f.travada===false?'<p class="mut">Esta ficha ainda está em criação.</p>':''}${comFicha(d,()=>{ENX=true;EQFID=f.id;try{return fichaJogo(true)}finally{ENX=false;EQFID=null}})}${V11?`<h4 class="bh" style="margin-top:14px">Experiência</h4>${xpHist(MESA.xp.filter(x=>x.ficha_id===f.id),anulaveis(f.id))}`:''}</div>`:''}</div>`}
const GPA=[['xp','XP'],['bonus','Bônus'],['estado','Contadores'],['teste','Pedir teste'],['equip','Equipamento'],['golpe','Ataque']];
function gmPainel(fs){if(!V11||!fs.length)return '';const a=GM.pa||'xp';if(!fs.some(f=>f.id===GM.pf))GM.pf=a==='xp'?'*':fs[0].id;if(a!=='xp'&&GM.pf==='*')GM.pf=fs[0].id;
 const para=`<label class="gpp">Para<select class="in" name="fid">${a==='xp'?`<option value="*"${GM.pf==='*'?' selected':''}>Mesa toda</option>`:''}${fs.map(f=>`<option value="${f.id}"${GM.pf===f.id?' selected':''}>${fichaNome(f)} · ${esc(nomeU(f.dono_id))}</option>`).join('')}</select></label>`;
 const mot=(ph,mx)=>`<label class="gpm">Motivo<input type="text" name="motivo" maxlength="${mx||200}" placeholder="${ph}"></label>`;
 const corpo={xp:`${para}<label class="gpn">XP<input type="number" name="valor" min="1" max="50" value="1" required></label>${mot('Ex.: Sessão 3')}<button class="btn pri">Enviar XP</button>`,
  bonus:`${para}<label>Característica<select class="in" name="alvo">${OPTB()}</select></label>${mot('Ex.: treino com o mentor')}<span class="gpb"><button class="btn pri" name="d" value="1">+1</button><button class="btn" name="d" value="-1">−1</button></span>`,
  estado:`${para}<label>O quê<select class="in" name="campo"><option value="sangue">Sangue</option><option value="fdv">FV temporária</option><option value="c">Dano de contusão</option><option value="l">Dano letal</option><option value="a">Dano agravado</option><option value="torpor:1">Pôr em torpor</option><option value="torpor:0">Tirar do torpor</option><option value="morte:1">Marcar Morte Final</option><option value="morte:0">Desfazer Morte Final</option></select></label><label class="gpn">Quanto<input type="number" name="delta" min="-20" max="20" value="-1" required></label>${mot('Ex.: Despertar',120)}<button class="btn pri">Aplicar</button>`,
  golpe:`<label class="gpp">Alvo<select class="in" name="alvo">${fs.filter(f=>f.travada!==false).map(f=>`<option value="f:${f.id}">${fichaNome(f)} · ${esc(nomeU(f.dono_id))}</option>`).join('')}${(MESA.npcA||[]).map(n=>`<option value="n:${n.id}">${esc(n.nome)} (NPC)</option>`).join('')}</select></label><label>Atacante<input type="text" name="at" maxlength="80" placeholder="Ex.: Guarda"></label><label class="gpn">Dados de dano<input type="number" name="n" min="1" max="30" value="4" required></label><label>Tipo<select class="in" name="tipo"><option value="c">Contusão</option><option value="l" selected>Letal</option><option value="a">Agravado</option></select></label><button class="btn pri">Rolar dano</button>`,
  equip:`${para}<label class="gpm">Equipamento<select class="in" name="cod">${Object.keys(EQC).filter(c=>c!=='outro').map(c=>`<optgroup label="${EQC[c]}">${CATEQ.filter(x=>x.cat===c).map(x=>`<option value="${x.cod}">${esc(x.nome)}</option>`).join('')}</optgroup>`).join('')}<option value="*">Item personalizado…</option></select></label><button class="btn pri">Enviar</button>`,
  teste:`${para}<label>Atributo ou Virtude<select class="in" name="a">${OPTA('attr:per','src')}</select></label><label>Somar com<select class="in" name="h">${OPTH('')}</select></label><label class="gpn">Dif.<select class="in" name="dif">${[3,4,5,6,7,8,9,10].map(x=>`<option${x===6?' selected':''}>${x}</option>`).join('')}</select></label><label class="gpm">O que está acontecendo<input type="text" name="texto" maxlength="200" placeholder="Ex.: Você ouve passos atrás de você."></label><button class="btn pri">Enviar pedido</button>`}[a];
 return `<div class="gpanel"><div class="gpt" role="group" aria-label="Ação do mestre">${GPA.map(([k,t])=>`<button class="chip${a===k?' on':''}" data-gpa="${k}" aria-pressed="${a===k}">${t}</button>`).join('')}</div><form class="gpf" data-gform="${a}" id="f-gpanel">${corpo}</form></div>`}
function gmAcoes(f){const an=anulaveis(f.id);return `<div class="gact">
<form data-gform="xp" data-fid="${f.id}"><b>Enviar XP</b><label>Quantidade<input type="number" name="valor" min="1" max="50" value="1" required></label><label>Motivo<input type="text" name="motivo" maxlength="200" placeholder="Ex.: Sessão 3"></label><button class="btn pri">Enviar XP</button></form>
<form data-gform="bonus" data-fid="${f.id}"><b>Conceder bônus</b><small class="mut">Dar +1 em qual característica? Fica registrado como concedido pelo mestre.</small><label>Característica<select class="in" name="alvo">${OPTB()}</select></label><label>Motivo<input type="text" name="motivo" maxlength="200" placeholder="Ex.: treino com o mentor"></label><div class="pm"><button class="btn pri" name="d" value="1">+1 ponto</button><button class="btn" name="d" value="-1">−1 ponto</button></div></form>
<form data-gform="estado" data-fid="${f.id}"><b>Ajustar contadores</b><label>O quê<select class="in" name="campo"><option value="sangue">Sangue</option><option value="fdv">Força de Vontade temporária</option><option value="c">Dano de contusão</option><option value="l">Dano letal</option><option value="a">Dano agravado</option></select></label><label>Quanto (use − para tirar)<input type="number" name="delta" min="-20" max="20" value="-1" required></label><label>Motivo<input type="text" name="motivo" maxlength="120" placeholder="Ex.: Despertar"></label><button class="btn pri">Aplicar</button></form>
<form data-gform="teste" data-fid="${f.id}"><b>Pedir um teste</b><label>Atributo ou Virtude<select class="in" name="a">${OPTA('attr:per','src')}</select></label><label>Somar com<select class="in" name="h">${OPTH('')}</select></label><label>Dificuldade<select class="in" name="dif">${[3,4,5,6,7,8,9,10].map(x=>`<option${x===6?' selected':''}>${x}</option>`).join('')}</select></label><label>O que está acontecendo<input type="text" name="texto" maxlength="200" placeholder="Ex.: Você ouve passos atrás de você."></label><button class="btn pri">Enviar pedido</button></form></div>
<h4 class="bh" style="margin-top:14px">Experiência</h4>${xpHist(MESA.xp.filter(x=>x.ficha_id===f.id),an)}`}
let FCACHE={camp:null,f:{}};
async function carregaMesa(){const id=GM.id;const sel='id,personagem,descricao,dados,extras,sucessos,resultado,rolado_em,dificuldade'+(V11?',autor,visivel_para,npc_id,pedido_id':'');
 const q=[SB.from('fichas').select('id,nome,atualizado_em,dono_id'+(V11?',travada,status,estado':'')).eq('campanha_id',id).order('nome'),
  SB.from('rolagens_sessao').select(sel).eq('campanha_id',id).order('rolado_em',{ascending:false}).limit(80),
  SB.from('participantes').select('usuario_id,status,papel,perfis(nome)').eq('campanha_id',id)];
 if(V11)q.push(SB.from('log_campanha').select('id,tipo,texto,favorito,criado_em').eq('campanha_id',id).order('criado_em',{ascending:false}).limit(200),
  SB.from('xp_lancamentos').select('id,ficha_id,tipo,valor,cat,chave,de,para,motivo,anulado,criado_em').eq('campanha_id',id).order('criado_em',{ascending:false}).limit(1000),
  SB.from('pedidos_teste').select('id,ficha_id,atributo,habilidade,dificuldade,texto,status,criado_em').eq('campanha_id',id).order('criado_em',{ascending:false}).limit(50),
  SB.from('npcs').select('id,nome,tipo').eq('campanha_id',id).order('nome'),
  SB.from('npcs').select('id,nome,tipo,dados,ativo').eq('campanha_id',id).eq('ativo',true).order('nome'));
 const rs=await Promise.all(q);if(!GM||GM.id!==id)return false;if(rs[0].error||rs[1].error)return null;
 if(FCACHE.camp!==id)FCACHE={camp:id,f:{}};const fl=rs[0].data||[],falta=fl.filter(f=>!FCACHE.f[f.id]||FCACHE.f[f.id].t!==f.atualizado_em).map(f=>f.id);
 if(falta.length){const r=await SB.from('fichas').select('id,dados,atualizado_em').in('id',falta);if(r.error)return null;(r.data||[]).forEach(x=>FCACHE.f[x.id]={t:x.atualizado_em,d:x.dados});if(!GM||GM.id!==id)return false}
 fl.forEach(f=>f.dados=(FCACHE.f[f.id]||{}).d||{});
 MESA={f:fl.filter(f=>!V11||f.status==='ativa'||f.status==='exclusao_pendente'||f.status==='trava_pendente'),r:rs[1].data||[],ps:rs[2].data||[],log:V11?rs[3].data||[]:[],xp:V11?rs[4].data||[]:[],ped:V11?rs[5].data||[]:[],npcs:V11?rs[6].data||[]:[],npcA:V11&&rs[7]&&!rs[7].error?rs[7].data||[]:[],gol:[]};
 if(V11){try{const [g,ne]=await Promise.all([SB.from('golpes').select('id,atacante,alvo_ficha,alvo_npc,alvo_nome,dano,tipo,status,criado_em').eq('campanha_id',id).eq('status','aberto').order('criado_em'),SB.from('npcs').select('id,estado').eq('campanha_id',id).eq('ativo',true)]);MESA.gol=g&&!g.error?g.data||[]:[];NPCEST={};if(ne&&!ne.error)(ne.data||[]).forEach(x=>{if(x.estado&&typeof x.estado==='object')NPCEST[x.id]=x.estado})}catch(e){}}
 return true}
const MR0={npc:'',src:'',sec:'',mod:0,n:5,dif:6,spec:false,fv:false,desc:''};
function M(){return GM.mr=GM.mr||Object.assign({},MR0)}
function achaNpc(id){return id?(MESA.npcs||[]).concat(MESA.npcA||[],GM&&GM.npcs||[]).find(x=>x.id===id)||null:null}
function mrNpc(){return achaNpc(M().npc)}
const sinal=x=>x>0?' +'+x:x<0?' −'+(-x):'';
function mrParada(m,n){const mod=Math.max(-10,Math.min(10,Math.trunc(+m.mod||0)));if(!n)return {q:Math.max(0,Math.trunc(+m.n||0)),nome:''};
 if(n.tipo==='simples'){const ps=(n.dados&&n.dados.paradas)||[];const v=x=>{const p=x!==''&&x!=null?ps[+x]:null;return p?[+p[1]||0,String(p[0])]:[0,'']};const a=v(m.src),b=v(m.sec);return {q:a[0]+b[0]+mod,nome:[a[1],b[1]].filter(Boolean).join(' + ')+sinal(mod)}}
 return comFicha(n.dados||{},()=>({q:srcVal(m.src)+srcVal(m.sec)+mod,nome:[srcName(m.src),srcName(m.sec)].filter(Boolean).join(' + ')+sinal(mod)}))}
function mrSpec(m,n){if(!n||n.tipo==='simples')return '';return comFicha(n.dados||{},()=>{for(const x of [m.src,m.sec]){const k=specKey(x);if(k&&srcVal(x)>=4&&S.esp&&S.esp[k])return String(S.esp[k])}return ''})}
// Atalho 🎲: Habilidade soma o Atributo vinculado; o resto vai sozinho. Sem FV nem modificador; dif. 6 (Consciência 8).
function mrAtalho(n,x){const[t,k]=String(x).split(':');const m=Object.assign({},MR0,{npc:n.id});if(t==='hab'){m.src='attr:'+(HABA[k]||'des');m.sec=x}else{m.src=x;m.sec=''}m.dif=t==='vir'&&k==='cons'?8:6;m.spec=!!mrSpec(m,n);return m}
function mrOpts(n,m){if(n.tipo==='simples'){const ps=(n.dados&&n.dados.paradas)||[];const o=(sel,none)=>(none?'<option value="">Nenhuma</option>':'')+ps.map((p,i)=>`<option value="${i}"${String(sel)===String(i)?' selected':''}>${esc(p[0])} (${+p[1]||0})</option>`).join('');return [o(m.src,false),o(m.sec,true)]}
 return comFicha(n.dados||{},()=>{const sel=(h,v)=>v?h.replace(`value="${v}"`,`value="${v}" selected`):h;const at=ATTRL.map(a=>`<option value="attr:${a[0]}">${a[1]} (${attrVal(a[0])})</option>`).join('');
  const o1=`<optgroup label="Atributos">${at}</optgroup><optgroup label="Virtudes e outros">${VIR.map(v=>`<option value="vir:${v[0]}">${v[1]} (${srcVal('vir:'+v[0])})</option>`).join('')}<option value="fdv:x">Força de Vontade (${fdv()})</option><option value="hum:x">Humanidade (${hum()})</option></optgroup>`;
  const o2=`<option value="">Nenhuma</option><optgroup label="Habilidades (atributo vinculado)">${HABL.map(a=>`<option value="hab:${a[0]}">${a[1]} (${habVal(a[0])}) · ${srcName('attr:'+(HABA[a[0]]||'des'))}</option>`).join('')}</optgroup><optgroup label="Atributos">${at}</optgroup>${discs().filter(d=>discVal(d)).length?`<optgroup label="Disciplinas">${discs().filter(d=>discVal(d)).map(d=>`<option value="disc:${d}">${DISC[d][0]} (${discVal(d)})</option>`).join('')}</optgroup>`:''}`;
  return [sel(o1,m.src||'attr:des'),sel(o2,m.sec)]})}
function mrollForm(){const ap=apro(),m=M(),n=mrNpc();if(n&&n.tipo==='simples'&&m.src==='')m.src='0';if(n&&n.tipo!=='simples'&&!m.src)m.src='attr:des';const p=mrParada(m,n),sp=mrSpec(m,n);let campos;
 if(n){const[o1,o2]=mrOpts(n,m);campos=`<label class="full">${n.tipo==='simples'?'Parada':'Característica'}<select class="in" name="src" data-mr="src">${o1}</select></label><label class="full">+ Somar com<select class="in" name="sec" data-mr="sec">${o2}</select></label>
<label>Modificador<input type="number" name="mod" data-mr="mod" min="-10" max="10" value="${Math.trunc(+m.mod||0)}"></label>`}else campos=`<label>Dados<input type="number" name="n" data-mr="n" min="1" max="30" value="${Math.trunc(+m.n)||5}" required></label>`;
 return `<form id="f-mroll" class="dform" style="grid-template-columns:1fr 1fr">${V11?`<label class="full">NPC (opcional)<select class="in" name="npc" data-mr="npc"><option value="">Nenhum</option>${(MESA.npcs||[]).map(x=>`<option value="${x.id}"${m.npc===x.id?' selected':''}>${esc(x.nome)}</option>`).join('')}</select></label>`:''}
${campos}<label>Dificuldade<select class="in" name="dif" data-mr="dif">${[3,4,5,6,7,8,9,10].map(x=>`<option${x===+m.dif?' selected':''}>${x}</option>`).join('')}</select></label>
${n?`<p class="full mrtot" style="margin:0">Total: <b id="mrq">${Math.max(0,Math.min(30,p.q))}</b> dado(s)${p.nome?` · ${esc(p.nome)}`:''}</p>`:''}
<label class="full">O que é a rolagem (opcional)<input type="text" name="desc" data-mr="desc" maxlength="100" value="${esc(m.desc||'')}" placeholder="Ex.: guarda percebe o intruso"></label>
<label class="chk full"><input type="checkbox" name="spec" data-mr="spec"${m.spec?' checked':''}> Especialização (10 rola de novo)${sp?` · ${esc(sp)}`:''}</label><label class="chk full"><input type="checkbox" name="fv" data-mr="fv"${m.fv?' checked':''}> Força de Vontade (+1 sucesso)</label>
<div class="full mrbt"><button class="btn pri" name="ir" value="eu">Rolar só para mim</button><button class="btn mrw" name="ir" value="todos">Rolar para a mesa</button></div>
<small class="full mut">Vermelho: secreta, só você vê. Branco: todos os jogadores aprovados veem a rolagem e o resultado.</small>
${ap.length?`<details class="full"><summary>Só para alguns jogadores</summary>${ap.map(x=>`<label class="chk"><input type="checkbox" name="u" value="${x.usuario_id}"> ${esc(nomeU(x.usuario_id))}</label>`).join('')}<button class="btn" name="ir" value="alguns">Rolar para os marcados</button></details>`:''}
${GM.mres?`<div class="full dres">${GM.mres}</div>`:''}</form>`}
function mrLer(f){const m=M(),v=new FormData(f);m.npc=v.get('npc')||'';for(const k of['src','sec','desc'])if(v.has(k))m[k]=String(v.get(k)||'');if(v.has('mod'))m.mod=Math.trunc(+v.get('mod')||0);if(v.has('n'))m.n=Math.trunc(+v.get('n')||0);m.dif=+v.get('dif')||6;m.spec=!!v.get('spec');m.fv=!!v.get('fv');return m}
function mrMuda(t){const f=document.getElementById('f-mroll');if(!f||!GM)return;const k=t.dataset.mr,m=M(),antes=m.npc;mrLer(f);
 if(k==='npc'&&m.npc!==antes){Object.assign(m,{src:'',sec:'',mod:0,spec:false})}
 if(k==='sec'&&/^hab:/.test(m.sec)){const n=mrNpc();if(n&&n.tipo!=='simples')m.src='attr:'+(HABA[m.sec.slice(4)]||'des')}
 if(k==='npc'||k==='src'||k==='sec'){const n=mrNpc();if(!n||n.tipo!=='simples'){const n2=n;if(n2&&!m.src)m.src='attr:des';m.spec=!!mrSpec(m,n2)}}
 if(k==='npc'||k==='src'||k==='sec'){f.outerHTML=mrollForm();const g=document.querySelector(`#f-mroll [data-mr="${k}"]`);g&&g.focus({preventScroll:true});return}
 const q=document.getElementById('mrq');if(q){const p=mrParada(m,mrNpc());q.textContent=Math.max(0,Math.min(30,p.q))}}
function mrDesc(m,n,p){const base=m.desc?m.desc+(p.nome?` (${p.nome})`:''):p.nome||'Rolagem do mestre';return ((n?n.nome+': ':'')+base+`, dif. ${m.dif}`).slice(0,120)}
async function mrRolar(m,n,vis){const p=mrParada(m,n),q=Math.max(0,Math.min(30,p.q));if(!q&&!m.fv)return {error:{message:'Parada vazia: escolha uma característica ou some dados.'}};
 try{return V11?await SB.rpc('rolar_mestre',{p_campanha:GM.id,p_descricao:mrDesc(m,n,p),p_parada:q,p_dificuldade:+m.dif||6,p_especializacao:!!m.spec,p_forca_vontade:!!m.fv,p_visivel:vis,p_npc:n?n.id:null}):{error:{message:'O servidor ainda não tem a rolagem do mestre (v1.1).'}}}catch(e){return {error:{message:'Sem conexão.'}}}}
function mrRes(r,dif,vis){if(r.error)return `<p class="cerro">${esc(traduz(r.error.message))}</p>`;const x=r.data;return `<div class="hd ${x.resultado==='sucesso'?'ok':x.resultado==='falha crítica'?'botch':'bad'}">${x.resultado==='sucesso'?x.sucessos+' sucesso'+(x.sucessos>1?'s':''):x.resultado==='falha crítica'?'Falha crítica':'Falha'}</div><div class="dice">${(x.dados||[]).map(d=>`<span class="die ${d===1?'one':d>=+dif?'s':''}">${d}</span>`).join('')}${(x.extras||[]).map(d=>`<span class="die x ${d>=+dif?'s':''}">${d}</span>`).join('')}</div><small class="mut">${vis.length?(vis.length===apro().length?'Vista pela mesa toda.':'Visível para '+vis.map(u=>esc(nomeU(u))).join(', ')):'🔒 Secreta: só você vê.'}</small>`}
function mesaFichas(fs){const mv=V11&&GM.mv==='npc'?'npc':'jog',na=MESA.npcA||[];
 const tog=V11?`<div class="chips" role="group" aria-label="Fichas na Mesa" style="margin:0"><button class="chip${mv==='jog'?' on':''}" data-gmv="jog" aria-pressed="${mv==='jog'}">Jogadores (${fs.length})</button><button class="chip${mv==='npc'?' on':''}" data-gmv="npc" aria-pressed="${mv==='npc'}">NPCs ativos (${na.length})</button></div>`:`<h3 style="margin:0">Fichas dos jogadores (${fs.length})</h3>`;
 if(mv==='npc')return `<div class="grp">${tog}${atalhoChips()}</div>${golpesMesa()}<div class="fgrid" id="ngrid">${na.map(npcMesaCard).join('')||'<p class="mut">Nenhum NPC ativo. Na aba NPCs, toque em "Inativo" para pôr o NPC na aventura.</p>'}</div>`;
 return `<div class="grp">${tog}</div>${golpesMesa()}${gmPainel(fs)}<div class="fgrid" id="fgrid">${fs.map(cardFicha).join('')||'<p class="mut">Nenhuma ficha aprovada ainda. Quando um jogador ligar uma ficha e você aprovar, ela aparece aqui.</p>'}</div>`}
async function telaMesa(){const ok=await carregaMesa();if(!GM||GM.tab!=='mesa')return;if(ok===null){document.getElementById('stage').innerHTML=erroCarga('Mesa','Não deu para carregar a mesa.');return}if(!ok)return;
 const st=document.getElementById('stage');const fs=MESA.f;
 st.innerHTML=`${head('Mesa')}${gmAviso()}${V11?'':'<p class="cerro">O servidor ainda não tem a atualização v1.1: XP, NPCs, log e pedidos de teste ficam desligados.</p>'}
<div class="mesa"><section>${mesaFichas(fs)}</section>
<aside><h3>Rolagens</h3><div id="mfeed">${feedHTML()}</div><h3>Rolar como mestre</h3>${mrollForm()}${V11?`<h3>Log da campanha</h3><div id="mlog">${logHTML()}</div>`:''}</aside></div>`;
 ligarMesaRT()}
async function atualizaMesa(){if(!GM||GM.tab!=='mesa')return;const ok=await carregaMesa();if(!ok||!GM||GM.tab!=='mesa')return;
 const fd=document.getElementById('mfeed');if(fd)fd.innerHTML=feedHTML();const lg=document.getElementById('mlog');if(lg)lg.innerHTML=logHTML();
 const g=document.getElementById('fgrid');if(g&&!g.contains(document.activeElement)&&!GM.sujo)g.innerHTML=MESA.f.map(cardFicha).join('')||'<p class="mut">Nenhuma ficha aprovada ainda. Quando um jogador ligar uma ficha e você aprovar, ela aparece aqui.</p>'}
let rtT=null;function ligarMesaRT(){clearInterval(painelT);painelT=setInterval(()=>{if(GM&&GM.tab==='mesa'&&!document.hidden)atualizaMesa();else if(!GM||GM.tab!=='mesa')clearInterval(painelT)},V11?60000:15000);
 if(!V11||!SB||RTG&&RTG.camp===GM.id)return;try{if(RTG)SB.removeChannel(RTG);const id=GM.id;const kick=()=>{clearTimeout(rtT);rtT=setTimeout(atualizaMesa,400)};
  RTG=SB.channel('mesa-'+id).on('postgres_changes',{event:'*',schema:'public',table:'rolagens_sessao',filter:'campanha_id=eq.'+id},kick).on('postgres_changes',{event:'*',schema:'public',table:'pedidos_teste',filter:'campanha_id=eq.'+id},kick).on('postgres_changes',{event:'INSERT',schema:'public',table:'log_campanha',filter:'campanha_id=eq.'+id},kick).subscribe();RTG.camp=id}catch(e){}}
async function rolarMestre(f,sub){const m=mrLer(f),n=mrNpc(),ir=sub&&sub.value||'eu';const us=new FormData(f).getAll('u');
 if(ir==='alguns'&&!us.length){GM.mres='<p class="cerro">Marque pelo menos um jogador.</p>';f.outerHTML=mrollForm();return}
 const vis=ir==='todos'?apro().map(p=>p.usuario_id):ir==='alguns'?us:[];f.querySelectorAll('button').forEach(b=>b.disabled=true);
 const r=await mrRolar(m,n,vis);GM.mres=mrRes(r,m.dif,vis);
 const old=document.getElementById('f-mroll');if(old)old.outerHTML=mrollForm();atualizaMesa()}
function atalhoChips(){const a=GM.atv==='todos'?'todos':'eu';return `<div class="chips atv" role="group" aria-label="Os atalhos 🎲 dos NPCs rolam" style="margin:6px 0 0"><span class="mut" style="font-size:14px">Atalhos 🎲 rolam:</span><button class="chip${a==='eu'?' on':''}" data-gatv="eu" aria-pressed="${a==='eu'}">🔒 Só para mim</button><button class="chip w${a==='todos'?' on':''}" data-gatv="todos" aria-pressed="${a==='todos'}">Para a mesa</button></div>`}
function nresMostra(html){let el=document.getElementById('nresf');if(!html){el&&el.remove();return}if(!el){el=document.createElement('div');el.id='nresf';el.className='dres nresf';el.setAttribute('role','status');document.body.appendChild(el)}el.innerHTML=html}
async function atalhoNpc(n,m){if(!n||!GM)return;const vis=GM.atv==='todos'?apro().map(p=>p.usuario_id):[];const p=mrParada(m,n);GM.nlast=m;
 const tit=`<div class="rmh"><b>${esc(n.nome)}: ${esc(p.nome)} · dif. ${m.dif}</b><button class="btn rx" data-gnresx="1" aria-label="Fechar o resultado">×</button></div>`;
 nresMostra(tit+'<p class="mut">Rolando…</p>');const r=await mrRolar(m,n,vis);if(!GM)return nresMostra('');
 nresMostra(tit+mrRes(r,m.dif,vis)+`<div class="chips" style="margin-top:6px"><button class="chip" data-gnpan="1">Mais opções no painel</button></div>`);if(GM.tab==='mesa')atualizaMesa()}
async function gmForm(f,sub){const v=new FormData(f);let k=f.dataset.gform,fid=f.dataset.fid||v.get('fid');if(fid)GM.pf=fid;if(k==='xp'&&fid==='*')k='xpmesa';GM.msg='';GM.erro=0;let r;const btn=f.querySelector('button.pri');if(btn)btn.disabled=true;
 try{if(k==='xp')r=await SB.rpc('enviar_xp',{p_campanha:GM.id,p_fichas:[fid],p_valor:+v.get('valor'),p_motivo:v.get('motivo')||''});
  else if(k==='xpmesa')r=await SB.rpc('enviar_xp',{p_campanha:GM.id,p_fichas:MESA.f.map(x=>x.id),p_valor:+v.get('valor'),p_motivo:v.get('motivo')||''});
  else if(k==='bonus'){const[c,ch]=v.get('alvo').split(':');r=await SB.rpc('conceder_bonus',{p_ficha:fid,p_cat:c,p_chave:ch,p_delta:+(sub&&sub.value||1),p_motivo:v.get('motivo')||''})}
  else if(k==='estado'){const cp=String(v.get('campo')),[ck,cv]=cp.split(':');const ok=await aplicarAjuste(cv!=null?{[ck]:+cv}:{[cp]:+v.get('delta')||0},String(v.get('motivo')||'Ajuste do mestre').slice(0,120),fid);r=ok?{}:{error:{message:GM.msg||'Não deu para ajustar.'}}}
  else if(k==='golpe'){const[a,ai]=String(v.get('alvo')||'').split(':');r=await SB.rpc('golpe_mestre',{p_campanha:GM.id,p_alvo_ficha:a==='f'?ai:null,p_alvo_npc:a==='n'?ai:null,p_parada:+v.get('n')||1,p_tipo:String(v.get('tipo')),p_atacante:String(v.get('at')||'')||null});if(btn)btn.disabled=false;if(r.error){GM.erro=1;GM.msg=/golpe_mestre|PGRST202/.test(r.error.message+r.error.code)?'O servidor ainda não tem a atualização de ataque com alvo.':traduz(r.error.message)}else{const x=r.data||{};GM.msg=`Dano rolado contra ${x.alvo_nome}: ${x.dano} ${x.dano===1?'sucesso':'sucessos'} [${(x.dados||[]).join(' ')}]. ${x.status==='aberto'?(x.alvo_npc?'Role a absorção do NPC abaixo.':'Esperando o jogador rolar a absorção.'):'Sem dano.'}`}GM.sujo=false;return telaMesa()}
  else if(k==='equip'){if(btn)btn.disabled=false;const cod=String(v.get('cod'));if(cod==='*'){CT.erro='';return abrirItem(fid)}CT.erro='';const x=CATEQ.find(c=>c.cod===cod);const it=JSON.parse(JSON.stringify(x));if(it.abs)it.on=true;await eqOp('add',{item:it},fid);return telaMesa()}
  else if(k==='teste')r=await SB.rpc('pedir_teste',{p_ficha:fid,p_atributo:v.get('a'),p_habilidade:v.get('h')||null,p_dificuldade:+v.get('dif'),p_texto:v.get('texto')||''})}catch(e){r={error:{message:'Sem conexão. Tente de novo.'}}}
 if(btn)btn.disabled=false;if(r&&r.error){GM.erro=1;GM.msg=traduz(r.error.message)}else {const f=MESA.f.find(x=>x.id===fid);GM.msg={xp:`${v.get('valor')} XP enviados para ${f?f.nome||'a ficha':'a ficha'}.`,xpmesa:`${v.get('valor')} XP enviados para a mesa toda.`,bonus:'Bônus aplicado. Fica registrado como concedido pelo mestre.',estado:'Contadores ajustados. Ficou registrado no log.',teste:`Pedido enviado para ${f?esc(nomeU(f.dono_id)):'o jogador'}. O resultado aparece aqui assim que ${f?esc(nomeU(f.dono_id)):'ele'} rolar.`}[k]}
 GM.sujo=false;telaMesa()}
async function acaoMesa(d){GM.msg='';GM.erro=0;let r;
 if(d.gdest){GM.dest=GM.dest===d.gdest?null:d.gdest;GM.sujo=false;const g=document.getElementById('fgrid');if(g)g.innerHTML=MESA.f.map(cardFicha).join('');const el=document.getElementById('fc-'+d.gdest);el&&el.scrollIntoView({block:'nearest'});return}
 if(d.gmv){GM.mv=d.gmv;return telaMesa()}
 if(d.glogf){GM.logf=d.glogf;const lg=document.getElementById('mlog');if(lg)lg.innerHTML=logHTML();return}
 if(d.gfav)r=await SB.rpc('favoritar_log',{p_id:d.gfav,p_favorito:d.v==='1'});
 if(d.ganular&&GM.anu!==d.ganular){GM.anu=d.ganular;const f=MESA.f.find(x=>MESA.xp.some(l=>l.id===d.ganular&&l.ficha_id===x.id));abrirModal('Anular compra',`<p>Anular esta compra? ${esc(d.c)} volta para ${esc(d.a)} e ${esc(f?nomeU(f.dono_id):'o jogador')} recebe ${esc(d.n)} XP de volta.</p><div class="nav" style="justify-content:flex-start"><button class="btn pri" data-ganular="${d.ganular}">Anular</button><button class="btn" id="contax2">Manter</button></div>`);return}
 if(d.ganular){GM.anu=null;fecharModal();r=await SB.rpc('anular_compra',{p_lancamento:d.ganular})}
 if(d.gcteste)r=await SB.rpc('cancelar_teste',{p_pedido:d.gcteste});
 if(r&&r.error){GM.erro=1;GM.msg=traduz(r.error.message);return telaMesa()}if(d.ganular)GM.msg='Compra anulada e XP devolvido.';if(d.ganular)return telaMesa();atualizaMesa()}
/* --- jogadores: fila de fichas e limite --- */
async function telaJog2(){const id=GM.id;const [{data:ps,error:e1},{data:fs}]=await Promise.all([SB.from('participantes').select('usuario_id,status,papel,max_fichas,perfis(nome)').eq('campanha_id',id),SB.from('fichas').select('id,nome,dono_id,status').eq('campanha_id',id)]);
 if(!GM||GM.tab!=='jog')return;if(e1){document.getElementById('stage').innerHTML=erroCarga('Jogadores','Não deu para carregar os jogadores.');return}
 MESA.ps=ps||[];const nm=p=>esc(p.perfis&&p.perfis.nome||'Jogador sem nome');const js=MESA.ps.filter(p=>p.papel==='jogador');const pend=js.filter(p=>p.status==='pendente'),apr=js.filter(p=>p.status==='aprovado'),rec=js.filter(p=>p.status==='recusado');
 const fp=(fs||[]).filter(f=>f.status==='pendente'),fx=(fs||[]).filter(f=>f.status==='exclusao_pendente'),ft=(fs||[]).filter(f=>f.status==='trava_pendente');const conta=u=>(fs||[]).filter(f=>f.dono_id===u).length;
 document.getElementById('stage').innerHTML=`${head('Jogadores')}${gmAviso()}<div class="g2"><div>
<h3>Convite</h3><p>Passe este código para os jogadores, ou mande o link: quem abrir já cai no pedido para entrar.</p><p>Código: <b class="cod">${esc(GM.codigo||'…')}</b></p>
<div class="chips"><button class="chip" data-ccopiar="${esc(GM.codigo||'')}">Copiar link de convite</button><button class="chip" data-gnovo="1">Gerar código novo</button></div>
<p class="mut">Gerar um código novo invalida o antigo. Quem já entrou continua na campanha.</p>
<h3>Pedidos esperando você (${fp.length+fx.length+ft.length+pend.length})</h3>${ft.map(f=>`<div class="prow"><span>${esc(nomeU(f.dono_id))} quer colocar a ficha <b>${fichaNome(f)}</b> em jogo. Depois disso, ela só muda com XP ou pelo mestre.</span><button class="btn" data-gver="${f.id}">Ver ficha</button><button class="btn pri" data-gfap="${f.id}">Aprovar</button><button class="btn" data-gfrec="${f.id}">Recusar</button></div>`).join('')}${pend.map(p=>`<div class="prow"><span>${nm(p)} quer entrar na campanha.</span><button class="btn pri" data-gapr="${p.usuario_id}">Aceitar</button><button class="btn" data-grec="${p.usuario_id}" data-n="${nm(p)}">Recusar</button></div>`).join('')}${fp.map(f=>`<div class="prow"><span>${esc(nomeU(f.dono_id))} quer usar a ficha <b>${fichaNome(f)}</b> nesta campanha.</span><button class="btn" data-gver="${f.id}">Ver ficha</button><button class="btn pri" data-gfap="${f.id}">Aprovar</button><button class="btn" data-gfrec="${f.id}">Recusar</button></div>`).join('')}${fx.map(f=>`<div class="prow"><span>${esc(nomeU(f.dono_id))} quer excluir a ficha <b>${fichaNome(f)}</b>.</span><button class="btn" data-gver="${f.id}">Ver ficha</button><button class="btn pri" data-gfap="${f.id}">Aprovar exclusão</button><button class="btn" data-gfrec="${f.id}">Recusar</button></div>`).join('')}${fp.length+fx.length+ft.length+pend.length?'':'<p class="mut">Nenhum pedido esperando.</p>'}</div>
<div>
<h3>Na campanha (${apr.length})</h3>${apr.map(p=>`<div class="prow"><span>${nm(p)} <small class="mut">${conta(p.usuario_id)===1?'1 ficha':conta(p.usuario_id)+' fichas'}${conta(p.usuario_id)>(p.max_fichas||1)?` · já tem ${conta(p.usuario_id)} fichas na campanha. O limite novo só vale para pedidos futuros.`:''}</small></span><label class="mut" style="display:flex;gap:6px;align-items:center;font-size:14px"><span title="Quantas fichas este jogador pode ter na campanha, de 1 a 5.">Fichas permitidas</span> <select class="in" style="width:auto;min-height:40px" data-gmax="${p.usuario_id}">${[1,2,3,4,5].map(n=>`<option${(p.max_fichas||1)===n?' selected':''}>${n}</option>`).join('')}</select></label><button class="btn" data-grem="${p.usuario_id}" data-n="${nm(p)}">Remover</button></div>`).join('')||'<p class="mut">Ninguém aprovado ainda.</p>'}
${rec.length?`<p class="mut">Recusados (dá para aceitar depois):</p>${rec.map(p=>`<div class="prow"><span class="mut">${nm(p)}</span><button class="btn" data-gapr="${p.usuario_id}">Aceitar</button></div>`).join('')}`:''}</div></div>`}
const PEDF={trava_pendente:'quer colocar esta ficha em jogo. Depois disso, ela só muda com XP ou pelo mestre.',pendente:'quer usar esta ficha nesta campanha.',exclusao_pendente:'quer excluir esta ficha.'};
function verFichaHTML(f){const d=Object.assign({},f.dados||{},{estado:f.estado||{}});const ex=f.status==='exclusao_pendente';
 return `<p class="mut">${esc(nomeU(f.dono_id))} ${PEDF[f.status]||''} Somente leitura.</p><div class="vfic">${comFicha(d,()=>fichaJogo(true))}</div>
<div class="nav vfa" style="justify-content:flex-start"><button class="btn pri" data-gfap="${f.id}">${ex?'Aprovar exclusão':'Aprovar'}</button><button class="btn" data-gfrec="${f.id}">Recusar</button></div>`}
async function verFicha(id){abrirModal('Ficha','<p class="mut">Carregando…</p>');let r;try{r=await SB.from('fichas').select('id,nome,dono_id,status,dados,estado,travada').eq('id',id).maybeSingle()}catch(e){r={error:1}}
 if(r.error||!r.data)return abrirModal('Ficha','<p class="cerro" role="alert">Não deu para abrir esta ficha. Confira a internet e tente de novo.</p><button class="btn" data-gver="'+esc(id)+'">Tentar de novo</button>');
 abrirModal('Ficha: '+(r.data.nome||'sem nome'),verFichaHTML(r.data))}
async function acaoJog2(d){if(!document.getElementById('contam').hidden)fecharModal();GM.msg='';GM.erro=0;const r=await SB.rpc('responder_ficha',{p_ficha:d.gfap||d.gfrec,p_aprovar:!!d.gfap});if(r.error){GM.erro=1;GM.msg=traduz(r.error.message)}else GM.msg='Pronto.';render()}
async function mudaMax(u,n){GM.msg='';GM.erro=0;const r=await SB.rpc('definir_max_fichas',{p_campanha:GM.id,p_usuario:u,p_max:+n});if(r.error){GM.erro=1;GM.msg=traduz(r.error.message)}else GM.msg='Limite de fichas atualizado.';render()}
/* --- NPCs --- */
let NPCED=null;
function npcSimplesForm(n){const d=n&&n.dados||{};return `<form id="f-npc" class="gcamp" data-id="${n?n.id:''}"><div class="g2"><div>
<label>Nome<input type="text" name="nome" maxlength="80" required value="${esc(n?n.nome:'')}"></label><label>Quem é (clã, papel)<input type="text" name="quem" maxlength="120" value="${esc(d.quem||'')}" placeholder="Ex.: Ventrue, dono do clube"></label>
<label>Paradas prontas (uma por linha: nome = dados)<textarea name="paradas" rows="6" maxlength="1200" placeholder="Soco = 6&#10;Perceber mentira = 5&#10;Dominação = 7">${esc((d.paradas||[]).map(p=>p[0]+' = '+p[1]).join('\n'))}</textarea></label></div>
<div><label>Sangue máximo<input type="number" name="sangue" min="0" max="50" value="${d.sangue||10}"></label><label>Força de Vontade<input type="number" name="fdv" min="0" max="10" value="${d.fdv||5}"></label><label>Notas<textarea name="notas" rows="5" maxlength="1500">${esc(d.notas||'')}</textarea></label></div></div>
<div class="nav" style="justify-content:flex-start"><button class="btn pri">Salvar NPC</button><button class="btn" type="button" data-gnpcx="1">Cancelar</button></div></form>`}
function npcCorpo(n){const d=n.dados||{};if(n.tipo==='simples')return `${d.quem?`<p class="mut" style="margin:0 0 6px">${esc(d.quem)}</p>`:''}<p style="font-size:14px;margin:0 0 6px">Sangue ${+d.sangue||0} · FV ${+d.fdv||0}</p>${(d.paradas||[]).map((p,i)=>`<div class="jr"><span>${esc(p[0])}</span><b>${+p[1]||0}</b><button class="rb" data-gnroll="${n.id}" data-i="${i}" aria-label="Rolar ${esc(p[0])}">🎲</button></div>`).join('')||'<p class="mut">Sem rolagens definidas. Edite o NPC na aba NPCs.</p>'}${d.notas?`<p class="mut" style="font-size:14px;white-space:pre-wrap">${esc(d.notas)}</p>`:''}`;
 const vis=(GM.nvis||{})[n.id]||'txt';
 return `<div class="chips" role="group" aria-label="Como ver ${esc(n.nome)}" style="margin:0 0 8px"><button class="chip${vis==='txt'?' on':''}" data-gnvis="${n.id}" data-v="txt" aria-pressed="${vis==='txt'}">Texto</button><button class="chip${vis==='ficha'?' on':''}" data-gnvis="${n.id}" data-v="ficha" aria-pressed="${vis==='ficha'}">Ficha aberta</button></div>${vis==='txt'?`<pre class="out">${esc(textoDe(d))}</pre>`:`<div class="vfic">${comFicha(d,()=>{NPCRB=n.id;ENX=true;try{return fichaJogo(true)}finally{NPCRB=null;ENX=false}})}</div>`}`}
function npcMesaCard(n){return `<div class="ccard" id="nc-${n.id}"><div class="ch"><b>${esc(n.nome)}</b><span class="pill">${n.tipo==='simples'?'Simplificada':'Completa'}</span></div>${vitNpc(n)}${npcCorpo(n)}</div>`}
function npcCard(n){const d=n.dados||{};const simp=n.tipo==='simples';
 const sel=GM.nsel&&GM.nsel.has(n.id);
 return `<div class="ccard${sel?' sel':''}"><div class="ch">${GM.nsel?`<button class="chip ${sel?'on':''}" data-gnsel="${n.id}" aria-pressed="${!!sel}" aria-label="Selecionar ${esc(n.nome)}">${sel?'☑':'☐'}</button>`:''}<b>${esc(n.nome)}</b><span class="pill">${simp?'Simplificada':'Completa'}</span><button class="chip${n.ativo?' on':''}" data-gnativo="${n.id}" aria-pressed="${!!n.ativo}" title="Ativos aparecem na Mesa">${n.ativo?'✓ Ativo na aventura':'Inativo'}</button></div>${simp?npcCorpo(n):`<details data-gnab="${n.id}"${(GM.nab||{})[n.id]?' open':''}><summary><span class="sa">Ver ficha</span><span class="sf">Fechar ficha</span></summary>${npcCorpo(n)}</details>`}
<div class="chips" style="margin-top:8px">${simp?`<button class="chip" data-gnedit="${n.id}">Editar</button><button class="chip" data-gncomp="${n.id}">Tornar completa</button>`:`<button class="chip" data-gncriador="${n.id}">Editar no criador</button>`}<button class="chip" data-gndel="${n.id}">Apagar</button></div>${GM.ndel===n.id?`<p class="cerro" style="margin-top:8px">Apagar ${esc(n.nome)}? Não dá para desfazer. <button class="btn pri" data-gndelok="${n.id}">Apagar</button></p>`:''}</div>`}
async function telaNpc(){const st=document.getElementById('stage');if(!V11){st.innerHTML=`${head('NPCs')}<p class="cerro">Os NPCs dependem da atualização v1.1 do servidor, que ainda não foi aplicada.</p>`;return}
 const [{data,error},{data:cs}]=await Promise.all([SB.from('npcs').select('id,nome,tipo,dados,campanha_id,ativo').eq('campanha_id',GM.id).order('nome'),SB.rpc('minhas_campanhas')]);if(!GM||GM.tab!=='npc')return;
 if(error){st.innerHTML=erroCarga('NPCs','Não deu para carregar os NPCs.');return}
 GM.npcs=data||[];const outras=(cs||[]).filter(c=>c.papel==='mestre'&&c.campanha_id!==GM.id);const cheio=GM.npcs.length>=50;
 st.innerHTML=`${head('NPCs',pill(GM.npcs.length+' de 50 NPCs',cheio?-1:1))}${gmAviso()}<p>Só você vê os NPCs. A ficha simplificada tem só o que você usa na mesa; a completa segue as regras de criação.</p>
${cheio&&!GM.nsel?'<p class="cerro">Você chegou a 50 NPCs. Escolha quais apagar para abrir espaço. <button class="btn pri" data-gnselm="1">Escolher quais apagar</button></p>':''}${GM.nsel?`<div class="box" style="position:sticky;top:0;z-index:2"><p style="margin:0 0 8px">Marque os NPCs que quer apagar.</p>${GM.nseldel?`<p class="cerro">Apagar ${GM.nsel.size===1?'1 NPC':GM.nsel.size+' NPCs'}? Não dá para desfazer. <button class="btn pri" data-gnseldelok="1">Apagar</button> <button class="btn" data-gnselm="0">Cancelar</button></p>`:`<button class="btn pri" data-gnseldel="1" ${GM.nsel.size?'':'disabled'}>Apagar selecionados (${GM.nsel.size})</button> <button class="btn" data-gnselm="0">Cancelar</button>`}</div>`:''}
${GM.nform!==undefined?npcSimplesForm(GM.nform?GM.npcs.find(n=>n.id===GM.nform):null):`<div class="chips" style="margin-bottom:12px"><button class="chip" data-gnnovo="1" ${cheio?'disabled':''}>+ Novo NPC</button><label class="chip" style="display:inline-flex;align-items:center;cursor:pointer${cheio?';opacity:.5;pointer-events:none':''}">Importar PDF ou JSON<input type="file" id="npcfile" accept=".json,.pdf,application/json,application/pdf" hidden></label>${outras.length?`<button class="chip" data-gncopiar="1" ${cheio?'disabled':''}>Copiar de outra campanha</button>`:''}${GM.npcs.length&&!GM.nsel?'<button class="chip" data-gnselm="1">Apagar vários</button>':''}</div>`}
${GM.ncop?`<div class="ccard"><h3 style="margin-top:0">Copiar de outra campanha</h3><div id="ncop"><p class="mut">Carregando…</p></div></div>`:''}
${GM.npcs.length?atalhoChips():''}<div class="npcs">${GM.npcs.map(npcCard).join('')||'<p class="mut">Nenhum NPC ainda. Crie um ou importe de um PDF do site, de um arquivo JSON ou de outra campanha sua.</p>'}</div>`;
 if(GM.ncop){const {data:ns}=await SB.from('npcs').select('id,nome,tipo,campanha_id').in('campanha_id',outras.map(c=>c.campanha_id)).order('nome');const el=document.getElementById('ncop');if(el)el.innerHTML=(ns||[]).map(n=>`<div class="prow"><span>${esc(n.nome)} <small class="mut">${esc((outras.find(c=>c.campanha_id===n.campanha_id)||{}).nome||'')}</small></span><button class="btn" data-gncop="${n.id}">Copiar</button></div>`).join('')||'<p class="mut">Suas outras campanhas não têm NPCs.</p>'}}
function parseParadas(t){return String(t||'').split('\n').map(l=>l.trim()).filter(Boolean).slice(0,30).map(l=>{const m=l.match(/^(.{1,60}?)\s*[=:]\s*(\d{1,2})\s*$/);return m?[m[1].trim(),Math.min(30,+m[2])]:null}).filter(Boolean)}
async function salvarNpc(f){const v=new FormData(f);const dados={quem:String(v.get('quem')||'').slice(0,120),paradas:parseParadas(v.get('paradas')),sangue:Math.min(50,Math.max(0,+v.get('sangue')||0)),fdv:Math.min(10,Math.max(0,+v.get('fdv')||0)),notas:String(v.get('notas')||'').slice(0,1500)};const nome=String(v.get('nome')||'').trim().slice(0,80);
 GM.msg='';GM.erro=0;let r;if(f.dataset.id)r=await SB.from('npcs').update({nome,dados}).eq('id',f.dataset.id);else r=await SB.rpc('criar_npc',{p_campanha:GM.id,p_nome:nome,p_tipo:'simples',p_dados:dados});
 if(r.error){GM.erro=1;GM.msg=traduz(r.error.message)}else{GM.msg='NPC salvo.';delete GM.nform}telaNpc()}
async function acaoNpc(d,b){GM.msg='';GM.erro=0;let r;
 if(d.gnnovo){GM.nform=null;return telaNpc()}if(d.gnedit){GM.nform=d.gnedit;return telaNpc()}if(d.gnpcx){delete GM.nform;return telaNpc()}
 if(d.gncopiar){GM.ncop=!GM.ncop;return telaNpc()}
 if(d.gnselm){GM.nsel=d.gnselm==='1'?new Set():null;GM.nseldel=0;return telaNpc()}
 if(d.gnsel){GM.nsel[GM.nsel.has(d.gnsel)?'delete':'add'](d.gnsel);GM.nseldel=0;return telaNpc()}
 if(d.gnseldel){GM.nseldel=1;return telaNpc()}
 if(d.gnseldelok){const ids=[...GM.nsel];r=await SB.from('npcs').delete().in('id',ids);if(r.error){GM.erro=1;GM.msg=traduz(r.error.message)}else{GM.msg=ids.length===1?'1 NPC apagado.':ids.length+' NPCs apagados.';GM.nsel=null}GM.nseldel=0;return telaNpc()}if(d.gndel){GM.ndel=d.gndel;return telaNpc()}
 if(d.gndelok){r=await SB.from('npcs').delete().eq('id',d.gndelok);GM.ndel=null;if(!r.error)GM.msg='NPC apagado.'}
 if(d.gncop){r=await SB.rpc('copiar_npc',{p_npc:d.gncop,p_campanha:GM.id});if(!r.error){GM.msg='NPC copiado.';GM.ncop=false}}
 if(d.gncomp){const n=GM.npcs.find(x=>x.id===d.gncomp);const f=blank();f.nome=n.nome;f.conceito=(n.dados&&n.dados.quem||'').slice(0,80);r=await SB.from('npcs').update({tipo:'completa',dados:exportavel(f)}).eq('id',n.id);if(!r.error)return editarNpc(Object.assign({},n,{tipo:'completa',dados:exportavel(f)}))}
 if(d.gncriador){return editarNpc(GM.npcs.find(x=>x.id===d.gncriador))}
 const achaN=id=>(GM.npcs||[]).concat(MESA.npcA||[]).find(x=>x.id===id);
 const paraRoller=m=>{GM.mr=Object.assign({},MR0,m);GM.mres='';nresMostra('');const f=document.getElementById('f-mroll');if(GM.tab==='mesa'&&f){f.outerHTML=mrollForm();const g=document.getElementById('f-mroll');g&&g.scrollIntoView({block:'center'});return}GM.tab='mesa';render();setTimeout(()=>{const g=document.getElementById('f-mroll');g&&g.scrollIntoView({block:'center'})},600)};
 if(d.gnpan){if(GM.nlast)paraRoller(GM.nlast);return}
 if(d.gnroll){const n=achaN(d.gnroll);const p=n&&n.dados&&(n.dados.paradas||[])[+d.i];if(p)atalhoNpc(n,Object.assign({},MR0,{npc:n.id,src:String(+d.i)}));return}
 if(d.gnrl){const n=achaN(d.gnid);if(!n)return;atalhoNpc(n,mrAtalho(n,d.gnrl));return}
 if(d.gnvis){GM.nvis=GM.nvis||{};GM.nvis[d.gnvis]=d.v;if(GM.tab==='mesa'){const n=achaN(d.gnvis),el=document.getElementById('nc-'+d.gnvis);if(n&&el)el.outerHTML=npcMesaCard(n);return}return telaNpc()}
 if(d.gnativo){const n=achaN(d.gnativo);r=await SB.from('npcs').update({ativo:!(n&&n.ativo)}).eq('id',d.gnativo);if(!r.error)GM.msg=n&&n.ativo?`${n.nome} saiu da Mesa.`:`${n?n.nome:'NPC'} está ativo na aventura e aparece na Mesa.`}
 if(r&&r.error){GM.erro=1;GM.msg=traduz(r.error.message)}telaNpc()}
async function importarNpc(file){GM.msg='';GM.erro=0;try{const f=await lerArquivoFicha(file);const r=await SB.rpc('criar_npc',{p_campanha:GM.id,p_nome:(f.nome||'NPC importado').slice(0,80),p_tipo:'completa',p_dados:exportavel(f)});if(r.error)throw new Error(traduz(r.error.message));GM.msg=`NPC "${f.nome||'sem nome'}" importado.`}catch(e){GM.erro=1;GM.msg='Não deu para importar: '+(e.message||'arquivo inválido')+'.'}telaNpc()}
function editarNpc(n){NPCED={id:n.id,camp:GM.id,nome:n.nome,voltar:S};S=Object.assign(blank(),migraQ(limpaFicha(n.dados||{})));S.id='npc-'+n.id;S.step=Math.min(S.step,STEPS.length-1);GM=null;clearInterval(painelT);sessionStorage.removeItem('gm');render();window.scrollTo({top:0})}
async function salvarNpcCriador(sair){if(!NPCED)return;const b=document.getElementById('npcsalvar');b&&(b.disabled=true);const r=await SB.from('npcs').update({nome:(S.nome||NPCED.nome||'NPC').slice(0,80),dados:exportavel(S)}).eq('id',NPCED.id);
 const m=document.getElementById('npcmsg');if(r.error){m&&(m.textContent=traduz(r.error.message));b&&(b.disabled=false);return}
 if(!sair){m&&(m.textContent='Salvo.');b&&(b.disabled=false);return}const c=NPCED.camp;S=NPCED.voltar;NPCED=null;await abrirGM(c);GM.tab='npc';render()}
function npcBanner(){return `<div class="npced"><b>Editando NPC: ${esc(S.nome||NPCED.nome)}</b><span class="mut">As mudanças só valem depois de salvar.</span><button class="btn pri" id="npcsalvar">Salvar e voltar</button><button class="btn" id="npcsalvar2">Salvar</button><button class="btn ghost" id="npcsair">Sair sem salvar</button><span id="npcmsg" class="mut" role="status"></span></div>`}

/* ===== Equipamentos: catálogo, área na ficha, item customizável, dano e absorção ===== */
const EQC={branca:'Arma branca',fogo:'Arma de fogo',armadura:'Armadura ou defesa',consumivel:'Consumível',outro:'Outro (só bônus ou anotação)'};
const TPD={c:'contusão',l:'letal',a:'agravado'};
const EQH={bri:'Briga',bra:'Armas Brancas',fog:'Armas de Fogo',esp:'Esportes (arremesso)'};
// Catálogo do sistema (V:tM 3ª ed. Revisada). Números de regra; textos próprios.
const CATEQ=[
 {cod:'cassetete',nome:'Cassetete ou soco-inglês',cat:'branca',dano:1,forca:true,tipo:'c',hab:'bra'},
 {cod:'taco',nome:'Taco ou porrete',cat:'branca',dano:2,forca:true,tipo:'c',hab:'bra'},
 {cod:'faca',nome:'Faca',cat:'branca',dano:1,forca:true,tipo:'l',hab:'bra'},
 {cod:'espada',nome:'Espada',cat:'branca',dano:2,forca:true,tipo:'l',hab:'bra'},
 {cod:'machado',nome:'Machado',cat:'branca',dano:3,forca:true,tipo:'l',hab:'bra'},
 {cod:'estaca',nome:'Estaca de madeira',cat:'branca',dano:1,forca:true,tipo:'l',hab:'bra',nota:'Cravada no coração de um vampiro (o mestre sobe a dificuldade e pede 3 sucessos de dano), deixa a vítima paralisada.'},
 {cod:'rev-leve',nome:'Revólver leve (.38)',cat:'fogo',dano:4,tipo:'l',hab:'fog',info:'Alcance 12 m · cadência 3 · 6 tiros'},
 {cod:'rev-pesado',nome:'Revólver pesado (.44 Magnum)',cat:'fogo',dano:6,tipo:'l',hab:'fog',info:'Alcance 35 m · cadência 2 · 6 tiros'},
 {cod:'pist-leve',nome:'Pistola leve (9 mm)',cat:'fogo',dano:4,tipo:'l',hab:'fog',info:'Alcance 20 m · cadência 4 · 17+1 tiros'},
 {cod:'pist-pesada',nome:'Pistola pesada (.45)',cat:'fogo',dano:5,tipo:'l',hab:'fog',info:'Alcance 30 m · cadência 3 · 7+1 tiros'},
 {cod:'rifle',nome:'Rifle (.30-06)',cat:'fogo',dano:8,tipo:'l',hab:'fog',info:'Alcance 200 m · cadência 1 · 5+1 tiros'},
 {cod:'smg-peq',nome:'Submetralhadora pequena',cat:'fogo',dano:4,tipo:'l',hab:'fog',info:'Alcance 25 m · cadência 3 · 30+1 tiros · rajada'},
 {cod:'smg-gr',nome:'Submetralhadora grande',cat:'fogo',dano:4,tipo:'l',hab:'fog',info:'Alcance 50 m · cadência 3 · 30+1 tiros · rajada'},
 {cod:'fuzil',nome:'Fuzil de assalto',cat:'fogo',dano:7,tipo:'l',hab:'fog',info:'Alcance 150 m · cadência 3 · 42+1 tiros · rajada'},
 {cod:'escopeta',nome:'Escopeta',cat:'fogo',dano:8,tipo:'l',hab:'fog',info:'Alcance 20 m · cadência 1 · 5+1 tiros'},
 {cod:'besta',nome:'Besta',cat:'fogo',dano:5,tipo:'l',hab:'fog',info:'Alcance 20 m · cadência 1 · 1 virote'},
 {cod:'arm1',nome:'Roupa reforçada (classe 1)',cat:'armadura',abs:1,pen:0},
 {cod:'arm2',nome:'Jaqueta blindada (classe 2)',cat:'armadura',abs:2,pen:1},
 {cod:'arm3',nome:'Colete à prova de balas (classe 3)',cat:'armadura',abs:3,pen:1},
 {cod:'arm4',nome:'Colete pesado (classe 4)',cat:'armadura',abs:4,pen:2},
 {cod:'arm5',nome:'Armadura tática completa (classe 5)',cat:'armadura',abs:5,pen:3},
 {cod:'bolsa',nome:'Bolsa de sangue',cat:'consumivel',qtd:1,ef:{sangue:1},nota:'Sangue de hospital, frio e sem vida, mas mata a fome.'},
 {cod:'animal',nome:'Sangue animal (frasco)',cat:'consumivel',qtd:1,ef:{sangue:1},nota:'Sangue de rato ou cachorro. Alimenta pouco e tem gosto ruim.'},
 {cod:'kit',nome:'Kit de primeiros socorros',cat:'consumivel',qtd:3,rol:{a:'attr:int',h:'hab:med',dif:6},nota:'Para tratar mortais. Vampiros se curam com sangue.'},
 {cod:'municao',nome:'Munição extra (pente)',cat:'consumivel',qtd:2,nota:'Recarregar gasta um turno.'}];
const eqL=()=>Array.isArray(S.eq)?S.eq:[];
const temDano=e=>!!(e&&((+e.dano||0)>0||e.forca));
const N0=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b;
function refOk(r){const[t,k]=String(r||'').split(':');if(t==='hum'||t==='fdv')return k==='x';if(t==='attr')return ATTRL.some(a=>a[0]===k);if(t==='hab')return HABL.some(a=>a[0]===k);if(t==='vir')return VIR.some(v=>v[0]===k);if(t==='disc')return !!DISC[k];return false}
// mesmas regras do banco (_equip_problema): o que não passa, some
function limpaEq(a){if(!Array.isArray(a))return [];const ids=new Set(),r=[];
 for(const e of a.slice(0,40)){if(!e||typeof e!=='object'||Array.isArray(e))continue;const id=typeof e.id==='string'?e.id.slice(0,24):'',nome=typeof e.nome==='string'?e.nome.trim().slice(0,60):'';if(!id||!nome||ids.has(id)||!EQC[e.cat])continue;ids.add(id);
  const o={id,nome,cat:e.cat};const T=(k,n)=>{if(typeof e[k]==='string'&&e[k])o[k]=e[k].slice(0,n)};T('cod',24);T('info',80);T('nota',300);
  if(N0(e.dano,0,15))o.dano=e.dano;if(N0(e.abs,0,5))o.abs=e.abs;if(N0(e.pen,0,5))o.pen=e.pen;if(N0(e.qtd,0,99))o.qtd=e.qtd;
  if(typeof e.forca==='boolean')o.forca=e.forca;if(typeof e.on==='boolean')o.on=e.on;if(['c','l','a'].includes(e.tipo))o.tipo=e.tipo;if(EQH[e.hab])o.hab=e.hab;if(e.origem==='mestre'||e.origem==='jogador')o.origem=e.origem;
  if(e.ef&&typeof e.ef==='object'){const f={};for(const k of['sangue','fdv'])if(N0(e.ef[k],-10,10)&&e.ef[k])f[k]=e.ef[k];if(Object.keys(f).length)o.ef=f}
  if(e.rol&&typeof e.rol==='object'&&refOk(e.rol.a)&&['attr','vir','hum','fdv'].includes(String(e.rol.a).split(':')[0])&&(!e.rol.h||refOk(e.rol.h))&&N0(e.rol.dif,3,10))o.rol={a:e.rol.a,h:e.rol.h||'',dif:e.rol.dif};
  if(Array.isArray(e.bon)){const b=e.bon.slice(0,6).filter(x=>x&&refOk(x.ref)&&N0(x.n,-5,5)&&x.n).map(x=>({ref:x.ref,n:x.n}));if(b.length)o.bon=b}
  r.push(o)}return r}
const emUso=e=>e.on!==false;
function eqPen(){let n=0;for(const e of eqL())if(e.abs>0&&emUso(e))n+=e.pen||0;return n}
function eqBonus(ref){let n=0;for(const e of eqL())if(emUso(e)&&e.bon)for(const b of e.bon)if(b.ref===ref)n+=b.n;return n}
function eqArma(id){if(id==='soco')return {id,nome:'Soco',dano:0,forca:true,tipo:'c',hab:'bri'};if(id==='mordida')return {id,nome:'Mordida',dano:1,forca:true,tipo:'a',hab:'bri',nota:'Só depois de agarrar.'};const e=eqL().find(x=>x.id===id);return temDano(e)?e:null}
const refNome=r=>{const[t,k]=String(r).split(':');if(t==='disc')return DISC[k]?DISC[k][0]:k;try{return srcName(r)}catch(x){return r}};
const sn=n=>n>0?'+'+n:'−'+(-n);
function eqResumo(e){const p=[];
 if(temDano(e))p.push(`Dano ${e.forca?'Força'+(e.dano?' + '+e.dano:''):e.dano} ${TPD[e.tipo||'l']}${e.hab?` · ataque com ${EQH[e.hab].replace(' (arremesso)','')}`:''}`);
 if(e.abs)p.push(`Absorção +${e.abs}${e.pen?` · −${e.pen} em Destreza${emUso(e)?'':' (guardado)'}`:''}`);
 if(e.qtd!=null)p.push(`Quantidade ${e.qtd}`);
 if(e.ef)p.push('Ao usar: '+Object.entries(e.ef).map(([k,n])=>`${k==='sangue'?'Sangue':'FV'} ${sn(n)}`).join(', '));
 if(e.rol)p.push(`Rolagem: ${refNome(e.rol.a)}${e.rol.h?' + '+refNome(e.rol.h):''}, dif. ${e.rol.dif}`);
 if(e.bon)p.push('Bônus: '+e.bon.map(b=>`${refNome(b.ref)} ${sn(b.n)}`).join(', ')+(emUso(e)?'':' (guardado)'));
 if(e.info)p.push(e.info);return p}
let EQMSG='',EQFID=null;
function equipHTML(ro,cria){const l=eqL(),gm=ro&&EQFID;
 const lin=e=>`<div class="eqr${emUso(e)?'':' off'}"><div class="eqn"><span><b>${esc(e.nome)}</b>${e.origem==='mestre'?' <span class="pill eqo">do mestre</span>':''}</span><small class="mut">${esc(EQC[e.cat])}${eqResumo(e).length?' · '+eqResumo(e).map(esc).join(' · '):''}</small>${e.nota?`<small class="mut">${esc(e.nota)}</small>`:''}</div>
<div class="eqb">${ro?'':`${cria?'':temDano(e)?`<button class="chip" data-eqatk="${esc(e.id)}">Atacar</button>`:''}${cria?'':e.qtd!=null?`<button class="chip" data-equsar="${esc(e.id)}" ${e.qtd<1?'disabled':''}>Usar</button>`:e.rol?`<button class="chip" data-eqrol="${esc(e.id)}">Rolar</button>`:''}${e.bon||e.abs?`<button class="chip" data-eqon="${esc(e.id)}" aria-pressed="${emUso(e)}">${emUso(e)?'Em uso':'Guardado'}</button>`:''}<button class="rb" data-eqedit="${esc(e.id)}" aria-label="Editar ${esc(e.nome)}" title="Editar">✎</button><button class="rb" data-eqdel="${esc(e.id)}" aria-label="Remover ${esc(e.nome)}" title="Remover">×</button>`}${gm?`<button class="rb" data-geqdel="${esc(e.id)}" data-fid="${esc(gm)}" aria-label="Remover ${esc(e.nome)}" title="Remover">×</button>`:''}</div></div>`;
 return `<div class="eqsec"><h3>Equipamentos</h3>${EQMSG&&!ro?`<p class="cerro" role="alert">${esc(EQMSG)}</p>`:''}
${ro||cria?'':`<div class="eqr"><div class="eqn"><b>Soco</b><small class="mut">Destreza + Briga · dano Força, contusão</small></div><div class="eqb"><button class="chip" data-eqatk="soco">Atacar</button></div></div><div class="eqr"><div class="eqn"><b>Mordida</b><small class="mut">Destreza + Briga, só depois de agarrar · dano Força + 1, agravado</small></div><div class="eqb"><button class="chip" data-eqatk="mordida">Atacar</button></div></div>`}
${l.map(lin).join('')||(ro?'<p class="mut">Nenhum equipamento.</p>':'<p class="mut">Nenhum equipamento ainda.</p>')}
${ro?'':`<div class="pm pmb"><button class="btn" data-eqcat="1">Adicionar do catálogo</button><button class="btn" data-eqnovo="1">Criar item</button></div>`}</div>`}
/* janelas: catálogo e item customizável (jogador ou mestre, com fid) */
function catHTML(fid){const g=Object.keys(EQC).filter(c=>c!=='outro');
 return g.map(c=>`<h4 class="bh">${EQC[c]}</h4>${CATEQ.filter(x=>x.cat===c).map(x=>`<div class="eqr"><div class="eqn"><b>${esc(x.nome)}</b><small class="mut">${eqResumo(x).map(esc).join(' · ')}</small>${x.nota?`<small class="mut">${esc(x.nota)}</small>`:''}</div><div class="eqb"><button class="chip" data-eqadd="${x.cod}"${fid?` data-fid="${esc(fid)}"`:''}>${fid?'Enviar':'Adicionar'}</button></div></div>`).join('')}`).join('')}
function abrirCatalogo(fid){abrirModal(fid?'Dar equipamento':'Catálogo de equipamentos',`${aviso()}<p class="mut">Armas e armaduras do sistema. ${fid?'O item chega na ficha marcado como "do mestre".':'Para algo diferente, use "Criar item".'}</p>${catHTML(fid)}<div class="nav" style="justify-content:flex-start"><button class="btn" data-eqnovo="1"${fid?` data-fid="${esc(fid)}"`:''}>Criar item</button><button class="btn" id="contax2">Fechar</button></div>`)}
const OPTREF=sel=>`<option value="">Escolha…</option><optgroup label="Atributos">${ATTRL.map(a=>`<option value="attr:${a[0]}"${sel==='attr:'+a[0]?' selected':''}>${a[1]}</option>`).join('')}</optgroup><optgroup label="Habilidades">${HABL.map(a=>`<option value="hab:${a[0]}"${sel==='hab:'+a[0]?' selected':''}>${a[1]}</option>`).join('')}</optgroup><optgroup label="Virtudes e outros">${VIR.map(v=>`<option value="vir:${v[0]}">${v[1]}</option>`).join('')}<option value="hum:x">Humanidade</option><option value="fdv:x">Força de Vontade</option></optgroup><optgroup label="Disciplinas (somam dados)">${['for','pot','rap'].map(d=>`<option value="disc:${d}">${DISC[d][0]}</option>`).join('')}</optgroup>`;
function abrirItem(fid,it){const nb=6;
 abrirModal(it?'Editar item':'Criar item',`${aviso()}<form id="f-equip" class="cform"${fid?` data-fid="${esc(fid)}"`:''}>
<label>Nome<input type="text" name="nome" maxlength="60" required placeholder="Ex.: Anel do Príncipe"></label>
<label>Tipo do item<select class="in" name="cat">${Object.entries(EQC).map(([k,t])=>`<option value="${k}"${k==='outro'?' selected':''}>${t}</option>`).join('')}</select></label>
<fieldset data-eqs="arma" hidden><legend>Dano</legend><label>Dano da arma (dados)<input type="number" name="dano" min="0" max="15" value="1"></label><label class="chk"><input type="checkbox" name="forca" checked> Soma Força no dano (armas brancas e de arremesso)</label><label>Tipo de dano<select class="in" name="tipo"><option value="c">Contusão</option><option value="l" selected>Letal</option><option value="a">Agravado</option></select></label><label>Ataque com<select class="in" name="hab">${Object.entries(EQH).map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}</select></label><label>Alcance, cadência, tiros (opcional)<input type="text" name="info" maxlength="80"></label></fieldset>
<fieldset data-eqs="def" hidden><legend>Absorção</legend><label>Soma na absorção<input type="number" name="abs" min="0" max="5" value="1"></label><label>Penalidade em Destreza<input type="number" name="pen" min="0" max="5" value="0"></label></fieldset>
<fieldset data-eqs="cons" hidden><legend>Consumível</legend><label>Quantidade<input type="number" name="qtd" min="1" max="99" value="1"></label><label>Ao usar: Sangue<input type="number" name="efs" min="-10" max="10" value="0"></label><label>Ao usar: Força de Vontade<input type="number" name="eff" min="-10" max="10" value="0"></label><label>Rolagem ao usar (opcional)<select class="in" name="ra"><option value="">Nenhuma</option>${OPTA('','src')}</select></label><label>Somar com<select class="in" name="rh">${OPTH('')}</select></label><label>Dificuldade<select class="in" name="rd">${[3,4,5,6,7,8,9,10].map(x=>`<option${x===6?' selected':''}>${x}</option>`).join('')}</select></label></fieldset>
<fieldset><legend>Bônus na ficha</legend><p class="mut" style="margin:0">Somam dados em toda rolagem que usar a característica, enquanto o item estiver em uso.</p>${Array.from({length:nb},(_,i)=>`<div class="eqbon"${i?' hidden':''} data-bi="${i}"><label>Onde vale<select class="in" name="br${i}">${OPTREF('')}</select></label><label>Quanto<input type="number" name="bn${i}" min="-5" max="5" value="1"></label></div>`).join('')}<button class="linkb" type="button" id="eqmaisb">+ Mais um bônus</button></fieldset>
<label>Descrição (opcional)<textarea name="nota" maxlength="300" rows="2"></textarea></label>
<div class="nav" style="justify-content:flex-start;margin-top:4px"><button class="btn pri">${it?'Salvar':fid?'Enviar ao jogador':'Adicionar à ficha'}</button><button class="btn" type="button" id="contax2">Cancelar</button></div></form>`);if(it)preencheItem(it);eqFormSec()}
function preencheItem(it){const f=document.getElementById('f-equip');if(!f)return;f.dataset.eid=it.id;f.dataset.cat=it.cat;const set=(k,v)=>{if(f[k]!=null&&v!=null)f[k].value=v};
 set('nome',it.nome);set('cat',it.cat);set('dano',it.dano);f.forca.checked=!!it.forca;set('tipo',it.tipo);set('hab',it.hab);set('info',it.info);set('abs',it.abs);set('pen',it.pen);set('qtd',it.qtd);
 if(it.ef){set('efs',it.ef.sangue||0);set('eff',it.ef.fdv||0)}if(it.rol){set('ra',it.rol.a);set('rh',it.rol.h||'');set('rd',it.rol.dif)}set('nota',it.nota);
 (it.bon||[]).forEach((b,i)=>{set('br'+i,b.ref);set('bn'+i,b.n);const r=f.querySelector(`.eqbon[data-bi="${i}"]`);if(r)r.hidden=false})}
function eqFormSec(){const f=document.getElementById('f-equip');if(!f)return;const c=f.cat.value;const vis={arma:c==='branca'||c==='fogo',def:c==='armadura',cons:c==='consumivel'};
 f.querySelectorAll('[data-eqs]').forEach(x=>x.hidden=!vis[x.dataset.eqs]);if(f.dataset.cat!==c){f.dataset.cat=c;if(c==='fogo'){f.forca.checked=false;f.hab.value='fog';f.dano.value=4}if(c==='branca'){f.forca.checked=true;f.hab.value='bra'}}}
function itemDoForm(f){const v=new FormData(f),c=String(v.get('cat')),I=k=>Math.trunc(+v.get(k)||0);const it={nome:String(v.get('nome')||'').trim().slice(0,60),cat:c};
 if(c==='branca'||c==='fogo'){it.dano=Math.max(0,Math.min(15,I('dano')));it.forca=!!v.get('forca');it.tipo=String(v.get('tipo'));it.hab=String(v.get('hab'));const inf=String(v.get('info')||'').trim();if(inf)it.info=inf.slice(0,80)}
 if(c==='armadura'){it.abs=Math.max(0,Math.min(5,I('abs')));it.pen=Math.max(0,Math.min(5,I('pen')))}
 if(c==='consumivel'){it.qtd=Math.max(1,Math.min(99,I('qtd')));const ef={};if(I('efs'))ef.sangue=Math.max(-10,Math.min(10,I('efs')));if(I('eff'))ef.fdv=Math.max(-10,Math.min(10,I('eff')));if(Object.keys(ef).length)it.ef=ef;if(v.get('ra'))it.rol={a:String(v.get('ra')),h:String(v.get('rh')||''),dif:I('rd')||6}}
 const b=[];for(let i=0;i<6;i++){const r=String(v.get('br'+i)||''),n=Math.max(-5,Math.min(5,I('bn'+i)));if(r&&n)b.push({ref:r,n})}if(b.length){it.bon=b;it.on=true}
 if(it.abs)it.on=true;const nt=String(v.get('nota')||'').trim();if(nt)it.nota=nt.slice(0,300);return it}
/* operações: no servidor quando a ficha está na conta; senão, só neste aparelho */
async function eqOp(acao,o,fid){EQMSG='';CT.erro='';const alvo=fid||S.cloudId;
 if(USER&&V11&&alvo){let r;try{r=await SB.rpc('equipamento',{p_ficha:alvo,p_acao:acao,p_item:o.item||null,p_id:o.id||null,p_qtd:o.qtd!=null?o.qtd:null,p_on:o.on!=null?o.on:null})}catch(e){r={error:{message:'Sem conexão. Nada foi alterado.'}}}
  if(!r.error){if(fid){GM.msg=acao==='add'?`${o.item.nome} enviado.`:'Equipamento removido.';GM.erro=0;return true}S.eq=limpaEq(r.data);db.list[S.id]=S;try{localStorage.setItem('jejum-fichas-v1',JSON.stringify(db))}catch(e){}return true}
  const m=r.error.code==='PGRST202'||/equipamento\(/.test(r.error.message||'')?'O servidor ainda não tem a atualização de equipamentos.':acao==='edit'&&/ação inválida/.test(r.error.message||'')?'Editar item depende de uma atualização do servidor que ainda não foi aplicada.':traduz(r.error.message);
  if(fid||r.error.code!=='PGRST202'||S.travada){if(fid){GM.erro=1;GM.msg=m}else EQMSG=m;return false}}
 if(fid)return false;
 const l=eqL().slice();
 if(acao==='add')l.push(Object.assign({},o.item,{id:'e'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),origem:'jogador'}));
 const i=l.findIndex(x=>x.id===o.id);
 if(acao==='edit'&&i>=0)l[i]=Object.assign({},o.item,{id:l[i].id},l[i].origem?{origem:l[i].origem}:{});
 if(acao==='del'&&i>=0)l.splice(i,1);if(acao==='qtd'&&i>=0)l[i]=Object.assign({},l[i],{qtd:o.qtd});if(acao==='on'&&i>=0)l[i]=Object.assign({},l[i],{on:o.on});
 S.eq=limpaEq(l);save();return true}
const reEq=()=>{if(GM)return atualizaMesa();render()};
async function eqAdd(it,fid){const ok=await eqOp('add',{item:it},fid);fecharModal();if(fid)return telaMesa();render();return ok}
function enviarItem(f){const it=itemDoForm(f);if(!it.nome){CT.erro='Dê um nome ao item.';return}const p=limpaEq([Object.assign({id:'x'},it)]);if(!p.length){CT.erro='Confira os campos do item.';return}const c=p[0];delete c.id;
 if(f.dataset.eid){const old=eqL().find(x=>x.id===f.dataset.eid);if(old&&old.on===false&&c.on)c.on=false;return eqOp('edit',{id:f.dataset.eid,item:c}).then(()=>{fecharModal();render()})}return eqAdd(c,f.dataset.fid||null)}
function addCat(cod,fid){const x=CATEQ.find(c=>c.cod===cod);if(!x)return;const it=JSON.parse(JSON.stringify(x));if(it.abs)it.on=true;return eqAdd(it,fid)}
async function eqUsar(id){const e=eqL().find(x=>x.id===id);if(!e||!(e.qtd>0))return;
 if(e.ef){const ok=await aplicarAjuste(Object.assign({},e.ef),('Usou '+e.nome).slice(0,120));if(!ok){EQMSG=CT.erro;return render()}}
 await eqOp('qtd',{id,qtd:e.qtd-1});
 if(e.rol)return rolarItem(e);render()}
function rolarItem(e){DS.mod=0;DS.fv=false;DS.pedido=null;DS.err='';DS.arma=null;DS.src=e.rol.a;DS.sec=e.rol.h||'';DS.dif=e.rol.dif;DS.spec=!!specOf();DS.item=e.nome;abreRolador()}
function abreRolador(){if(JG.tab==='ficha'&&document.getElementById('dmini')){diceUI();document.body.classList.add('rol-open');const r=document.getElementById('d-roll');if(r)r.focus({preventScroll:true});return}JG.tab='dados';JG.aj=ajTopic();render();window.scrollTo({top:0})}
function eqAtacar(id){const w=eqArma(id);if(!w)return;DS.mod=0;DS.fv=false;DS.pedido=null;DS.err='';DS.item=null;DS.src='attr:des';DS.sec='hab:'+(w.hab||'bra');DS.dif=6;DS.spec=!!specOf();DS.arma={id,nome:w.nome};abreRolador()}
/* dano: arma + Força (se somar) + sucessos além do 1º; dif. 6, 1 não cancela, sem falha crítica */
function danoBase(w,ext){const base=(w.dano||0)+(w.forca?srcVal('attr:for'):0);return {n:Math.min(30,base+ext),auto:w.forca?discVal('pot'):0}}
async function rolarDano(){const L=DS.last;if(!L||!L.arma||L.danoFeito||L.res!=='sucesso')return;const w=eqArma(L.arma.id);if(!w){DS.err='A arma não está mais na ficha.';return diceUI()}
 const ext=Math.max(0,L.net-1),{n,auto}=danoBase(w,ext);L.danoFeito=true;const t=w.tipo||'l';let rec=null,aviso='';
 if(USER&&V11&&S.cloudId&&L.aud&&L.id){let r;try{r=await SB.rpc('rolar_equip',{p_sessao:SID,p_ficha:S.cloudId,p_acao:'dano',p_item:L.arma.id,p_ataque:L.id})}catch(e){r={error:{message:'sem conexão'}}}
  if(!r.error&&r.data){const s=r.data;rec={dados:s.dados||[],extras:[],suc:s.acertos,uns:s.uns,net:s.sucessos,res:s.resultado,id:s.id,aud:true,n:s.parada,desc:s.descricao}}else aviso=traduz(r.error.message)}
 if(!rec){const r=rollPool(n,6,false);const net=r.suc+auto;rec={...r,net,res:net>0?'sucesso':'falha',aud:false,n,desc:`Dano: ${w.nome} (${TPD[t]})${ext?`, +${ext} do ataque`:''}${auto?`, Potência +${auto}`:''}`}}
 Object.assign(rec,{dif:6,spec:false,fv:false,aviso,t:new Date().toISOString(),f:S.id,dano:{t,fogo:w.cat==='fogo'}});
 DS.last=rec;HIST.push(rec);if(HIST.length>200)HIST.shift();sessionStorage.setItem('rolagens-hist',JSON.stringify(HIST));LOGJ.t=0;diceUI();if(rec.aud)carregarHist()}
function resTit(L){if(L.dano)return L.net>0?`${L.net} ${L.net>1?'níveis':'nível'} de dano ${TPD[L.dano.t]}`:'Sem dano';return L.res==='sucesso'?`${L.net} sucesso${L.net>1?'s':''}`:L.res==='falha crítica'?'Falha crítica':'Falha'}
function eqResExtra(L){if(!L)return '';
 if(L.dano)return alvoHTML(L)+`<p class="mut" style="font-size:13px;margin:6px 0 0">Dificuldade 6. No dano, o 1 não cancela sucesso e não há falha crítica.${L.dano.fogo&&L.dano.t==='l'?' Contra vampiro, tiro vira contusão, a não ser na cabeça.':''} ${podeAlvo(L)?'':' O alvo ainda rola a absorção.'}</p>`;
 if(!L.arma)return '';const w=eqArma(L.arma.id);
 if(L.res!=='sucesso')return `<p class="mut" style="font-size:13px;margin:6px 0 0">${esc(L.arma.nome)}: o ataque errou, sem dano.</p>`;
 if(L.danoFeito)return '';if(!w)return '';const ext=Math.max(0,L.net-1),{n,auto}=danoBase(w,ext);
 return `<div class="dsum eqd" style="margin-top:8px"><span>Acertou com <b>${esc(L.arma.nome)}</b>. Dano: ${w.forca?'Força + ':''}${w.dano||0}${ext?` + ${ext} ${ext>1?'sucessos extras':'sucesso extra'}`:''} = <b>${n}</b> ${n===1?'dado':'dados'}${auto?` e ${auto} ${auto>1?'sucessos':'sucesso'} de Potência`:''}, ${TPD[w.tipo||'l']}.</span><button class="btn pri" id="d-dano" style="margin-left:auto">Rolar dano</button></div>`}
/* absorção: armaduras marcadas somam dados */
const armL=()=>eqL().filter(e=>e.abs>0);
function armHTML(){const l=armL();return l.length?`<fieldset class="eqarm"><legend>Armaduras</legend>${l.map(e=>`<label class="chk"><input type="checkbox" name="arm" value="${esc(e.id)}"${emUso(e)?' checked':''}> Somar ${esc(e.nome)} (+${e.abs})</label>`).join('')}<small class="mut">Armadura não protege de fogo nem de sol.</small></fieldset>`:''}
const armSoma=f=>[...f.querySelectorAll('input[name=arm]:checked')].reduce((a,x)=>{const e=eqL().find(y=>y.id===x.value);return a+(e?e.abs:0)},0);
function textoEq(){const l=eqL();return l.length?['','EQUIPAMENTOS',...l.map(e=>`${e.nome}${eqResumo(e).length?' ('+eqResumo(e).join('; ')+')':''}`)]:[]}

/* ===== Ataque com alvo (golpes) ===== */
let ALV={camp:null,l:[]},GOLP=[],GOLT=0,NPCEST={};
async function carregaAlvos(){const c=S.campanhaId;if(!SB||!USER||!V11||!c)return;let r;try{r=await SB.rpc('alvos_campanha',{p_campanha:c})}catch(e){return}if(r.error||S.campanhaId!==c)return;ALV={camp:c,l:Array.isArray(r.data)?r.data:[]};diceUI()}
const podeAlvo=L=>!!(L&&L.dano&&L.aud&&L.id&&USER&&V11&&S.cloudId&&S.campanhaId&&S.travada);
function alvoHTML(L){if(!podeAlvo(L))return '';if(L.golpe)return `<p class="cok" style="margin:6px 0 0">Dano enviado para ${esc(L.golpe)}. O sistema aplica quando o alvo rolar a absorção.</p>`;if(L.net<1)return '';
 if(ALV.camp!==S.campanhaId){carregaAlvos();return '<p class="mut" style="font-size:13px">Carregando alvos…</p>'}const l=ALV.l.filter(x=>x.id!==S.cloudId);if(!l.length)return '';
 return `<div class="dsum eqd" style="margin-top:8px"><label style="flex:1 1 160px;display:grid;gap:2px;font-size:13px">Alvo<select class="in" id="d-alvo">${l.map(o=>`<option value="${o.tipo==='npc'?'n':'f'}:${esc(o.id)}">${esc(o.nome)}${o.tipo==='npc'?' (NPC)':''}</option>`).join('')}</select></label><button class="btn pri" id="d-golpe">Aplicar no alvo</button></div>`}
async function enviarGolpe(){const L=DS.last,s=document.getElementById('d-alvo');if(!podeAlvo(L)||!s)return;const[t,id]=s.value.split(':');const nm=s.options[s.selectedIndex].text;
 let r;try{r=await SB.rpc('golpear',{p_rolagem:L.id,p_alvo_ficha:t==='f'?id:null,p_alvo_npc:t==='n'?id:null})}catch(e){r={error:{message:'Sem conexão.'}}}
 if(r.error){DS.err=/golpear|PGRST202/.test(r.error.message+r.error.code)?'O servidor ainda não tem a atualização de ataque com alvo.':traduz(r.error.message);return diceUI()}L.golpe=nm;DS.err='';LOGJ.t=0;diceUI()}
async function carregarGolpes(){if(!SB||!USER||!V11){GOLP=[];return}const ids=Object.values(db.list).map(f=>f.cloudId).filter(Boolean);if(!ids.length){GOLP=[];return}GOLT=Date.now();
 let r;try{r=await SB.from('golpes').select('id,atacante,alvo_ficha,alvo_nome,dano,tipo,status,criado_em').in('alvo_ficha',ids).eq('status','aberto').order('criado_em')}catch(e){return}GOLP=r.error?[]:(r.data||[])}
function golpesJog(){const l=GOLP.filter(g=>g.alvo_ficha===S.cloudId&&g.status==='aberto');if(!l.length)return '';const ar=armL();
 return l.map(g=>`<div class="tip golp" role="alert"><b>${esc(g.atacante)} acertou você: ${g.dano} de dano ${TPD[g.tipo]}.</b> Role a absorção: ${g.tipo==='a'?'Fortitude':'Vigor + Fortitude'}${ar.length?' e as armaduras marcadas':''}. O sistema compara e marca na Vitalidade.${ar.map(e=>`<label class="chk"><input type="checkbox" data-golarm="${esc(g.id)}" value="${esc(e.id)}"${emUso(e)?' checked':''}> Somar ${esc(e.nome)} (+${e.abs})</label>`).join('')}<div class="pm pmb"><button class="btn pri" data-golabs="${esc(g.id)}">Rolar absorção</button></div></div>`).join('')}
async function absorverGolpe(id,b){const g=GOLP.find(x=>x.id===id);if(!g)return;b&&(b.disabled=true);const arms=[...document.querySelectorAll(`[data-golarm="${CSS.escape(id)}"]:checked`)].map(x=>x.value);
 let r;try{r=await SB.rpc('absorver_golpe',{p_golpe:id,p_armaduras:arms})}catch(e){r={error:{message:'Sem conexão. Nada foi alterado.'}}}
 if(r.error){EQMSG=traduz(r.error.message);await carregarGolpes();return render()}const d=r.data||{};GOLP=GOLP.filter(x=>x.id!==id);
 if(d.estado){S.estado=d.estado;EST();db.list[S.id]=S;try{localStorage.setItem('jejum-fichas-v1',JSON.stringify(db))}catch(e){}}
 DANO={n:d.dano,suc:d.absorvido||0,dd:(d.dados||[]).join(' '),antes:Math.max(0,(d.dano||0)-(d.absorvido||0)),dano:d.final||0,t:d.tipo,sobra:d.sobra||0,k:d.parada||0};render();mostraDano()}
/* mestre */
function golpesMesa(){const l=MESA.gol||[];if(!l.length)return '';
 return `<div class="golm"><b>Golpes esperando absorção</b>${l.map(g=>{const n=g.alvo_npc&&(MESA.npcA||[]).find(x=>x.id===g.alvo_npc);let pd=0;if(n&&n.tipo!=='simples')pd=comFicha(n.dados||{},()=>g.tipo==='a'?srcVal('disc:for'):srcVal('attr:vig')+srcVal('disc:for'));
  return `<div class="eqr"><div class="eqn"><span><b>${esc(g.atacante)} → ${esc(g.alvo_nome)}</b></span><small class="mut">${g.dano} de dano ${TPD[g.tipo]}${g.alvo_ficha?' · esperando o jogador rolar a absorção':''}</small></div><div class="eqb">${g.alvo_npc?`<label class="gpn" style="display:flex;gap:6px;align-items:center;font-size:13px">Absorção<input type="number" min="0" max="30" value="${pd}" data-ggp="${esc(g.id)}" style="width:64px"></label><label class="chk" style="font-size:13px"><input type="checkbox" data-ggv="${esc(g.id)}" checked> vampiro</label><button class="chip" data-ggabs="${esc(g.id)}">Rolar absorção</button>`:''}<button class="rb" data-ggx="${esc(g.id)}" aria-label="Cancelar golpe" title="Cancelar">×</button></div></div>`}).join('')}</div>`}
async function acaoGolpe(d){GM.msg='';GM.erro=0;let r;
 if(d.ggabs){const p=document.querySelector(`[data-ggp="${CSS.escape(d.ggabs)}"]`),v=document.querySelector(`[data-ggv="${CSS.escape(d.ggabs)}"]`);r=await SB.rpc('absorver_golpe',{p_golpe:d.ggabs,p_armaduras:[],p_parada:Math.max(0,Math.min(30,+(p&&p.value)||0)),p_vampiro:!!(v&&v.checked)});
  if(!r.error){const x=r.data||{};GM.msg=`${x.alvo_nome}: ${x.dano} de dano, absorveu ${x.absorvido}, sofreu ${x.final}${x.sobra?(x.tipo==='a'?' (Morte Final)':' (torpor)'):''}.`}}
 if(d.ggx)r=await SB.rpc('cancelar_golpe',{p_golpe:d.ggx});
 if(d.gnzera)r=await SB.rpc('zerar_dano_npc',{p_npc:d.gnzera});
 if(r&&r.error){GM.erro=1;GM.msg=traduz(r.error.message)}else if(d.ggx)GM.msg='Golpe cancelado.';else if(d.gnzera)GM.msg='Dano do NPC zerado.';telaMesa()}
function vitNpc(n){const e=NPCEST[n.id];if(!e)return '';const d=e.dano||{},t=Math.min(7,(+d.c||0)+(+d.l||0)+(+d.a||0));return `<p class="mut" style="margin:4px 0 0;font-size:14px"><b>Vitalidade:</b> ${t?VITN[t-1]+` (${+d.c||0} contusão, ${+d.l||0} letal, ${+d.a||0} agravado)`:'sem dano'}${e.torpor?' · torpor':''}${e.morte?' · Morte Final':''} ${t||e.torpor||e.morte?`<button class="linkb" data-gnzera="${esc(n.id)}">Zerar dano</button>`:''}</p>`}

Object.values(db.list).forEach(x=>{migraQ(x);if(!x.v2){if(x.step>=2)x.step++;x.v2=1}if(!x.v3){if(x.step>=2)x.step++;x.v3=1}});
S=db.list[db.cur]||blank();if(S.step>=STEPS.length)S.step=STEPS.length-1;if(remoto()&&sessionStorage.getItem('inicio')!=='ok'&&localStorage.getItem('semconta')!=='1'&&!sessionStorage.getItem('gm'))HOME={};save();render();iniciarConta();
}
