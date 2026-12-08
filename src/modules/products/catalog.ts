export const products = [
  {
    slug: "ia-foto-estudio",
    name: "IA Foto Estúdio",
    audience: "Restaurantes, deliveries e confeitarias",
    promise: "Edição fotográfica para negócios de alimentação.",
    value:
      "Editar a cena a partir de uma foto do prato mantém o trabalho próximo da rotina de quem cozinha. A mesma foto pode servir de base para testar diferentes apresentações e abastecer cardápio, delivery e redes sociais.",
    description:
      "Parta da foto do prato que realmente sai da sua cozinha. O estúdio usa IA para trabalhar o cenário e a iluminação e criar imagens para seu cardápio, suas redes sociais e seu delivery.",
    steps: [
      {
        title: "Foto de partida",
        text: "Use o celular e enquadre o prato inteiro em um local iluminado.",
      },
      {
        title: "Composição da cena",
        text: "Experimente ambientes de estúdio, mesas decoradas e temas para datas comemorativas.",
      },
      {
        title: "Imagem final",
        text: "Confira o resultado, baixe a imagem e use onde seu cliente escolhe o que pedir.",
      },
    ],
    url: "https://iafotoestudio.com.br/",
    image: "/images/vitrine/ia-foto-estudio-monitor.webp",
    alt: "Mockup do IA Foto Estúdio em um monitor de mesa, com a seleção de cenários ao lado da foto",
  },
  {
    slug: "cardapio-inteligente",
    name: "Cardápio Inteligente",
    audience: "Quem vende doces ou refeições pelo WhatsApp",
    promise: "Um cardápio editável a partir da lista que o negócio já usa.",
    value:
      "O link permanente transforma o cardápio em material que pode ser mantido ao longo do tempo. Quem vende atualiza um preço uma vez e quem já recebeu o link consulta a versão atual.",
    description:
      "Cole o texto da sua oferta ou importe o arquivo que você já usa. O Cardápio Inteligente organiza os itens em um modelo editável e mantém um link para seus clientes consultarem a versão atual.",
    steps: [
      {
        title: "Importação dos itens",
        text: "Cole nomes, preços e contatos ou importe um arquivo Word, Excel, CSV ou TXT.",
      },
      {
        title: "Edição do cardápio",
        text: "Escolha um modelo, ajuste os dados e inclua fotos dos produtos. Se já usa o IA Foto Estúdio, aproveite as imagens que criou lá.",
      },
      {
        title: "Publicação e atualização",
        text: "Divulgue o link, baixe o PDF ou envie a imagem pelo WhatsApp. Ao mudar um preço, o endereço continua o mesmo.",
      },
    ],
    url: "https://app.iafotoestudio.com.br/cardapios",
    image: "/images/vitrine/cardapio-inteligente.webp",
    alt: "Exemplos de apresentação do Cardápio Inteligente em formato digital",
  },
  {
    slug: "pomake",
    name: "Pomake",
    audience: "Quem divulga seu negócio nas redes sociais",
    promise: "Criação de posts a partir da identidade de uma marca.",
    value:
      "Separar a configuração da marca da criação de cada post permite reaproveitar decisões de voz e estilo. A cada nova pauta, a pessoa pode se concentrar na mensagem e revisar o resultado.",
    description:
      "O Pomake guarda as referências de voz e visual do seu negócio. Quando chegar a hora de divulgar um produto ou explicar um serviço, você escolhe o assunto e parte de sugestões de texto e arte.",
    steps: [
      {
        title: "Identidade da marca",
        text: "Defina as cores, o tom de voz e o estilo de imagem que você quer usar nos posts.",
      },
      {
        title: "Pauta e texto",
        text: "Conte sua ideia e escolha a sugestão de texto que melhor conversa com seu público.",
      },
      {
        title: "Composição e revisão",
        text: "Gere a arte com as referências da marca e revise o conteúdo antes de publicar.",
      },
    ],
    url: "https://pomake.com.br/",
    image: "/images/vitrine/pomake.webp",
    alt: "Telas do Pomake para criação de conteúdo de marca",
  },
  {
    slug: "ctcheck",
    name: "CTCheck",
    audience: "Transportadoras e equipes de entrega",
    promise: "Conferência de comprovantes no transporte rodoviário.",
    value:
      "Ao associar a foto à entrega, motorista e transportadora conseguem acompanhar a mesma pendência. O painel distingue documentos aprovados dos que precisam de uma nova foto antes do encerramento da viagem.",
    description:
      "O motorista encontra as entregas da viagem no aplicativo Android e envia fotos dos comprovantes. A transportadora acompanha a conferência, e o motorista vê quando precisa reenviar um documento.",
    steps: [
      {
        title: "Preparação da viagem",
        text: "A equipe importa os PDFs de MDF-e, CT-e e NF-e, revisa os dados extraídos e libera as entregas para o motorista.",
      },
      {
        title: "Registro dos canhotos",
        text: "Fotografe ou selecione os comprovantes de CT-e e NF-e para conferência.",
      },
      {
        title: "Conferência da entrega",
        text: "A equipe aprova os comprovantes ou pede uma nova foto. Com todas as entregas aprovadas, a viagem é encerrada.",
      },
    ],
    url: "https://wa.me/5548991587232?text=Quero%20conhecer%20o%20CTCheck%20para%20minha%20transportadora.",
    image: "/images/vitrine/ctcheck.webp",
    alt: "Caminhões em uma rodovia",
  },
] as const;

export type Product = (typeof products)[number];
