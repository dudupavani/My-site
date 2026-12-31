type ProductImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Ocupa meia linha no desktop. Use em pares da mesma proporção. */
  half?: true;
};

export type Product = {
  slug: "ia-foto-estudio" | "cardapio-feito" | "pomake" | "ctcheck";
  name: string;
  category: string;
  status: "No ar" | "Em desenvolvimento";
  audience: string;
  promise: string;
  /** Título da abertura. Sem ele, a seção se chama "O produto". */
  headline?: string;
  description: string;
  value: string;
  gains?: { title: string; items: { title: string; text: string }[] };
  steps: { title: string; text: string }[];
  link: { href: string; label: string };
  image: string;
  /** Recorte vertical usado no carrossel da hero. */
  portrait: string;
  alt: string;
  gallery: ProductImage[];
};

export const products: Product[] = [
  {
    slug: "ia-foto-estudio",
    name: "IA Foto Estúdio",
    category: "Fotografia",
    status: "No ar",
    audience: "Restaurantes, deliveries e confeitarias",
    promise: "Transforma a foto do seu celular em uma foto que dá vontade de pedir.",
    headline: "Sua comida é boa. A foto do cardápio mostra isso?",
    description:
      "No delivery, o cliente come primeiro com os olhos. Se a foto do concorrente abre mais o apetite, o pedido vai para lá, e ninguém avisa você.",
    value:
      "Criei o IA Foto Estúdio para resolver isso com o celular que você já tem. Você fotografa o prato no balcão e escolhe um cenário. A IA cuida da luz, das sombras e do ambiente, e o prato continua sendo o seu.",
    gains: {
      title: "O que muda no seu cardápio",
      items: [
        {
          title: "Prato novo já entra com foto",
          text: "Fotografe com o celular, e a imagem fica pronta em cerca de 1 minuto. A cozinha não para por causa de ensaio.",
        },
        {
          title: "O cliente vê o prato que você faz",
          text: "A IA foi feita só para comida e trabalha para preservar o prato que você fotografou.",
        },
        {
          title: "O cardápio inteiro no mesmo padrão",
          text: "Use o mesmo fundo, a mesma luz e o mesmo ângulo em todos os pratos.",
        },
        {
          title: "Campanha sem comprar enfeite",
          text: "Natal, Páscoa e outras datas já têm tema pronto.",
        },
        {
          title: "Sem mensalidade",
          text: "Você paga uma vez pelo pacote de fotos e tem 1 ano para usar.",
        },
      ],
    },
    steps: [
      {
        title: "Envie a foto",
        text: "Pode ser uma nova, tirada no balcão, ou a que já está no seu cardápio.",
      },
      {
        title: "Toque no cenário",
        text: "Hamburgueria, pizzaria, mesa decorada ou fundo de estúdio. Você não escreve nenhum comando.",
      },
      {
        title: "Baixe e publique",
        text: "A mesma foto serve para o iFood, o Instagram, o WhatsApp e o cardápio digital.",
      },
    ],
    link: { href: "https://iafotoestudio.com.br/", label: "Conhecer o IA Foto Estúdio" },
    image: "/images/vitrine/ia-foto-estudio-pratos.webp",
    portrait: "/images/vitrine/detalhes/ia-foto-estudio-celular.webp",
    alt: "Hambúrguer, pizza, cachorro-quente e feijoada em fotos criadas no IA Foto Estúdio",
    gallery: [
      {
        src: "/images/vitrine/detalhes/ia-foto-hamburguer.webp",
        width: 1600,
        height: 800,
        alt: "O mesmo hambúrguer na foto original e na imagem criada pelo IA Foto Estúdio.",
        caption: "Hambúrguer com bacon.",
        half: true,
      },
      {
        src: "/images/vitrine/detalhes/ia-foto-pizza.webp",
        width: 1600,
        height: 800,
        alt: "A mesma pizza na foto original e na imagem criada pelo IA Foto Estúdio.",
        caption: "Pizza meio a meio.",
        half: true,
      },
      {
        src: "/images/vitrine/detalhes/ia-foto-cachorro-quente.webp",
        width: 1600,
        height: 800,
        alt: "O mesmo cachorro-quente na foto original e na imagem criada pelo IA Foto Estúdio.",
        caption: "Cachorro-quente.",
        half: true,
      },
      {
        src: "/images/vitrine/detalhes/ia-foto-marmita.webp",
        width: 1600,
        height: 800,
        alt: "A mesma marmita na foto original e na imagem criada pelo IA Foto Estúdio.",
        caption: "Marmita.",
        half: true,
      },
      {
        src: "/images/vitrine/ia-foto-estudio-mockup.webp",
        width: 1600,
        height: 924,
        alt: "IA Foto Estúdio aberto em um notebook, ao lado de fotos impressas de pratos.",
        caption: "Você escolhe o cenário na tela e gera a foto.",
      },
      {
        src: "/images/vitrine/detalhes/editor-desktop.webp",
        width: 1900,
        height: 1095,
        alt: "Editor com a biblioteca de fotos, o prato em destaque e as opções de cenário.",
        caption: "Biblioteca, foto e cenários na mesma tela.",
      },
    ],
  },
  {
    slug: "cardapio-feito",
    name: "Cardápio Feito",
    category: "Alimentação",
    status: "No ar",
    audience: "Doceiras e confeiteiras",
    promise:
      "A doceira cola a lista de doces e recebe o cardápio pronto, em link, PDF ou imagem.",
    description:
      "A lista de doces costuma viver no bloco de notas ou em uma conversa do WhatsApp. O Cardápio Feito lê esse texto do jeito que ele está, separa itens, preços e contatos e entrega o cardápio diagramado.",
    value:
      "Quando um preço muda, o link continua o mesmo e já mostra a versão nova. A cliente não fica com um cardápio antigo na mão, e a doceira não refaz a arte a cada mudança.",
    steps: [
      {
        title: "Cole a lista",
        text: "Pode ser o texto bagunçado mesmo. A organização é trabalho do sistema.",
      },
      {
        title: "Escolha o modelo",
        text: "São 11 opções de design. Trocar de modelo não mexe nos doces nem nos preços.",
      },
      {
        title: "Compartilhe",
        text: "Mande o link no WhatsApp, deixe na bio ou baixe em PDF e imagem.",
      },
    ],
    link: { href: "https://cardapiofeito.com.br/", label: "Conhecer o Cardápio Feito" },
    image: "/images/vitrine/cardapio-feito.webp",
    portrait: "/images/vitrine/detalhes/vertical-cardapio-feito.webp",
    alt: "Cardápio Feito em dois celulares, com a edição e a prévia de um cardápio de cupcakes",
    gallery: [
      {
        src: "/images/vitrine/detalhes/cardapio-feito-fluxo.webp",
        width: 2000,
        height: 1250,
        alt: "À esquerda, a lista de doces colada no aplicativo. À direita, um cardápio pronto no celular.",
        caption: "Da lista colada ao cardápio que a cliente abre.",
      },
      {
        src: "/images/vitrine/detalhes/cardapio-feito-modelos.webp",
        width: 2000,
        height: 1250,
        alt: "O cardápio do mesmo ateliê em três modelos de design.",
        caption: "O mesmo cardápio em três modelos.",
      },
    ],
  },
  {
    slug: "pomake",
    name: "Pomake",
    category: "Conteúdo",
    status: "No ar",
    audience: "Quem cuida das redes do próprio negócio",
    promise: "Cria posts com as cores, o estilo e o jeito de falar da marca.",
    description:
      "A pessoa configura a marca uma vez: cores, fonte, estilo de design, fotografia e voz. Depois escolhe o assunto, e o Pomake cria o texto, a imagem e a arte do post dentro dessa identidade.",
    value:
      "Quem toca um negócio trava entre escrever, achar a imagem e montar o design. Com a marca já definida, sobra decidir o assunto e revisar o resultado.",
    steps: [
      {
        title: "Configure a marca",
        text: "Paleta, fonte, estilo visual, tema fotográfico e tom de voz ficam salvos.",
      },
      {
        title: "Escolha o texto",
        text: "A partir do assunto, o Pomake sugere textos para aprovar, editar ou descartar.",
      },
      {
        title: "Publique o post",
        text: "A arte e a legenda saem juntas e podem ser organizadas no calendário do mês.",
      },
    ],
    link: { href: "https://pomake.com.br/", label: "Conhecer o Pomake" },
    image: "/images/vitrine/pomake-celular.webp",
    portrait: "/images/vitrine/detalhes/pomake-notebook.webp",
    alt: "Mulher sorrindo mostra no celular a galeria de posts criados no Pomake",
    gallery: [
      {
        src: "/images/vitrine/detalhes/pomake-inicio.webp",
        width: 1391,
        height: 963,
        alt: "Tela inicial do Pomake com os formatos de post e as criações recentes.",
        caption: "A criação começa pela escolha do formato.",
      },
      {
        src: "/images/vitrine/detalhes/pomake-notebook.webp",
        width: 941,
        height: 1364,
        alt: "Pessoa usando o Pomake no notebook em uma mesa de trabalho.",
        caption: "Do formato ao post, na mesma tela.",
        half: true,
      },
      {
        src: "/images/vitrine/detalhes/pomake-monitor.webp",
        width: 941,
        height: 1364,
        alt: "Biblioteca de posts do Pomake aberta em um monitor.",
        caption: "Os posts criados ficam na biblioteca da marca.",
        half: true,
      },
      {
        src: "/images/vitrine/detalhes/pomake.webp",
        width: 1200,
        height: 616,
        alt: "Post de confeitaria finalizado, com a arte à esquerda e a legenda à direita.",
        caption: "Arte e legenda prontas para revisar e publicar.",
      },
      {
        src: "/images/vitrine/detalhes/pomake-cores.webp",
        width: 800,
        height: 524,
        alt: "Seleção da paleta de cores e da fonte da marca.",
        caption: "Paleta e fonte da marca.",
        half: true,
      },
      {
        src: "/images/vitrine/detalhes/pomake-fotografia.webp",
        width: 800,
        height: 524,
        alt: "Seleção de temas fotográficos por tipo de negócio.",
        caption: "Tema fotográfico por tipo de negócio.",
        half: true,
      },
    ],
  },
  {
    slug: "ctcheck",
    name: "CTCheck",
    category: "Logística",
    status: "Em desenvolvimento",
    audience: "Transportadoras e seus motoristas",
    promise: "O canhoto chega conferido pela IA antes de o caminhão voltar.",
    headline: "A entrega foi feita. Por que o faturamento ainda espera o papel voltar?",
    description:
      "Enquanto o canhoto viaja no caminhão, sua equipe digita documento, liga para motorista e só descobre que falta uma assinatura quando já ficou difícil resolver.",
    value:
      "Com o CTCheck, o motorista fotografa o canhoto ainda no cliente. A IA compara a foto com o CT-e e as notas daquela entrega e mostra o que bateu e o que falta. Sua equipe só confirma.",
    gains: {
      title: "O que muda na sua transportadora",
      items: [
        {
          title: "Fature mais cedo",
          text: "O comprovante chega pelo celular, sem esperar o motorista voltar.",
        },
        {
          title: "Pare de digitar documento",
          text: "Envie até 30 PDFs por vez, inclusive digitalizados. A IA lê MDF-e, CT-e e NF-e e monta a viagem.",
        },
        {
          title: "Corrija o erro na hora",
          text: "Canhoto faltando, de outra entrega ou sem assinatura volta para o motorista enquanto ele ainda está perto do cliente.",
        },
        {
          title: "Saiba o que foi entregue sem ligar para ninguém",
          text: "O painel mostra as viagens ativas, as entregas pendentes e o que espera conferência.",
        },
        {
          title: "Ache qualquer comprovante",
          text: "Cada canhoto fica ligado à viagem, com quem confirmou e quando.",
        },
      ],
    },
    steps: [
      {
        title: "Envie os PDFs",
        text: "A IA cadastra a viagem, as entregas e as notas. O que ela não consegue confirmar aparece com o motivo.",
      },
      {
        title: "O motorista fotografa",
        text: "Ele entra só com o CPF. Se o sinal cair, as fotos ficam salvas e o envio continua depois.",
      },
      {
        title: "Sua equipe confirma",
        text: "Os canhotos já chegam comparados com os documentos. É aprovar ou pedir outra foto.",
      },
    ],
    link: {
      href: "https://wa.me/5548991587232?text=Quero%20testar%20o%20CTCheck%20com%20uma%20viagem%20da%20minha%20transportadora.",
      label: "Testar com uma viagem de verdade",
    },
    image: "/images/vitrine/ctcheck-capa.webp",
    portrait: "/images/vitrine/detalhes/vertical-ctcheck.webp",
    alt: "Painel do CTCheck com as entregas de uma viagem e o aplicativo do motorista",
    gallery: [
      {
        src: "/images/vitrine/detalhes/ctcheck-painel.webp",
        width: 2000,
        height: 1250,
        alt: "Painel da transportadora com os canhotos de uma entrega aguardando conferência.",
        caption: "No painel, a equipe confere os canhotos. Dados fictícios.",
      },
      {
        src: "/images/vitrine/detalhes/ctcheck-app.webp",
        width: 2000,
        height: 1250,
        alt: "Aplicativo do motorista com entregas confirmadas, em conferência e com foto a refazer.",
        caption: "No aplicativo, o motorista vê a situação de cada entrega. Dados fictícios.",
      },
    ],
  },
];
