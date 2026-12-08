export const categories = [
  "Todas",
  "Lançamentos",
  "Testes de Pista",
  "Motorsport",
  "Clássicos",
] as const;

export type Category = (typeof categories)[number];
export type ArticleCategory = Exclude<Category, "Todas">;

export type Photo = {
  src: string;
  alt: string;
  title: string;
  caption: string;
  car: string;
  detail: string;
};

export type Article = {
  id: string;
  title: string;
  shortTitle: string;
  dek: string;
  excerpt: string;
  category: ArticleCategory;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
  credit: string;
  specs: { label: string; value: string }[];
  body: string[];
  quote: string;
  gallery: Photo[];
};

const photo = (id: string, width = 1600, height = 1000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&h=${height}&q=88`;

const photoDetail = (
  id: string,
  alt: string,
  title: string,
  caption: string,
  car: string,
  detail: string,
): Photo => ({ src: photo(id), alt, title, caption, car, detail });

const sharedPhotos = {
  engine: photoDetail(
    "1486262715619-67b85e0b08d3",
    "Detalhe de correias e polias de um motor esportivo",
    "Anatomia da potência",
    "Polias, correias e metal exposto: a engenharia antes da carroceria.",
    "Motor V8 sob preparação",
    "Macro · 50 mm · f/2.8",
  ),
  night: photoDetail(
    "1518987048-93e29699e79a",
    "Automóvel esportivo iluminado por luzes vermelhas em ambiente noturno",
    "Depois da meia-noite",
    "Luzes neon desenham a carroceria enquanto a cidade vira pano de fundo.",
    "BMW i8 · ensaio urbano",
    "Noturna · 35 mm · f/1.8",
  ),
  ferrariNight: photoDetail(
    "1517672651691-24622a91b550",
    "Traseira de uma Ferrari vermelha em uma rua iluminada à noite",
    "Rosso notturno",
    "O vermelho da carroceria conversa com os reflexos quentes da rua.",
    "Ferrari 458 Italia",
    "Urbano · 85 mm · f/2.0",
  ),
  porsche: photoDetail(
    "1594502184342-2e12f877aa73",
    "Porsche 911 branco visto de frente em uma estrada",
    "Forma e função",
    "A silhueta inconfundível do 911 sob luz suave e sem distrações.",
    "Porsche 911 · geração 992",
    "Editorial · 70 mm · f/5.6",
  ),
  lambo: photoDetail(
    "1571607388263-1044f9ea01dd",
    "Lamborghini laranja visto de traseira com as portas abertas",
    "Geometria italiana",
    "Portas abertas e uma traseira que parece desenhada apenas por ângulos.",
    "Lamborghini V12",
    "Grande angular · 28 mm · f/4",
  ),
  mclaren: photoDetail(
    "1542362567-b07e54358753",
    "McLaren prateado em uma estrada no campo",
    "Leveza em prata",
    "Volumes limpos e entradas de ar profundas sob a luz do fim de tarde.",
    "McLaren Super Series",
    "Estrada · 50 mm · f/4",
  ),
  headlight: photoDetail(
    "1554744512-d6c603f27c54",
    "Close-up do farol e da carroceria vermelha de um esportivo",
    "Assinatura luminosa",
    "O desenho do farol revela texturas, reflexos e precisão milimétrica.",
    "Coupé esportivo · detalhe",
    "Macro · 100 mm · f/3.2",
  ),
  workshop: photoDetail(
    "1615906655593-ad0386982a0f",
    "Mecânico trabalhando no motor de um automóvel",
    "Mãos na máquina",
    "Antes do cronômetro, há horas de ajuste, inspeção e método.",
    "Bastidores · preparação",
    "Documental · 35 mm · f/2.8",
  ),
};

export const articles: Article[] = [
  {
    id: "lamborghini-revuelto",
    title: "REVUELTO: O V12 QUE DESAFIA O SILÊNCIO",
    shortTitle: "Revuelto: o V12 que desafia o silêncio",
    dek: "Eletrificação sem anestesia: 1.015 cv, três motores elétricos e a resposta teatral que só um Lamborghini V12 sabe entregar.",
    excerpt: "O sucessor do Aventador transforma energia elétrica em adrenalina pura — sem apagar o drama mecânico.",
    category: "Lançamentos",
    date: "08 DEZ 2026",
    readTime: "8 min",
    image: photo("1571607388263-1044f9ea01dd"),
    imageAlt: "Lamborghini laranja de traseira com as portas abertas ao entardecer",
    credit: "Acervo Unsplash",
    specs: [
      { label: "Potência", value: "1.015 cv" },
      { label: "Motor", value: "V12 6.5 híbrido" },
      { label: "0–100 km/h", value: "2,5 s" },
      { label: "Vel. máxima", value: "350 km/h" },
    ],
    body: [
      "Há carros que usam a eletrificação para desaparecer em silêncio. O Revuelto faz exatamente o contrário. O V12 6.5 aspirado continua no centro da experiência, girando até 9.500 rpm, enquanto três motores elétricos preenchem cada lacuna de torque. O resultado não é apenas mais potência: é uma entrega instantânea que torna a resposta do acelerador quase telepática.",
      "Na estrada, o sistema híbrido deixa de ser uma planilha de números e passa a ser sensação. As saídas de curva são violentas, mas controláveis, com a tração integral orientando a potência sem apagar o ajuste do chassi. A direção comunica o peso com honestidade e o câmbio de dupla embreagem executa trocas rápidas sem o tranco artificial que alguns supercarros confundem com esportividade.",
      "Por dentro, a cabine finalmente acompanha a ambição mecânica. O motorista ocupa o centro de uma arquitetura digital, com informações claras e comandos essenciais ainda acessíveis. O Revuelto prova que o supercarro moderno não precisa escolher entre eficiência e excesso. Ele pode ser mais preciso, mais rápido e, ainda assim, deliciosamente teatral.",
    ],
    quote: "A eletricidade não apagou o V12. Ela apenas aumentou o volume.",
    gallery: [sharedPhotos.lambo, sharedPhotos.night, sharedPhotos.engine],
  },
  {
    id: "porsche-911-gt3-rs",
    title: "911 GT3 RS: AERODINÂMICA EM ESTADO PURO",
    shortTitle: "911 GT3 RS: a pista como laboratório",
    dek: "Asas, dutos e um flat-six a 9.000 rpm: o Porsche mais radical transforma cada metro de asfalto em uma aula de física.",
    excerpt: "Testamos o 911 que não esconde sua obsessão por downforce, resposta e precisão cirúrgica.",
    category: "Testes de Pista",
    date: "07 DEZ 2026",
    readTime: "11 min",
    image: photo("1594502184342-2e12f877aa73"),
    imageAlt: "Porsche 911 branco em estrada aberta",
    credit: "Acervo Unsplash",
    specs: [
      { label: "Potência", value: "525 cv" },
      { label: "Motor", value: "Boxer 4.0 aspirado" },
      { label: "0–100 km/h", value: "3,2 s" },
      { label: "Vel. máxima", value: "296 km/h" },
    ],
    body: [
      "O GT3 RS não foi criado para impressionar em uma arrancada de semáforo. Sua linguagem é outra: pressão aerodinâmica, temperatura de pneu e consistência volta após volta. O enorme aerofólio traseiro é apenas a parte mais visível de um sistema que inclui radiador central, dutos no capô e aletas capazes de alterar o equilíbrio do carro em alta velocidade.",
      "No miolo de um circuito, o motor 4.0 aspirado volta a ser o protagonista. Sem turbo para preencher o meio da faixa de giros, ele exige envolvimento e recompensa cada troca feita no momento certo. A direção é rápida sem ser nervosa, e os freios permitem antecipar o limite com uma clareza rara até entre carros de competição.",
      "Mais impressionante do que o tempo de volta é a facilidade com que o GT3 RS repete seu desempenho. Ele comunica, esquenta e desgasta de forma previsível. É um carro extremo, sim, mas não um carro obscuro. Toda solução parece existir para dar ao piloto mais uma informação — e mais uma razão para tentar a próxima volta.",
    ],
    quote: "O cronômetro conta o resultado. O volante explica como ele foi construído.",
    gallery: [sharedPhotos.porsche, sharedPhotos.workshop, sharedPhotos.headlight],
  },
  {
    id: "mclaren-750s",
    title: "McLAREN 750S: MENOS PESO, MAIS SENTIDO",
    shortTitle: "McLaren 750S: a leveza como obsessão",
    dek: "Com 750 cv e uma dieta rigorosa, o sucessor do 720S refina a ideia de que desempenho começa antes do motor.",
    excerpt: "O supercarro britânico aprimora resposta, ergonomia e feedback sem perder sua velocidade sobrenatural.",
    category: "Testes de Pista",
    date: "06 DEZ 2026",
    readTime: "9 min",
    image: photo("1542362567-b07e54358753"),
    imageAlt: "McLaren prateado visto de frente em estrada rural",
    credit: "Acervo Unsplash",
    specs: [
      { label: "Potência", value: "750 cv" },
      { label: "Motor", value: "V8 4.0 biturbo" },
      { label: "0–100 km/h", value: "2,8 s" },
      { label: "Vel. máxima", value: "332 km/h" },
    ],
    body: [
      "A McLaren trata a massa como o inimigo mais importante. No 750S, cada grama removida melhora mais de uma resposta: o carro acelera com mais urgência, muda de direção com menos esforço e permite que os freios trabalhem por mais tempo. Os 750 cv do V8 biturbo são espetaculares, mas é a relação com o peso que explica a experiência.",
      "A suspensão mantém uma combinação incomum de controle e conforto. Em velocidade baixa, há uma fluidez inesperada para um carro tão baixo; quando o ritmo aumenta, a carroceria passa a se apoiar com precisão. A direção hidráulica preserva texturas do asfalto que sistemas mais filtrados simplesmente apagam.",
      "O 750S não tenta reinventar o supercarro por meio de telas ou efeitos. Sua evolução está na calibração, na visibilidade e na forma como cada comando encontra uma resposta coerente. É tecnologia usada com discrição — e velocidade que parece maior porque o carro nunca esconde o que está acontecendo.",
    ],
    quote: "Potência impressiona uma vez. Leveza melhora todas as curvas.",
    gallery: [sharedPhotos.mclaren, sharedPhotos.engine, sharedPhotos.headlight],
  },
  {
    id: "ferrari-296-gtb",
    title: "FERRARI 296 GTB: SEIS CILINDROS, NENHUMA CONCESSÃO",
    shortTitle: "Ferrari 296 GTB: o V6 que vira evento",
    dek: "Um V6 biturbo, um motor elétrico e 830 cv formam a Ferrari compacta que redefiniu o significado de desempenho híbrido.",
    excerpt: "Pequena nas dimensões e gigante na entrega: a 296 GTB faz da eletrificação um instrumento de prazer.",
    category: "Lançamentos",
    date: "05 DEZ 2026",
    readTime: "10 min",
    image: photo("1592198084033-aade902d1aae"),
    imageAlt: "Ferrari vermelha vista de frente sob luz do entardecer",
    credit: "Acervo Unsplash",
    specs: [
      { label: "Potência", value: "830 cv" },
      { label: "Motor", value: "V6 3.0 híbrido" },
      { label: "0–100 km/h", value: "2,9 s" },
      { label: "Vel. máxima", value: "> 330 km/h" },
    ],
    body: [
      "A 296 GTB poderia ser lembrada apenas por inaugurar uma nova arquitetura V6 na Ferrari de rua, mas sua maior conquista é tornar essa mudança irrelevante para quem está ao volante. O motor elétrico entre o V6 e o câmbio elimina atrasos, preenche o torque e cria uma resposta contínua que parece crescer sem encontrar um limite.",
      "O tamanho compacto ajuda a devolver intimidade ao conjunto. Em estradas sinuosas, a Ferrari muda de apoio com agilidade e permite entender imediatamente o quanto de aderência ainda existe. Os sistemas eletrônicos trabalham em segundo plano, dosando a potência sem transformar cada saída de curva em uma demonstração de intervenção.",
      "Também há uma dualidade útil. O modo elétrico permite sair de casa sem teatralidade, enquanto o modo Performance mantém o conjunto pronto para entregar tudo. A 296 GTB não usa a tecnologia para substituir emoção: ela a utiliza para oferecer dois carros coerentes dentro da mesma carroceria.",
    ],
    quote: "O futuro da Ferrari não chegou mais silencioso. Chegou mais imediato.",
    gallery: [sharedPhotos.ferrariNight, sharedPhotos.headlight, sharedPhotos.night],
  },
  {
    id: "bmw-m4-csl",
    title: "BMW M4 CSL: A DIETA DOS 100 KG",
    shortTitle: "M4 CSL: menos peso, mais foco",
    dek: "Bancos de carbono, 550 cv e uma suspensão sem filtros: a sigla CSL retorna com uma interpretação radical de leveza.",
    excerpt: "O M4 mais duro da era moderna troca conforto por comunicação e celebra a tradição das siglas especiais.",
    category: "Testes de Pista",
    date: "04 DEZ 2026",
    readTime: "7 min",
    image: photo("1580273916550-e323be2ae537"),
    imageAlt: "BMW M4 cinza visto de frente em uma estrada",
    credit: "Acervo Unsplash",
    specs: [
      { label: "Potência", value: "550 cv" },
      { label: "Motor", value: "6 cil. 3.0 biturbo" },
      { label: "0–100 km/h", value: "3,7 s" },
      { label: "Vel. máxima", value: "307 km/h" },
    ],
    body: [
      "O M4 CSL carrega três letras que significam competição, esporte e leveza. A última é sentida antes mesmo de ligar o motor: os bancos concha de carbono posicionam o corpo mais baixo, o banco traseiro deixou de existir e a redução de isolamento permite ouvir o funcionamento do conjunto com mais clareza.",
      "O seis-cilindros S58 recebe mais pressão de turbo e uma entrega firme, mas o maior ganho está na maneira como o chassi administra essa força. A suspensão rebaixada reduz movimentos de carroceria e a traseira transmite suas intenções com antecedência. É um carro que pede mãos atentas, nunca mãos ocupadas corrigindo surpresas.",
      "Nem tudo é suavidade. A cabine é seca, o ronco pode ser excessivo em viagens e os assentos não perdoam rotas mal escolhidas. Essas limitações, porém, fazem parte de uma proposta rara: um M4 que abre mão de ser tudo para todos para se tornar memorável para quem realmente gosta de dirigir.",
    ],
    quote: "CSL não é uma lista de equipamentos. É uma decisão sobre o que remover.",
    gallery: [sharedPhotos.mclaren, sharedPhotos.workshop, sharedPhotos.engine],
  },
  {
    id: "nissan-gt-r-nismo",
    title: "NISSAN GT-R NISMO: O GODZILLA NÃO ENVELHECE",
    shortTitle: "GT-R Nismo: a longevidade de Godzilla",
    dek: "Mais de uma década depois, o cupê japonês ainda ensina como tração, turbo e engenharia podem desafiar o tempo.",
    excerpt: "Uma máquina de outra era digital que continua absurdamente rápida — e mais relevante do que nunca.",
    category: "Clássicos",
    date: "03 DEZ 2026",
    readTime: "9 min",
    image: photo("1520340356584-f9917d1eea6f"),
    imageAlt: "Nissan GT-R escuro durante lavagem com respingos de água",
    credit: "Acervo Unsplash",
    specs: [
      { label: "Potência", value: "600 cv" },
      { label: "Motor", value: "V6 3.8 biturbo" },
      { label: "0–100 km/h", value: "2,8 s" },
      { label: "Vel. máxima", value: "315 km/h" },
    ],
    body: [
      "Poucos carros construíram uma reputação tão ligada à engenharia quanto o Nissan GT-R. O Nismo leva essa base ao extremo com turbos derivados do carro de corrida GT3, componentes de fibra de carbono e ajustes de suspensão que buscam resposta imediata. Sua arquitetura pode ser conhecida, mas a intensidade continua incomum.",
      "A tração integral faz muito mais do que ajudar na arrancada. Ela distribui torque de maneira constante, transformando o comportamento do carro conforme o asfalto e o comando do acelerador. O peso está presente nas transições, mas nunca domina a conversa: o GT-R encontra aderência onde muitos rivais mais novos começam a negociar com a física.",
      "O tempo também trouxe uma virtude inesperada. Longe da corrida incessante por telas e assistentes, o cupê japonês oferece uma experiência direta, mecânica e reconhecível. Godzilla envelheceu em termos de projeto, mas amadureceu como objeto de desejo — uma máquina que continua imponente justamente por não fingir ser outra coisa.",
    ],
    quote: "Alguns carros ficam antigos. Outros se tornam referência.",
    gallery: [sharedPhotos.night, sharedPhotos.workshop, sharedPhotos.engine],
  },
  {
    id: "aston-martin-vantage",
    title: "ASTON MARTIN VANTAGE: ELEGÂNCIA COM MAIS MUSCULATURA",
    shortTitle: "Vantage: elegância sob pressão",
    dek: "Com 665 cv e acerto mais afiado, o menor Aston Martin combina presença de grand tourer e apetite de esportivo.",
    excerpt: "Mais potência e rigidez deixam o Vantage mais incisivo sem roubar sua elegância essencial.",
    category: "Lançamentos",
    date: "02 DEZ 2026",
    readTime: "6 min",
    image: photo("1553440569-bcc63803a83d"),
    imageAlt: "Cupê esportivo vermelho em estrada cercada por árvores",
    credit: "Acervo Unsplash",
    specs: [
      { label: "Potência", value: "665 cv" },
      { label: "Motor", value: "V8 4.0 biturbo" },
      { label: "0–100 km/h", value: "3,5 s" },
      { label: "Vel. máxima", value: "325 km/h" },
    ],
    body: [
      "O Vantage sempre ocupou um espaço especial: compacto para um Aston Martin, mas ainda fiel à ideia de viajar rápido com estilo. A versão mais potente aumenta essa dualidade. O V8 biturbo entrega 665 cv com força abundante, enquanto o chassi revisado sustenta um ritmo que antes parecia reservado aos rivais mais rígidos.",
      "A suspensão e a direção trabalham para tornar o cupê mais conectado sem eliminar o conforto. Há firmeza, mas não a secura de um carro pensado exclusivamente para pista. Em uma estrada longa, o Vantage alterna com naturalidade entre cruzeiro silencioso e acelerações que comprimem a paisagem.",
      "Seu desenho continua sendo parte fundamental do desempenho emocional. Proporções clássicas, cabine recuada e uma traseira larga criam presença sem depender de exageros. O Aston entende que esportividade também pode ser elegante — desde que a elegância venha acompanhada de respostas à altura.",
    ],
    quote: "Nem todo supercarro precisa gritar. Alguns apenas deixam a estrada mais bonita.",
    gallery: [sharedPhotos.headlight, sharedPhotos.ferrariNight, sharedPhotos.night],
  },
  {
    id: "audi-r8-v10",
    title: "AUDI R8 V10: O ÚLTIMO CANTO ASPIRADO",
    shortTitle: "R8 V10: o último canto aspirado",
    dek: "Sem turbo e sem eletrificação, o V10 5.2 do R8 transforma uma despedida anunciada em celebração mecânica.",
    excerpt: "O supercarro acessível de todos os dias tornou-se um capítulo histórico da engenharia aspirada.",
    category: "Clássicos",
    date: "01 DEZ 2026",
    readTime: "8 min",
    image: photo("1603584173870-7f23fdae1b7a"),
    imageAlt: "Audi R8 prateado visto de traseira em uma estrada de montanha",
    credit: "Acervo Unsplash",
    specs: [
      { label: "Potência", value: "620 cv" },
      { label: "Motor", value: "V10 5.2 aspirado" },
      { label: "0–100 km/h", value: "3,1 s" },
      { label: "Vel. máxima", value: "331 km/h" },
    ],
    body: [
      "O Audi R8 sempre teve um talento especial para tornar o extraordinário utilizável. A visibilidade é boa, a posição de dirigir não exige contorcionismo e a tração quattro oferece confiança em diferentes condições. Quando o V10 desperta, porém, qualquer ideia de normalidade desaparece no primeiro corte de giro.",
      "Sem turbocompressores, a potência cresce de forma linear e sonora. Cada rotação adiciona uma nova camada ao ronco e à velocidade, convidando o motorista a explorar a faixa alta do conta-giros. O câmbio responde com rapidez, mas é a conexão entre pedal, motor e paisagem que faz do R8 uma experiência cada vez mais rara.",
      "Sua despedida ajuda a medir o que mudou. Os supercarros atuais são mais rápidos e eficientes, mas poucos oferecem uma relação tão direta entre rotação e emoção. O R8 não precisa de nostalgia para ser especial; basta uma estrada livre e espaço suficiente para o V10 completar sua frase.",
    ],
    quote: "A potência virou número. O giro aspirado continua sendo música.",
    gallery: [sharedPhotos.porsche, sharedPhotos.engine, sharedPhotos.workshop],
  },
  {
    id: "le-mans-engenharia",
    title: "LE MANS: POR QUE A NOITE DECIDE A CORRIDA",
    shortTitle: "Le Mans: a engenharia da noite",
    dek: "Temperatura, tráfego e confiabilidade mudam completamente quando o sol se põe sobre o Circuit de la Sarthe.",
    excerpt: "Uma análise das decisões técnicas que separam uma boa volta de 24 horas quase perfeitas.",
    category: "Motorsport",
    date: "30 NOV 2026",
    readTime: "12 min",
    image: photo("1615906655593-ad0386982a0f"),
    imageAlt: "Mecânico trabalhando no motor de um carro em preparação",
    credit: "Acervo Unsplash",
    specs: [
      { label: "Duração", value: "24 horas" },
      { label: "Circuito", value: "13,626 km" },
      { label: "Reta", value: "Mulsanne" },
      { label: "Desafio", value: "Confiabilidade" },
    ],
    body: [
      "Durante o dia, Le Mans é um exercício de velocidade e posicionamento. À noite, torna-se outro esporte. A queda de temperatura altera a janela de funcionamento dos pneus, o orvalho muda o grip e os pontos de referência desaparecem além do alcance dos faróis. A pilotagem precisa ser mais precisa justamente quando a informação visual diminui.",
      "A engenharia responde com ajustes pequenos e constantes. Pressões são revistas, a altura do carro é avaliada e os pilotos recebem mapas diferentes para administrar consumo e desgaste. Em uma corrida tão longa, vencer raramente depende de uma única volta perfeita; depende de reduzir o número de decisões ruins.",
      "O tráfego é o último elemento da equação. Protótipos e GTs dividem o mesmo asfalto com diferenças enormes de velocidade, tornando antecipação mais importante que agressividade. A noite de Le Mans não escolhe simplesmente o carro mais rápido. Ela recompensa a equipe que consegue continuar rápida quando todas as variáveis deixam de ser estáveis.",
    ],
    quote: "Em Le Mans, a noite não interrompe a corrida. Ela revela quem realmente se preparou.",
    gallery: [sharedPhotos.workshop, sharedPhotos.engine, sharedPhotos.night],
  },
  {
    id: "porsche-930-turbo",
    title: "PORSCHE 930 TURBO: RESPEITO É A ÚNICA ASSISTÊNCIA",
    shortTitle: "Porsche 930: respeito ao turbo original",
    dek: "Defensas largas, turbo tardio e nenhuma eletrônica: o 930 explica por que domar um clássico é diferente de apenas acelerá-lo.",
    excerpt: "O primeiro 911 Turbo continua sendo uma lição de respeito, timing e desenho atemporal.",
    category: "Clássicos",
    date: "29 NOV 2026",
    readTime: "7 min",
    image: photo("1535732820275-9ffd998cac22"),
    imageAlt: "Esportivo clássico sob um viaduto com luz dourada ao fundo",
    credit: "Acervo Unsplash",
    specs: [
      { label: "Potência", value: "300 cv" },
      { label: "Motor", value: "Boxer 3.3 turbo" },
      { label: "0–100 km/h", value: "5,2 s" },
      { label: "Vel. máxima", value: "260 km/h" },
    ],
    body: [
      "O Porsche 930 Turbo nasceu em uma época em que potência não vinha acompanhada de uma rede eletrônica de segurança. O motor aspirado original deu lugar a um turbo de resposta tardia, e a traseira larga escondia uma dinâmica que exigia paciência. Acelerar cedo demais era uma decisão; corrigir tarde demais, outra.",
      "Hoje, os números parecem contidos diante de esportivos modernos, mas essa comparação perde o ponto. A direção, o ruído mecânico e a forma como o turbo entrega força constroem uma experiência de envolvimento constante. O motorista não acompanha o carro: ele participa de cada ajuste de velocidade e trajetória.",
      "O desenho envelheceu com a mesma autoridade da mecânica. O aerofólio, os para-lamas alargados e a silhueta do 911 criaram um ícone reconhecível a quilômetros. O 930 não é valioso apenas porque é raro. Ele preserva um tipo de desafio que a indústria passou décadas aprendendo a suavizar.",
    ],
    quote: "O 930 não se adapta ao motorista. O motorista aprende a merecê-lo.",
    gallery: [sharedPhotos.porsche, sharedPhotos.ferrariNight, sharedPhotos.workshop],
  },
];

export const heroArticles = [articles[0]!, articles[1]!, articles[2]!];

export const galleryPhotos: Photo[] = [
  sharedPhotos.lambo,
  sharedPhotos.ferrariNight,
  sharedPhotos.engine,
  sharedPhotos.porsche,
  sharedPhotos.night,
  sharedPhotos.headlight,
  sharedPhotos.mclaren,
  sharedPhotos.workshop,
];

export const getHeroSocialImage = () => photo("1571607388263-1044f9ea01dd", 1200, 630);
