import React, { useState, useEffect } from 'react';
import { Leaf, Trophy, XCircle, RotateCcw } from 'lucide-react';

const questions = [{"question":"Por que cultivamos plantas segundo o material?","options":["Para produção de alimentos, fibras, combustíveis e uso medicinal.","Apenas para ornamentação.","Apenas para restauração florestal.","Exclusivamente para estudos científicos."],"correct":0},{"question":"O que é produção primária?","options":["Quantidade total de biomassa orgânica produzida.","Apenas frutos da planta.","Biomassa só de raízes.","Parte usada economicamente."],"correct":0},{"question":"A produção econômica vegetal está relacionada:","options":["Ao interesse econômico do órgão colhido.","À biomassa total.","À água disponível.","À temperatura."],"correct":0},{"question":"O rendimento econômico é baseado em:","options":["Diferenciação de tecidos.","Crescimento das raízes.","Lignificação total.","Área foliar."],"correct":0},{"question":"O que são assimilados?","options":["Produtos da fotossíntese distribuídos.","Íons absorvidos.","Resíduos metabólicos.","Água armazenada."],"correct":0},{"question":"A interação genótipo x ambiente envolve:","options":["Luz, água e temperatura.","Somente genética.","Somente água.","Somente clima."],"correct":0},{"question":"Plantas podem:","options":["Produzir compostos orgânicos a partir de CO₂.","Produzir energia sem metabolismo.","Mover-se ativamente.","Viver sem luz."],"correct":0},{"question":"Por que são produtores primários?","options":["Convertem luz em energia química.","Não têm competição.","Vivem no solo.","Têm muita água."],"correct":0},{"question":"Plantas são sésseis porque:","options":["Compensam com crescimento direcionado.","Não respiram.","Não respondem estímulos.","Precisam mover raízes."],"correct":0},{"question":"Plantas terrestres são reforçadas porque:","options":["Precisam sustentar crescimento contra a gravidade.","Produzem lipídios.","Não perdem água.","Crescem horizontalmente."],"correct":0},{"question":"Plantas perderem água levou a:","options":["Mecanismos contra dessecação.","Fechamento permanente de estômatos.","Fins reprodutivos.","Desenvolvimento de locomoção."],"correct":0},{"question":"Alternância de gerações envolve:","options":["Esporófito e gametófito.","Crescimento e senescência.","Raiz e caule.","Flor e fruto."],"correct":0},{"question":"Espécies monoicas:","options":["Possuem flores masculinas e femininas no mesmo indivíduo.","Têm indivíduos separados.","Só flores masculinas.","Só femininas."],"correct":0},{"question":"Espécies dioicas:","options":["Têm indivíduos separados com sexos distintos.","Têm flores perfeitas.","Não produzem flores.","São estéreis."],"correct":0},{"question":"Dupla fecundação ocorre em:","options":["Angiospermas.","Gimnospermas.","Briófitas.","Pteridófitas."],"correct":0},{"question":"Dupla fecundação forma:","options":["Zigoto 2n e endosperma 3n.","Dois zigotos.","Endosperma 2n.","Gametófito 3n."],"correct":0},{"question":"A célula é:","options":["Unidade organizacional fundamental.","Estrutura vazia.","Apenas parede.","Vacúolo expandido."],"correct":0},{"question":"A parede celular é composta por:","options":["Celulose, hemicelulose e pectinas.","Quitina.","Proteínas densas.","Lipídios."],"correct":0},{"question":"A parede primária é:","options":["Delgada e presente em células jovens.","Espessa.","Lignificada.","Impermeável."],"correct":0},{"question":"A parede secundária:","options":["Forma-se após crescimento.","Está só em folhas.","É primária.","É elástica."],"correct":0},{"question":"Plasmodesmos são:","options":["Canais que conectam células.","Espaços de ar.","Vasos condutores.","Canais de lignina."],"correct":0},{"question":"Simplasto é:","options":["Citoplasmas conectados.","Paredes celulares.","Xilema.","Floema."],"correct":0},{"question":"Apoplasto é:","options":["Paredes e espaços intercelulares.","Citoplasma.","Núcleo.","Tonoplasto."],"correct":0},{"question":"Cloroplastos fazem:","options":["Fotossíntese.","Respiração.","Armazenamento de gordura.","Movimento célular."],"correct":0},{"question":"Vacúolos:","options":["Armazenam e mantêm turgor.","Fazem fotossíntese.","Criam lignina.","Produzem glicose."],"correct":0},{"question":"A membrana plasmática:","options":["É barreira seletiva.","É parede.","É vacúolo.","É apoplasto."],"correct":0},{"question":"Fotossíntese transforma:","options":["Luz em energia química.","Calor em luz.","Proteína em açúcar.","Água em lipídios."],"correct":0},{"question":"Germinação envolve:","options":["Reativação metabólica.","Lignificação total.","Fotossíntese intensa.","Perda de água."],"correct":0},{"question":"Senescência é:","options":["Fase final do ciclo.","Germinação.","Crescimento máximo.","Fase meristemática."],"correct":0},{"question":"Desenvolvimento vegetal é regulado por:","options":["Fatores genéticos, ambientais e hormonais.","Só hormônios.","Só luz.","Só nutrientes."],"correct":0},{"question":"Plantas se diferenciam de animais por:","options":["Alternância de gerações.","Locomoção.","Digestão.","Tecido muscular."],"correct":0},{"question":"Endosperma serve para:","options":["Nutrir o embrião.","Fixar a planta.","Criar pigmentos.","Armazenar CO₂."],"correct":0},{"question":"Fotossíntese ocorre principalmente em:","options":["Folhas.","Raiz.","Caule.","Semente."],"correct":0},{"question":"Reservas da planta-mãe servem para:","options":["Sustentar o embrião.","Produzir flores.","Ampliar raiz.","Criar lignina."],"correct":0},{"question":"Parede secundária contém:","options":["Lignina.","Clorofila.","Quitina.","RNA."],"correct":0},{"question":"Células vegetais têm:","options":["Parede, cloroplastos e vacúolos.","Flagelos.","Quitina.","Lisossomos principais."],"correct":0},{"question":"Parede celular confere:","options":["Sustentação e proteção.","Movimento.","Respiração.","Digestão."],"correct":0},{"question":"Hemicelulose é:","options":["Polissacarídeo da parede.","Lipídio.","Proteína.","Hormônio."],"correct":0},{"question":"Pectina:","options":["Forma géis.","Forma lignina.","É pigmento.","É lipídio."],"correct":0},{"question":"O núcleo contém:","options":["Nucleoplasma.","Clorofila.","Lignina.","Quitina."],"correct":0},{"question":"Citoplasma contém:","options":["Organelas.","Só água.","Só lipídios.","Só parede."],"correct":0},{"question":"Tonoplasto é:","options":["Membrana do vacúolo.","Parede secundária.","Cloroplasto.","Xilema."],"correct":0},{"question":"Plasmodesmos permitem:","options":["Movimento entre células.","Entrada de ar.","Depósito de amido.","Transporte pelo xilema."],"correct":0},{"question":"Plantas perdem água por:","options":["Transpiração.","Evaporação do solo.","Condensação.","Filtração."],"correct":0},{"question":"Sementes secas são:","options":["Metabolicamente inativas.","Hiperativas.","Fotossintéticas.","Tóxicas."],"correct":0},{"question":"Desenvolvimento resulta de:","options":["Genética, ambiente e hormônios.","Só genética.","Só clima.","Só água."],"correct":0},{"question":"Fotossíntese faz plantas serem:","options":["Autótrofas.","Heterótrofas.","Parasitárias.","Saprotróficas."],"correct":0},{"question":"Crescimento ocorre:","options":["Durante todo ciclo.","Só germinação.","Só florescimento.","Só raiz."],"correct":0},{"question":"Senescência envolve:","options":["Degradação e redução metabólica.","Aumento da fotossíntese.","Crescimento rápido.","Ativação meristemática."],"correct":0},{"question":"Qual é o principal motivo de a transpiração permitir o transporte de água até as folhas?","options":["Cria uma tensão que puxa a água pelo xilema.","Aumenta a pressão positiva da raiz.","Produz energia para as H⁺-ATPases.","Diminui a espessura das paredes celulares."],"correct":0},{"question":"As estrias de Caspary são importantes porque:","options":["Impedem o fluxo apoplástico forçando a água a passar por membranas.","Ampliam o fluxo de água para o floema.","Reduzem o potencial osmótico.","Permitem difusão simples de íons."],"correct":0},{"question":"Qual característica impede íons de atravessarem a bicamada lipídica?","options":["São carregados e hidratados.","São hidrofóbicos.","Reagem com lipídios.","Têm densidade baixa."],"correct":0},{"question":"Qual é a função das proteínas transportadoras?","options":["Facilitam o transporte seletivo.","Armazenam ATP.","Reforçam a parede.","Aumentam rigidez celular."],"correct":0},{"question":"Canais iônicos apresentam transporte:","options":["Passivo e muito rápido.","Ativo e lento.","Dependente de ATP.","Exclusivo de orgânicos."],"correct":0},{"question":"A velocidade dos canais ocorre porque:","options":["Não sofrem grandes mudanças conformacionais.","Quebram ATP.","São lignificados.","Aumentam pressão interna."],"correct":0},{"question":"Quando a concentração externa é baixa, a entrada ocorre devido:","options":["Ao potencial elétrico da membrana.","À expansão da parede.","Ao calor.","À pressão atmosférica."],"correct":0},{"question":"Carreadores funcionam porque:","options":["Mudam conformação ao ligar um soluto.","Criam tubos contínuos.","Despolarizam membranas.","Fornecem energia mecânica."],"correct":0},{"question":"O transporte ativo ocorre quando:","options":["O soluto move-se contra gradiente.","A pressão externa é zero.","A membrana rompe.","O soluto é apolar."],"correct":0},{"question":"Bombas iônicas diferem porque:","options":["Usam ATP.","São mais rápidas.","Transportam gases.","Criam plasmodesmos."],"correct":0},{"question":"As H⁺-ATPases do tipo P:","options":["Acidificam o apoplasto.","Produzem hormônios.","Aumentam lignina.","Criam plasmodesmos."],"correct":0},{"question":"A acidificação da rizosfera contribui para:","options":["Aumentar disponibilidade de nutrientes.","Reduzir absorção.","Estagnar íons.","Bloquear cálcio."],"correct":0},{"question":"O gradiente eletroquímico é:","options":["Soma dos gradientes elétrico e químico.","Somente elétrico.","Somente osmótico.","Somente térmico."],"correct":0},{"question":"Aquaporinas transportam:","options":["Água e pequenas moléculas.","Proteínas.","Íons bivalentes.","Lipídios."],"correct":0},{"question":"Transporte via aquaporinas é:","options":["Passivo.","Ativo.","Bloqueado sempre.","Exclusivo do floema."],"correct":0},{"question":"Difusão simples ocorre quando:","options":["Segue espontaneamente gradiente.","Usa ATP.","Membrana espessa.","Alta pressão."],"correct":0},{"question":"Difusão facilitada ocorre quando:","options":["Carreador liga soluto.","Membrana não seletiva.","Concentração interna maior.","Perda de turgor."],"correct":0},{"question":"Canais transportam rápido porque:","options":["Taxas próximas de 10⁸ íons/s.","Usam muito ATP.","Possuem lignina.","Movem proteínas."],"correct":0},{"question":"Carreadores são lentos porque:","options":["Precisam mudar conformação.","Não ligam soluto.","Transportam por difusão simples.","Reduzem osmolaridade."],"correct":0},{"question":"Bombas iônicas são essenciais porque:","options":["Criam gradientes para transporte secundário.","Produzem água.","Desativam canais.","Criam lignina."],"correct":0},{"question":"Transporte secundário depende:","options":["De gradientes criados por bombas.","De calor.","De CO₂.","De lignina."],"correct":0},{"question":"Simporte ocorre quando:","options":["Dois solutos vão na mesma direção.","Ambos opostos.","Sem proteína.","Com energia de glicose."],"correct":0},{"question":"Antiporte ocorre quando:","options":["Dois solutos em sentidos opostos.","Ambos juntos.","Transportam água.","Produzem ATP."],"correct":0},{"question":"Membranas são seletivas porque:","options":["Têm proteínas específicas.","São lignificadas.","Têm clorofila.","Movem-se."],"correct":0},{"question":"Potencial químico:","options":["Energia livre que move moléculas.","Mede densidade.","Depende só de temperatura.","É igual ao pH."],"correct":0},{"question":"Difusão cessa quando:","options":["Potenciais entram em equilíbrio.","Concentração externa zera.","pH muda.","Pressão muda."],"correct":0},{"question":"Transportadores são necessários porque:","options":["Solutos variam em tamanho e carga.","Parede controla tudo.","Tudo difunde.","Citoplasma é sólido."],"correct":0},{"question":"Fluxo pelo canal depende:","options":["Gradiente eletroquímico.","Sacarose.","Lignina.","Espessura celular."],"correct":0},{"question":"Canal aberto permite:","options":["Fluxo rápido e sem energia.","Ativo.","Proteínas.","Hormônios grandes."],"correct":0},{"question":"Membrana apolar dificulta transporte de:","options":["Íons e polares grandes.","Gases.","Água.","Hidrofóbicos."],"correct":0},{"question":"Seletividade permite:","options":["Controle preciso.","Entrada irrestrita.","Citoplasma sólido.","Tonoplasto rígido."],"correct":0},{"question":"Força motriz passiva é:","options":["Gradiente de concentração.","ATP.","Calor.","Expansão."],"correct":0},{"question":"Ativo é irreversível porque:","options":["Requer energia.","Nunca sai.","Usa parede.","É térmico."],"correct":0},{"question":"Transportadores vacuolares regulam:","options":["Íons no tonoplasto.","CO₂.","Alongamento.","Floema."],"correct":0},{"question":"Potencial osmótico reduz quando:","options":["Solutos aumentam.","Planta perde turgor.","Concentração zera.","Temperatura cai."],"correct":0},{"question":"Transporte secundário depende:","options":["Gradientes protonativos.","Glicose.","Enxofre.","Gás."],"correct":0},{"question":"K⁺ é favorecido porque:","options":["Interior é negativo.","Tem sacarose.","Parede empurra.","Vácuo gera energia."],"correct":0},{"question":"Carreadores são seletivos porque:","options":["Possuem sítios específicos.","Temperatura.","Morte celular.","ATP direto."],"correct":0},{"question":"Bombas são lentas porque:","options":["Mudanças conformacionais.","Passivas.","Altas temperaturas.","Transportam água."],"correct":0},{"question":"Transporte depende também:","options":["Diâmetro molecular.","Estômatos.","Fotossíntese.","O₂."],"correct":0},{"question":"Antiporte é:","options":["Troca oposta.","Sem membrana.","Ruptura.","Corante."],"correct":0},{"question":"Simporte usa:","options":["Prótons exportados.","Água.","Íon saindo.","Soluto sozinho."],"correct":0},{"question":"Energia do H⁺ permite:","options":["Importar nutrientes.","Criar calor.","Transportar CO₂.","Baixar pH."],"correct":0},{"question":"Canal fechado:","options":["Bloqueia poro.","Oxida soluto.","Reduz ATP.","Aumenta pH."],"correct":0},{"question":"Turgor regula-se por:","options":["Entrada/saída de íons e água.","Estômato.","CO₂.","Plasma."],"correct":0},{"question":"Tonoplasto controla:","options":["Nutrientes no vacúolo.","Respiração.","Gases.","Salinidade."],"correct":0},{"question":"Polares grandes dependem de:","options":["Carreadores.","Difusão.","Parede.","Enzimas."],"correct":0},{"question":"Transporte no plasmalema depende:","options":["Proteínas específicas.","Vácuo.","Lignina.","Clorofila."],"correct":0},{"question":"Transporte direcional exige:","options":["Gradientes.","Parede.","Oxigênio.","Lignina."],"correct":0},{"question":"Seletividade garante:","options":["Controle de nutrientes.","Entrada total.","Exclusão orgânica.","Eliminar potencial."],"correct":0},{"question":"Qual propriedade da água é responsável por sua forte interação entre moléculas?","options":["Pontes de hidrogênio","Ligações iônicas","Ligações metálicas","Ligações peptídicas"],"correct":0},{"question":"A água possui ponto de ebulição elevado devido:","options":["À grande quantidade de pontes de hidrogênio","À ausência de cargas elétricas","À baixa polaridade","À pressão osmótica"],"correct":0},{"question":"A polaridade da água permite que ela seja:","options":["Um excelente solvente universal","Uma molécula apolar","Incapaz de dissolver íons","Hidrofóbica"],"correct":0},{"question":"O que caracteriza a coesão da água?","options":["Atração entre moléculas de água","Atração entre água e solutos","Atração entre água e lipídios","Repulsão entre moléculas"],"correct":0},{"question":"A adesão corresponde à:","options":["Atração da água por superfícies sólidas","Atração entre gases","Movimento iônico","Perda de calor"],"correct":0},{"question":"A capilaridade ocorre devido à interação entre:","options":["Coesão, adesão e tensão superficial","Fotossíntese","Respiração","Fluxo no floema"],"correct":0},{"question":"A força que puxa a água no xilema é chamada:","options":["Tensão hídrica","Pressão positiva","Osmorregulação","Pressão osmótica"],"correct":0},{"question":"O rompimento da coluna de água no xilema é chamado:","options":["Cavitação","Oxidação","Ionização","Dissociação"],"correct":0},{"question":"O movimento da água no xilema é do tipo:","options":["Fluxo em massa","Difusão","Transporte ativo","Endocitose"],"correct":0},{"question":"A difusão corresponde ao movimento:","options":["De maior para menor concentração","Contra gradiente","Sem moléculas","Com gasto de ATP"],"correct":0},{"question":"A osmose ocorre quando a água:","options":["Move-se através de membrana semipermeável","Move-se no floema","É bombeada","Evapora"],"correct":0},{"question":"As aquaporinas são proteínas que:","options":["Facilitam o fluxo de água","Transportam metais","Produzem ATP","Bloqueiam gases"],"correct":0},{"question":"O potencial hídrico representa:","options":["Energia livre da água","Volume total","Pressão atmosférica","Temperatura interna"],"correct":0},{"question":"A água move-se no sentido:","options":["Do maior para o menor potencial hídrico","Do menor para o maior","Pelo floema","Contra gradiente"],"correct":0},{"question":"O potencial osmótico torna-se mais negativo quando:","options":["Há mais solutos","Há menos solutos","A temperatura aumenta","A luz diminui"],"correct":0},{"question":"O potencial de pressão é positivo em células:","options":["Túrgidas","Plasmolisadas","Mortas","Sem parede"],"correct":0},{"question":"O potencial mátrico está associado:","options":["À adesão da água ao solo","À nutrição","À luz","Ao pH"],"correct":0},{"question":"O potencial gravitacional é importante em:","options":["Árvores altas","Folhas pequenas","Sementes","Raízes finas"],"correct":0},{"question":"A água no solo classifica-se em:","options":["Higroscópica, capilar e gravitacional","Ácida e básica","Quente e fria","Pura e impura"],"correct":0},{"question":"A água higroscópica é:","options":["Firmemente aderida ao solo","Disponível diretamente","Livre","Gasosa"],"correct":0},{"question":"A água capilar encontra-se:","options":["Em microporos","Em macroporos","No ar","No floema"],"correct":0},{"question":"A água gravitacional:","options":["Drena facilmente","Fica retida","Está sempre disponível","Evapora rápido"],"correct":0},{"question":"A absorção ocorre principalmente:","options":["Na zona subapical da raiz","Na folha","No caule","No estômato"],"correct":0},{"question":"Pelos absorventes servem para:","options":["Aumentar a superfície de contato","Produzir seiva","Criar lignina","Reduzir luz"],"correct":0},{"question":"A rota apoplástica envolve movimento:","options":["Pelas paredes e espaços","Pelo citoplasma","Pelo vacúolo","Pelo núcleo"],"correct":0},{"question":"A rota simplástica ocorre:","options":["Pelo citoplasma conectado","Pelo espaço intercelular","Pela cutícula","Pelo floema"],"correct":0},{"question":"A rota transmembrana envolve:","options":["Múltiplas travessias de membranas","Apenas parede","Apenas cutina","Apenas vacúolo"],"correct":0},{"question":"A endoderme contém:","options":["Estrias de Caspary","Traqueídes","Estômatos","Cloroplastos"],"correct":0},{"question":"As estrias de Caspary:","options":["Bloqueiam fluxo apoplástico","Aumentam transpiração","Produzem hormônios","Dissolvem lignina"],"correct":0},{"question":"No estelo, a água:","options":["Move-se pelo apoplasto até o xilema","Move-se por ATP","Fica na endoderme","Sai pelo floema"],"correct":0},{"question":"A pressão negativa no xilema é gerada por:","options":["Transpiração","Respiração","Fotossíntese","Gravidade"],"correct":0},{"question":"O xilema é composto por:","options":["Traqueídes e vasos","Floema","Parênquima","Colênquima"],"correct":0},{"question":"Elementos de vaso possuem:","options":["Placas perfuradas","Núcleo","Clorofila","Cutícula"],"correct":0},{"question":"Traqueídes são:","options":["Mais estreitas e sem placas","Mais largas","Sem lignina","Com clorofila"],"correct":0},{"question":"Cavitação causa:","options":["Bolhas de ar","Mais fluxo","Mais turgor","Abertura estomática"],"correct":0},{"question":"Evitar cavitação depende de:","options":["Coesão da água","Salinidade","Luz","pH"],"correct":0},{"question":"Tensão superficial é:","options":["Energia para expandir superfície","Evaporação","Transpiração","Fotólise"],"correct":0},{"question":"A água no xilema move-se por:","options":["Gradientes de potencial hídrico","ATP","Oxidação","Respiração"],"correct":0},{"question":"Pressão de turgor é importante para:","options":["Crescimento celular","Evaporação","Flor","Raiz"],"correct":0},{"question":"A perda de turgor causa:","options":["Fechamento estomático","Abertura estomática","Mais fotossíntese","Expansão"],"correct":0},{"question":"Tecidos com mais água têm:","options":["Alta atividade metabólica","Baixa energia","Menos vacúolos","Menos organelas"],"correct":0},{"question":"Sementes secas têm:","options":["Metabolismo inativo","Alta fotossíntese","Água livre","Alta pressão"],"correct":0},{"question":"Evaporação foliar ajuda a:","options":["Resfriar a planta","Produzir açúcar","Fechar xilema","Aumentar lignina"],"correct":0},{"question":"Em dias quentes a planta pode trocar:","options":["Toda água da folha em 1h","Nenhuma água","5% da água","Só vapor externo"],"correct":0},{"question":"Plantas xerófitas têm:","options":["Menor transpiração","Mais perda de água","Sem cutícula","Sem raiz"],"correct":0},{"question":"Absorção depende de:","options":["Gradiente de potencial hídrico","Luz","Sal","Gás"],"correct":0},{"question":"Resistência ao fluxo é maior:","options":["Na endoderme","No floema","No ar","Na cutícula"],"correct":0},{"question":"Movimento radial na raiz ocorre por:","options":["Rotas apoplástica, simplástica e transmembrana","Floema","Cutícula","Casca"],"correct":0},{"question":"Movimento entre células segue:","options":["Diferenças de potencial hídrico","Potencial elétrico","Temperatura","Amido"],"correct":0},{"question":"A teoria da coesão-tensão explica:","options":["Transporte da água","Fotossíntese","Respiração","Germinação"],"correct":0}];

