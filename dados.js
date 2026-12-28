// Tudo que é conteúdo mora aqui. Vídeos, séries e contagens: canal no YouTube, conferidos em 28/12/2026.
// Livros: página de livros do yagomartins.com, com os links de loja corrigidos.
export const lista = id => `https://www.youtube.com/playlist?list=${id}`;

// dúvida: [vídeo, título, duração], [série, quantos, lista], livro (posição em LIVROS)
export const PERGUNTAS = [
  { q: 'Reformado pode namorar carismática?', v: ['BSgjE8vYhiM', '24 min'], s: ['Dons espirituais', 9, 'PLRPNvughqc8TEs-RaJG_vSP0uT9fJJ_c2'], l: 'fogo' },
  { q: 'Dá para perder a salvação?', v: ['ZwvNROWFnWU', '32 min'], s: ['Calvinismo', 10, 'PLRPNvughqc8SngnKz3UGzrUnjo3NoBkrf'], l: 'salvacao' },
  { q: 'Preguiça é pecado?', v: ['hS3e9yyO1ew', '27 min'], s: ['Pecados aceitáveis', 11, 'PLRPNvughqc8SmGrH6OQxPT76Ss9y_cU-s'], l: 'aceitaveis' },
  { q: 'Por que Deus deixa sofrer?', v: ['GiUDMwBZO1Q', '53 min'], s: ['A história de Jó', 4, 'PLRPNvughqc8S5asbAKTlCz16C5jgBsSSm'], l: 'diabo' },
  { q: 'Crente pode tomar cerveja?', v: ['DJu02wG3SrU', '28 min'], s: ['Pecados inventados', 6, 'PLRPNvughqc8TFstO3m_uRzzpz_KPPRpav'], l: 'dedos' },
  { q: 'Crente se mete em política?', v: ['VqjDptR3T1E', '23 min'], s: ['Teologia política', 25, 'PLRPNvughqc8RNnvntGVABjAZzeOotZGJW'], l: 'idolatria' },
  { q: 'A Bíblia veio da Igreja Católica?', v: ['RXosDhvCX0w', '59 min'], s: ['Formação da Bíblia', 12, 'PLRPNvughqc8RMSvK-55793t7xTf2YjN23'], l: 'reformado' },
];

export const QUADROS = [
  { nome: 'PERGUNTE|AO PASTOR', dito: 'Você manda a dúvida, eu respondo.', ver: 'Ver os 219 vídeos', lista: 'PLRPNvughqc8RiYOvgtthDIqG_74kNNBOy', fundo: '#0A9A2A', letra: '#FFFFFF', botao: '#FFE600',
    v: [['rzcCfgcs4IE', 'Pode árvore de Natal na igreja?', '24:27'], ['SAr8-ZvKo7A', 'GTA VI é do diabo? Cristão pode jogar?', '30:01'], ['YU1Tvhxh6Sw', 'Existe alguma profissão que seja pecado?', '22:50']] },
  { nome: 'TEÓLOGOS|DO TWITTER', dito: 'Os maiores absurdos que andam falando por aí, sob uma ótica bíblica.', ver: 'Ver os 210 vídeos', lista: 'PLRPNvughqc8TgEk6Bl4qUVMZrNdKuPH5s', fundo: '#0A86D8', letra: '#FFE600', botao: '#FFE600',
    v: [['4D5wPTGQ5fI', 'Cruzeiro gospel? Crente pode fazer isso?', '43:48'], ['k6Shdon6Tn4', 'Precisamos de menos traduções nas músicas das igrejas', '36:02'], ['Z75QnW0BCwY', 'Batizar cachorro? Usar k-pop pra igreja?', '32:56']] },
  { nome: 'DE OLHO|NO TEXTO', dito: 'Pego um trecho difícil da Bíblia por vez e explico até clarear para você.', ver: 'Ver os 80 vídeos', lista: 'PLRPNvughqc8SElIzT9AnnbzqSyoP6cUrY', fundo: '#5E1E06', letra: '#F7A520', botao: '#F7A520',
    v: [['mc7G3KWqz0E', 'Ser tentado já é pecado?', '1:19:42'], ['pAwH_oMelMc', 'O que significa ser o templo do Espírito Santo?', '22:01'], ['u71JIZxDIog', 'O que significa “até o que não tem lhe será tirado”?', '15:37']] },
  { nome: 'MUNDO|CÓPIA', dito: 'Eu assisto, jogo e analiso a cultura pop com um olhar bíblico.', ver: 'Ver os 157 episódios', lista: 'PLRPNvughqc8QMOQrmpdZ8PemDcEt99N4p', fundo: '#3D3575', letra: '#D9D2FF', botao: '#D9D2FF',
    v: [['uyStR6wRShQ', 'A crítica de Duna ao cristianismo é (em parte) verdadeira', '16:01'], ['W5-5cF3cp2Q', 'Como Klaus quebrou uma corrente de ódio', '12:34'], ['RcVIDABaDxE', 'O que Vingadores Doomsday me fez pensar sobre Deus', '17:21']] },
  { nome: 'BAIXO|CLERO', dito: 'Meu podcast descontraído sobre teologia e vida de pastor.', ver: 'Ouvir os 59 episódios', lista: 'PLRPNvughqc8SdjEdBT40Ij_ZcosEF565H', fundo: '#0E4A55', letra: '#F1E2B6', botao: '#F1E2B6',
    v: [['Cqse8bs4E7I', 'Evangelho para mães cansadas', '1:03:53'], ['urawWeTxr8A', 'Cobrar pra pregar é certo?', '1:38:55'], ['eUxa2iyrapg', 'Como deixar de ser legalista?', '1:01:59']] },
  { nome: 'RESPONDENDO|HATERS', dito: 'Os ataques que recebo, lidos e respondidos por mim. Com carinho.', ver: 'Ver os 6 vídeos', lista: 'PLRPNvughqc8TNpav3ivNopxfssv0el0Zf', fundo: '#F6D400', letra: '#15110A', botao: '#15110A',
    v: [['EA_UGsRYRgk', 'Finalmente me xingaram por ser de direita!', '25:31'], ['r5k_na22Ra4', 'Você é esquerdista! Se perdeu nos argumentos!', '39:31'], ['-lM8N_zKoaI', 'Descobriram que eu falo em línguas escondido', '48:35']] },
];

