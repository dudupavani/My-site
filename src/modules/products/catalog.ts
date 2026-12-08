export const products = [
  {
    slug: "ia-foto-estudio",
    name: "IA Foto Estúdio",
    audience: "Restaurantes, deliveries e confeitarias",
    promise: "Dê luz e cenário de estúdio à foto que você tirou na cozinha.",
    description:
      "Parta da foto do prato que realmente sai da sua cozinha. O estúdio usa IA para trabalhar o cenário e a iluminação e criar imagens para seu cardápio, suas redes sociais e seu delivery.",
    steps: [
      {
        title: "Fotografe seu produto",
        text: "Use o celular e enquadre o prato inteiro em um local iluminado.",
      },
      {
        title: "Escolha o cenário",
        text: "Experimente ambientes de estúdio, mesas decoradas e temas para datas comemorativas.",
      },
      {
        title: "Escolha a foto para divulgar",
        text: "Confira o resultado, baixe a imagem e use onde seu cliente escolhe o que pedir.",
      },
    ],
    cta: "Ver pacotes de fotos",
    url: "https://iafotoestudio.com.br/",
    image: "/images/vitrine/ia-foto-estudio.webp",
    alt: "A mesma pizza na foto original à esquerda e na versão do IA Foto Estúdio à direita",
  },
  {
    slug: "cardapio-inteligente",
    name: "Cardápio Inteligente",
    audience: "Quem vende doces ou refeições pelo WhatsApp",
    promise: "Transforme sua lista de produtos e preços em um cardápio para compartilhar.",
    description:
      "Cole o texto da sua oferta ou importe o arquivo que você já usa. O Cardápio Inteligente organiza os itens em um modelo editável e mantém um link para seus clientes consultarem a versão atual.",
    steps: [
      {
        title: "Traga a lista da semana",
        text: "Cole nomes, preços e contatos ou importe um arquivo Word, Excel, CSV ou TXT.",
      },
      {
        title: "Monte a apresentação",
        text: "Escolha um modelo, ajuste os dados e inclua fotos dos produtos. Se já usa o IA Foto Estúdio, aproveite as imagens que criou lá.",
      },
      {
        title: "Compartilhe e atualize",
        text: "Divulgue o link, baixe o PDF ou envie a imagem pelo WhatsApp. Ao mudar um preço, o endereço continua o mesmo.",
      },
    ],
    cta: "Criar meu cardápio",
    url: "https://app.iafotoestudio.com.br/cardapios",
    image: "/images/vitrine/cardapio-inteligente.webp",
    alt: "Exemplos de apresentação do Cardápio Inteligente em formato digital",
  },
  {
    slug: "pomake",
    name: "Pomake",
    audience: "Quem divulga seu negócio nas redes sociais",
    promise: "Transforme uma ideia em um post com a identidade da sua marca.",
    description:
      "O Pomake guarda as referências de voz e visual do seu negócio. Quando chegar a hora de divulgar um produto ou explicar um serviço, você escolhe o assunto e parte de sugestões de texto e arte.",
    steps: [
      {
        title: "Apresente sua marca",
        text: "Defina as cores, o tom de voz e o estilo de imagem que você quer usar nos posts.",
      },
      {
        title: "Escolha o que dizer",
        text: "Conte sua ideia e escolha a sugestão de texto que melhor conversa com seu público.",
      },
      {
        title: "Prepare o post",
        text: "Gere a arte com as referências da marca e revise o conteúdo antes de publicar.",
      },
    ],
    cta: "Criar meu primeiro post",
    url: "https://app.pomake.com.br/auth/sign-up",
    image: "/images/vitrine/pomake.webp",
    alt: "Telas do Pomake para criação de conteúdo de marca",
  },
  {
    slug: "ctcheck",
    name: "CTCheck",
    audience: "Transportadoras e equipes de entrega",
    promise: "Acompanhe a conferência dos canhotos de cada entrega.",
    description:
      "O motorista encontra as entregas da viagem no aplicativo Android e envia fotos dos comprovantes. A transportadora acompanha a conferência, e o motorista vê quando precisa reenviar um documento.",
    steps: [
      {
        title: "Prepare a viagem",
        text: "A equipe importa os PDFs de MDF-e, CT-e e NF-e, revisa os dados extraídos e libera as entregas para o motorista.",
      },
      {
        title: "Envie os canhotos",
        text: "Fotografe ou selecione os comprovantes de CT-e e NF-e para conferência.",
      },
      {
        title: "Acompanhe o resultado",
        text: "A equipe aprova os comprovantes ou pede uma nova foto. Com todas as entregas aprovadas, a viagem é encerrada.",
      },
    ],
    cta: "Solicitar uma demonstração",
    url: "https://wa.me/5548991587232?text=Quero%20conhecer%20o%20CTCheck%20para%20minha%20transportadora.",
    image: "/images/vitrine/ctcheck.webp",
    alt: "Caminhões em uma rodovia",
  },
] as const;

export type Product = (typeof products)[number];