const XilemaoGame = () => {
  const [gameState, setGameState] = useState('home'); // home, playing, won, lost
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [gameQuestions, setGameQuestions] = useState([]);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  
  // Criar referência para os áudios
  const audioRef = React.useRef(null);
  const backgroundMusicRef = React.useRef(null);
  const correctAnswerRef = React.useRef(null);
  const wrongAnswerRef = React.useRef(null);
  const timerRef = React.useRef(null);
  
  useEffect(() => {
    // Criar o elemento de áudio quando o componente montar
    audioRef.current = new Audio('show_xilemao.mp3');
    
    // Criar áudio de resposta certa
    correctAnswerRef.current = new Audio('resposta_certa.mp3');
    
    // Criar áudio de resposta errada
    wrongAnswerRef.current = new Audio('resposta_errada.mp3');
    
    // Criar e configurar a música de fundo
    backgroundMusicRef.current = new Audio('tema_abertura.mp3');
    backgroundMusicRef.current.loop = true; // Colocar em loop
    backgroundMusicRef.current.volume = 0.5; // Volume a 50%
    
    // Tocar a música de fundo automaticamente quando carregar
    if (gameState === 'home') {
      backgroundMusicRef.current.play().catch(err => console.log('Erro ao tocar música de fundo:', err));
    }
    
    // Limpar ao desmontar o componente
    return () => {
      if (backgroundMusicRef.current) {
        backgroundMusicRef.current.pause();
        backgroundMusicRef.current = null;
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (correctAnswerRef.current) {
        correctAnswerRef.current.pause();
        correctAnswerRef.current = null;
      }
      if (wrongAnswerRef.current) {
        wrongAnswerRef.current.pause();
        wrongAnswerRef.current = null;
      }
    };
  }, []);
  
  // Controlar a música de fundo baseado no estado do jogo
  useEffect(() => {
    if (backgroundMusicRef.current) {
      if (gameState === 'home') {
        backgroundMusicRef.current.play().catch(err => console.log('Erro ao tocar música:', err));
      } else {
        backgroundMusicRef.current.pause();
        backgroundMusicRef.current.currentTime = 0;
      }
    }
  }, [gameState]);

  // Timer de 10 segundos para cada pergunta
  useEffect(() => {
    if (gameState === 'playing' && !showResult) {
      setTimeLeft(10);
      
      timerRef.current = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            clearInterval(timerRef.current);
            // Tempo esgotado - tocar som de erro e game over
            if (wrongAnswerRef.current) {
              wrongAnswerRef.current.currentTime = 0;
              wrongAnswerRef.current.play().catch(err => console.log('Erro ao tocar som:', err));
            }
            setTimeout(() => {
              setGameState('lost');
            }, 1500);
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);

      return () => {
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
      };
    }
  }, [gameState, currentQuestionIndex, showResult]);

  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const shuffleOptions = (question) => {
    const options = question.options.map((opt, idx) => ({ text: opt, originalIndex: idx }));
    const shuffled = shuffleArray(options);
    return {
      ...question,
      options: shuffled.map(opt => opt.text),
      correct: shuffled.findIndex(opt => opt.originalIndex === question.correct)
    };
  };

  const startGame = () => {
    // Tocar o áudio
    if (audioRef.current) {
      audioRef.current.currentTime = 0; // Reiniciar do início
      audioRef.current.play().catch(err => console.log('Erro ao tocar áudio:', err));
    }
    
    const shuffled = shuffleArray(questions);
    const selected = shuffled.slice(0, 15);
    const withShuffledOptions = selected.map(q => shuffleOptions(q));
    setGameQuestions(withShuffledOptions);
    setCurrentQuestionIndex(0);
    setQuestionsAnswered(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setGameState('playing');
  };

  const handleAnswer = (answerIndex) => {
    if (showResult) return;
    
    // Parar o timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    setSelectedAnswer(answerIndex);
    setShowResult(true);

    const isCorrect = answerIndex === gameQuestions[currentQuestionIndex].correct;

    if (isCorrect) {
      // Tocar som de resposta certa
      if (correctAnswerRef.current) {
        correctAnswerRef.current.currentTime = 0;
        correctAnswerRef.current.play().catch(err => console.log('Erro ao tocar som:', err));
      }
      
      setTimeout(() => {
        if (currentQuestionIndex === 14) {
          setGameState('won');
        } else {
          setCurrentQuestionIndex(currentQuestionIndex + 1);
          setQuestionsAnswered(questionsAnswered + 1);
          setSelectedAnswer(null);
          setShowResult(false);
        }
      }, 1500);
    } else {
      // Tocar som de resposta errada
      if (wrongAnswerRef.current) {
        wrongAnswerRef.current.currentTime = 0;
        wrongAnswerRef.current.play().catch(err => console.log('Erro ao tocar som:', err));
      }
      
      setTimeout(() => {
        setGameState('lost');
      }, 1500);
    }
  };

  const resetGame = () => {
    setGameState('home');
    setCurrentQuestionIndex(0);
    setQuestionsAnswered(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setGameQuestions([]);
  };

  if (gameState === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-900 via-green-700 to-green-600 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center">
          <div className="flex justify-center mb-6">
            <img src="logo_xilemao.png" alt="Show do Xilemão" className="w-64 h-auto" />
          </div>
          <p className="text-green-600 mb-6 text-lg font-semibold">Fisiologia Vegetal</p>
          
          <div className="bg-green-50 rounded-lg p-6 mb-6 text-left">
            <h2 className="font-bold text-green-800 mb-3">Regras do Jogo:</h2>
            <ul className="space-y-2 text-green-700 text-sm">
              <li>• 15 perguntas aleatórias</li>
              <li>• Acerte todas e ganhe 0,5 na média!</li>
              <li>• Errou 1 pergunta = Game Over</li>
              <li>• Boa sorte! 🌱</li>
            </ul>
          </div>

          <button
            onClick={startGame}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-105 shadow-lg"
          >
            Iniciar Jogo
          </button>
          
          <p className="text-xs text-green-600 mt-4">IFC Araquari - Fisiologia Vegetal</p>
        </div>
      </div>
    );
  }

  if (gameState === 'won') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-yellow-100 p-4 rounded-full animate-bounce">
              <Trophy className="w-16 h-16 text-yellow-600" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-yellow-800 mb-2">Parabéns!</h1>
          <p className="text-2xl text-yellow-700 mb-4">Você Venceu! 🎉</p>
          
          <div className="bg-yellow-50 rounded-lg p-6 mb-6">
            <p className="text-xl font-bold text-yellow-800 mb-2">15/15 corretas!</p>
            <p className="text-yellow-700">Você ganhou 0,5 na média!</p>
          </div>

          <button
            onClick={resetGame}
            className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Jogar Novamente
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'lost') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-900 via-red-700 to-red-600 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-red-100 p-4 rounded-full">
              <XCircle className="w-16 h-16 text-red-600" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-red-800 mb-2">Game Over!</h1>
          <p className="text-xl text-red-700 mb-4">Você errou uma pergunta</p>
          
          <div className="bg-red-50 rounded-lg p-6 mb-6">
            <p className="text-lg font-bold text-red-800 mb-2">Perguntas acertadas:</p>
            <p className="text-3xl font-bold text-red-600">{questionsAnswered}/15</p>
          </div>

          <button
            onClick={resetGame}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = gameQuestions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-green-700 to-green-600 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-6 md:p-8">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-green-700">
              Pergunta {currentQuestionIndex + 1} de 15
            </span>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-green-700">
                {questionsAnswered} ✓
              </span>
              <div className={`text-2xl font-bold px-3 py-1 rounded-lg ${
                timeLeft <= 3 ? 'bg-red-500 text-white animate-pulse' : 
                timeLeft <= 5 ? 'bg-yellow-500 text-white' : 
                'bg-green-500 text-white'
              }`}>
                {timeLeft}s
              </div>
            </div>
          </div>
          <div className="w-full bg-green-100 rounded-full h-3">
            <div
              className="bg-green-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${((currentQuestionIndex + 1) / 15) * 100}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-green-900 leading-relaxed">
            {currentQuestion.question}
          </h2>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === currentQuestion.correct;
            const showCorrect = showResult && isCorrect;
            const showWrong = showResult && isSelected && !isCorrect;

            let buttonClass = "w-full text-left p-4 rounded-xl font-medium transition-all transform hover:scale-102 ";
            
            if (showCorrect) {
              buttonClass += "bg-green-500 text-white shadow-lg";
            } else if (showWrong) {
              buttonClass += "bg-red-500 text-white shadow-lg";
            } else if (!showResult) {
              buttonClass += "bg-green-50 hover:bg-green-100 text-green-900 border-2 border-green-200";
            } else {
              buttonClass += "bg-gray-100 text-gray-500 cursor-not-allowed";
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={showResult}
                className={buttonClass}
              >
                <span className="font-bold mr-2">
                  {String.fromCharCode(65 + index)})
                </span>
                {option}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default XilemaoGame;