const CAPAS = 'https://img1.wsimg.com/isteam/ip/bc41d8fd-dd40-4bdc-8375-019e4ed63e80/', amz = id => `https://www.amazon.com.br/dp/${id}`, ple = p => `https://www.plenitudedistribuidora.com.br/${p}`;
const L = (id, lombada, titulo, texto, capa, link, fundo, letra) => ({ id, lombada, titulo, texto, capa: `${CAPAS}${capa}/:/rs=w:560`, link, fundo, letra });
export const LIVROS = [
  L('lado', 'DO LADO ERRADO DA HISTÓRIA', 'Do lado errado da História', 'O que acontece quando um pregador atravessa o oceano para falar a quem já não espera ouvir.', 'Captura%20de%20tela_9-7-2025_11549_loja.editoraim.jpeg', 'https://www.amazon.com.br/s?k=do+lado+errado+da+historia+yago+martins', '#E3261E', '#FFF3E0'),
  L('salvacao', 'O CRISTÃO PODE PERDER A SALVAÇÃO', 'O cristão pode perder a salvação?', 'Dois livros, duas respostas: eu defendo a calvinista; Carlos Augusto Vailatti, a arminiana.', 'o%20cristao%20pode%20perder%20a%20salvacao.jpg', 'https://amzn.to/3Gr1C4g', '#0F7478', '#FFFFFF'),
  L('arruinados', 'ARRUINADOS PELO AMOR DE DEUS', 'Arruinados pelo amor de Deus', 'Fui ao Louvre, vi uma escultura quebrada e lembrei de Jonas e Naum.', 'arruinados.jpg', 'https://www.amazon.com.br/s?k=arruinados+pelo+amor+de+deus+yago+martins', '#E88A1A', '#2A0D05'),
  L('mulheres', 'IGREJAS QUE CALAM MULHERES', 'Igrejas que calam mulheres', 'Como leituras distorcidas da Bíblia viram opressão, e o que o texto diz de fato.', '61Y7XUUwSWL._SL1500_.jpg', amz('655988306X'), '#0B0B0B', '#F4405A'),
  L('vergonha', 'CRISTÃOS SEM VERGONHA', 'Cristãos sem vergonha', 'Respondi às perguntas mais difíceis sobre sexo, namoro e casamento. Sem enrolar.', '71KyBMhCHQL._SL1500_.jpg', amz('B0CZLYN3ZH'), '#56218F', '#F7B23B'),
  L('diabo', 'ESSE DEUS É MEU DIABO', 'Esse Deus é meu diabo', 'Explico os dez primeiros capítulos de Jó e trago a conversa para hoje.', 'Esse-Deus-e-meu-diabo_SO-A-CAPA.jpg', 'https://godbooks.com.br/product/esse-deus-e-meu-diabo-reflexoes-e-aplicacoes-praticas-da-mensagem-de-jo-1-10/', '#17565C', '#F2DFA8'),
  L('idolatria', 'IDOLATRIA POLÍTICA', 'Idolatria política', 'A história dos movimentos que prometeram salvação pela política.', '51wLAfK0u-L.jpg', ple('idolatria-politica-yago-martins-95169'), '#9A9284', '#1A1512'),
  L('sacerdote', 'NOSSO NOVO GRANDE SUMO SACERDOTE', 'Nosso novo grande sumo sacerdote', 'Meu segundo volume sobre Hebreus: a superioridade do sacerdócio de Cristo.', '81%2B7cEuYLHL._SL1500_.jpg', ple('nosso-novo-grande-sumo-sacerdote-yago-martins-95173'), '#A23333', '#F6EBC8'),
  L('coaching', 'VOCÊ É O PONTO FRACO DE DEUS', 'Você é o ponto fraco de Deus', 'E outras mentiras da teologia do coaching. Escrevi com Pedro Pamplona e Guilherme Nunes.', '71xWgqp9QzL._SL1500_.jpg', amz('6559882381'), '#101C1F', '#F6E04A'),
  L('fogo', 'FOGO NO PARQUINHO', 'Fogo no parquinho', 'Namoro à luz da Bíblia, sem rodeio.', '81kkeQ48ZUL._SL1500_.jpg', amz('6559881601'), '#98201C', '#FFB23E'),
  L('principio', 'O QUE CHAMAMOS DE PRINCÍPIO', 'O que chamamos de princípio é quase sempre o fim', 'Palestras que dei sobre religião e política, de 2017 a 2022.', 'o%20que%20chamamos%20de%20principio.jpg', ple('o-que-chamamos-de-principio-e-quase-sempre-o-fim-yago-martins-95176'), '#3B3527', '#EDE3CC'),
  L('fracassados', 'MINISTÉRIOS FRACASSADOS', 'Cristo habita em ministérios fracassados', 'A presença divina em obras desprezadas pelos homens.', 'CRISTO%20HABITA-2c869b2.jpg', amz('6587263100'), '#1E8F66', '#E6FBF2'),
  L('superioridade', 'A SUPERIORIDADE DE CRISTO', 'A superioridade de Cristo', 'Meus sermões em Hebreus, para quem está preso em coisas menores.', 'A%20superioridade%20de%20Cristo.jpg', ple('a-superioridade-de-cristo-yago-martins-95164'), '#D98B26', '#3B1206'),
  L('bolsonarismo', 'A RELIGIÃO DO BOLSONARISMO', 'A religião do bolsonarismo', 'Meu ensaio teológico sobre o apoio incondicional a uma figura política.', 'a%20religiao%20do%20bolsonarismo.jpg', amz('B094RD5611'), '#A31E1A', '#FFE9D6'),
  L('alvorecer', 'NO ALVORECER DOS DEUSES', 'No alvorecer dos deuses', 'As idolatrias mais fundas do coração, em linguagem simples.', '91u6X-9M3vL._SL1500_.jpg', amz('6556890456'), '#4A4A4A', '#E4F02B'),
  L('pandemia', 'SERMÕES DA PANDEMIA', 'Sermões da pandemia', 'O que preguei para a minha igreja em dias de caos.', 'serm%C3%B5es-725f121.jpg', ple('sermoes-da-pandemia-yago-martins-95179'), '#24244D', '#D5D7F2'),
  L('aceitaveis', 'PECADOS ACEITÁVEIS', 'Pecados aceitáveis', 'As faltas que a igreja parou de estranhar, a começar pela preguiça.', 'pecados%20aceitaveis-3611814.jpg', ple('pecados-aceitaveis-yago-martins-95433'), '#F7F5F0', '#111111'),
  L('maricas', 'OS SERMÕES DOS MARICAS', 'Os sermões dos maricas', 'A pregação da verdade para homens de mentira.', 'serm%C3%B5es%20dos%20maricas.jpg', amz('8593125123'), '#4A3436', '#F3ECE6'),
  L('mafia', 'A MÁFIA DOS MENDIGOS', 'A máfia dos mendigos', 'Como a caridade aumenta a miséria.', 'a%20mafia%20dos%20mendigos.jpg', amz('8501116904'), '#B59768', '#1D160C'),
  L('reformado', 'O CRISTÃO REFORMADO', 'O cristão reformado', 'Os cinco solas e os cinco pontos do calvinismo, direto da Bíblia.', 'O%20cristao%20reformado.jpg', ple('o-cristao-reformado-yago-martins-95174'), '#7E1F2B', '#F5E6DC'),
  L('discipulos', 'FAÇA DISCÍPULOS OU MORRA TENTANDO', 'Faça discípulos ou morra tentando', 'Discipulado não é curso nem apostila: é a vida cristã inteira.', 'Fa%C3%A7a%20disc%C3%ADpulos%20ou%20morra%20tentando.jpg', amz('B06XS3PDN7'), '#1B6FAE', '#FFFFFF'),
  L('dedos', 'DOIS DEDOS DE TEOLOGIA', 'Dois Dedos de Teologia', 'Os 15 melhores vídeos do canal, em livro.', 'dois%20dedos%20de%20teologia.jpg', 'https://yagomartins.com/livros', '#E9B23A', '#7A1C16'),
  L('chamado', 'UM CHAMADO MISSIONÁRIO', 'Você não precisa de um chamado missionário', 'Para quem vive esperando um sinal antes de evangelizar.', 'Voc%C3%AA%20n%C3%A3o%20precisa%20de%20um%20chamado%20mission%C3%A1rio.jpg', amz('B01M267KDD'), '#E4E2DD', '#C6561C'),
];
