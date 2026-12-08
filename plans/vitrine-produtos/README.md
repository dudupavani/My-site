# Produtos que criei

## O papel do site pessoal

Quem chega à home encontra Eduardo como profissional que conecta negócio, design e tecnologia. A vitrine deve responder, com algo que a pessoa possa ver e usar, à pergunta “o que você já construiu que resolve um problema meu?”. Para quem está conhecendo o trabalho de Eduardo, a demonstração funciona como portfólio. Para quem tem o problema hoje, ela leva à compra, ao teste ou à conversa com o criador.

**Texto proposto para a home**

> Produtos que criei
>
> Transforme uma foto de celular em foto de produto, monte o cardápio da sua doceria, crie posts com a identidade da sua marca ou acompanhe as entregas da sua transportadora.

Usar quatro cards com peso semelhante. Começar pela comparação fotográfica, que comunica o resultado de imediato. Colocar o Cardápio ao lado, seguido de Pomake e CTCheck. No celular, manter os quatro títulos visíveis na rolagem normal. A indicação de público vai junto do nome, especialmente “Para transportadoras”, para o visitante reconhecer rapidamente o que lhe interessa. Essa ordem é uma hipótese editorial inicial. Links do LinkedIn, do Instagram e de artigos sobre um problema específico devem abrir diretamente a página daquele produto.

O rascunho local de ProductsSection já posiciona a seção entre DecisionSection e ContentCasesSection. Ele tem três cards, inclui Autodim, esconde o texto no hover e usa elementos sem destino. Ao implementar, aproveitar essa posição e a linguagem visual da home, reconciliar o rascunho com os quatro produtos do briefing e tornar cada card inteiro um link com nome acessível e foco visível. Preservar título e chamada durante a interação.

## Quatro histórias comerciais

### IA Foto Estúdio · Para quem vende comida

**Card:** “Dê à foto do seu prato uma apresentação de estúdio.” **Entrada:** Ver o antes e depois.

![Pizza antes e depois do tratamento no IA Foto Estúdio](imagens/foto-estudio.webp)

Abrir com a mesma pizza em duas fotos. Explicar a origem da primeira e a escolha de cenário da segunda. Em seguida, mostrar o fluxo de enviar a foto, escolher cenário, iluminação e ângulo, gerar uma versão e escolher o resultado na biblioteca. Responder à objeção “minha foto de celular serve?” com um exemplo de entrada em tamanho legível. Mostrar um segundo caso de confeitaria para ligar o resultado a uma aplicação concreta. O modelo comercial usa créditos. **CTA:** “Ver pacotes de fotos” na [landing do IA Foto Estúdio](https://iafotoestudio.com.br/).

### Cardápio Inteligente · Para doceiras e confeiteiras

**Card:** “Transforme sua lista de doces e preços em um cardápio para compartilhar.” **Entrada:** Ver um cardápio pronto.

![Exemplos dos formatos PDF e link do cardápio](imagens/cardapio.webp)

Abrir com uma lista curta de doces e o resultado diagramado. Mostrar como colar texto ou importar uma lista, escolher modelo, ajustar marca, itens e preços. O cliente recebe o menu por link, PDF ou imagem. Demonstrar uma alteração de preço e reabrir o mesmo link para explicar a vantagem da versão online. O módulo compartilha a plataforma e as fotos com o IA Foto Estúdio, mas a confeiteira pode chegar pela necessidade específica de criar o cardápio. Ao fim, oferecer a demonstração de fotos como próximo conteúdo.

**CTA:** [Criar meu cardápio](https://app.iafotoestudio.com.br/cardapios). A rota integrada respondeu HTTP 200 e a sessão anônima informou menu_checkout habilitado. A landing comercial usa o nome **Cardápio Doceria Inteligente**. O domínio configurado ainda tem um TODO e falhou na consulta DNS. Antes do lançamento, conferir a oferta em sessão anônima até a tela de pagamento.

### Pomake · Para quem cuida das redes do próprio negócio

**Card:** “Leve uma ideia até o post pronto com as cores e o jeito de falar da sua marca.” **Entrada:** Ver como nasce um post.

![Detalhes da configuração de cores e do post finalizado no Pomake](imagens/pomake.webp)

Na mini landing, acompanhar uma cafeteria do início ao fim. Mostrar a configuração de paleta e voz, a ideia de uma publicação, a escolha de texto e a arte com legenda. Explicar que é possível usar fotos próprias e pedir ajustes pela conversa. Para quem produz em volume, apresentar calendário, equipe e múltiplas marcas como recursos do Plus. O vídeo café–marca–post da landing fornece material para esse recorte. Preços e cotas variam entre fontes do próprio produto. Deixar as condições vigentes na landing. **CTA:** [Criar meu primeiro post](https://app.pomake.com.br/auth/sign-up). Link secundário para [ver planos do Pomake](https://pomake.com.br/).

### CTCheck · Para equipes de transporte rodoviário

**Card:** “Veja quais entregas ainda precisam de um canhoto aprovado.” **Entrada:** Acompanhar uma entrega.

![Diagrama de dois passos entre motorista e equipe de conferência](imagens/ctcheck.webp)

Apresentar uma viagem fictícia em três momentos. A transportadora importa PDFs de MDF-e, CT-e e NF-e no painel, revisa a extração e resolve pendências. O motorista registra o canhoto pelo Android e acompanha devoluções. A equipe confere os comprovantes e encerra a viagem quando todas as entregas estão aprovadas. A imagem acima é um diagrama editorial. Para a versão pública, capturar o painel e o app com a mesma entrega fictícia e mostrar o que muda após aprovação. Manter os documentos, contatos e identificadores de clientes fora da captura.

Usar o nome **CTCheck**, encontrado no aplicativo e no painel. O comprador é a transportadora e o motorista é usuário do fluxo. A conversa comercial deve partir do volume de viagens e de quem confere os canhotos hoje. **CTA proposto:** [Solicitar uma demonstração pelo WhatsApp](https://wa.me/5548991587232?text=Ol%C3%A1%2C%20Eduardo%21%20Quero%20conhecer%20o%20CTCheck%20para%20minha%20transportadora.). A pesquisa encontrou o painel autenticado. A landing de vendas e as condições comerciais ainda precisam de confirmação.

## Página interna e modal

Começar com quatro URLs permanentes sob /produtos/ e os slugs ia-foto-estudio, cardapio-inteligente, pomake e ctcheck. Cada página abre com resultado e destinatário, traz prova visual, explica o fluxo e termina com um CTA comercial. Um parágrafo assinado por Eduardo pode explicar uma decisão concreta de produto, por exemplo por que o Cardápio preserva o mesmo link quando um preço muda. Confirmar a motivação com o autor antes de atribuir a fala. Usar o site pessoal para esse olhar do criador e deixar oferta, cobrança e suporte nos canais de cada marca.

As páginas completas atendem acesso direto, busca e compartilhamento. Acrescentar o modal de tela cheia como melhoria da navegação a partir da home após testar esse percurso. Renderizar o mesmo conteúdo nas duas experiências. Ao fechar, devolver ao card e à posição de rolagem. Ao abrir por link externo, mostrar página normal com “Voltar aos produtos”.

## Entrega incremental

| Etapa | Entrega | Critério para avançar |
| --- | --- | --- |
| 1 · Pesquisa e direção, nesta branch | Dossiê dos quatro produtos, textos iniciais e quatro pranchas de referência | Cada produto tem público, resultado demonstrável, evidência e destino comercial ou alternativa |
| 2 · Primeiro percurso completo | Home com entrada para IA Foto Estúdio, rota canônica, antes/depois e CTA rastreável | Abrir pelo card, compartilhar a URL e chegar à oferta no celular e desktop |
| 3 · Completar catálogo | Replicar para Cardápio, Pomake e CTCheck. Integrar rascunho da home e preparar recortes móveis | Quatro rotas válidas, quatro destinos testados, textos legíveis sem hover, conferência de cada imagem e alt |
| 4 · Distribuição | Título, descrição e imagem social próprios, sitemap e links contextuais de artigos relevantes. Publicar uma demonstração por produto em canal com público compatível | Prévia compartilhada identifica o produto e campanha chega à página correspondente |
| 5 · Navegação em tela cheia | Slot paralelo e rota interceptada no App Router quando a abertura ocorre pela home | Testar Escape, botão fechar, foco contido e restaurado, Voltar/Avançar, recarga e URL colada em nova aba |
| 6 · Aprender com a venda | Revisão após primeiro ciclo de tráfego com dados por produto, canal e dispositivo | Escolher uma hipótese de melhoria com base na etapa de maior abandono e repetir a medição |

Implementação sugerida: rotas finas em app/(public)/produtos/[slug], dados tipados e UI em src/modules/products. Guardar nome público, slug, público, promessa, mídia com alt, explicação do fluxo, CTA e URL em um catálogo único. Usar geração estática para os quatro slugs e 404 para valores desconhecidos. Reusar o catálogo no sitemap e nos metadados. O primeiro incremento cabe em arquivos versionados sem uma nova tela no CMS. Validar typecheck e build, teclado, celular e links externos antes de publicar.

## Medição e decisão comercial

Registrar visualização da seção, abertura do produto e clique no CTA com slug, origem e posição do card. Medir abertura por visitante exposto e saída comercial por visita à mini landing. Tratar cliques no WhatsApp como intenção. Registrar separadamente demonstrações agendadas e oportunidades qualificadas. Para autosserviço, combinar atribuição com os responsáveis pela landing e pelo app antes de reportar cadastros ou vendas. UTMs sugeridas para saída: utm_source=eduardopavani, utm_medium=referral e utm_campaign=vitrine_produtos, preservando parâmetros existentes.

Começar a revisão pela origem. Se a home gera poucas aberturas, testar mensagem de resultado e ordem dos cards. Se chegam à página mas poucos seguem à oferta, observar se o exemplo responde à dúvida de compra. Se há saídas e poucas ativações, revisar continuidade entre promessa, landing e cadastro. Para CTCheck, ouvir o motivo das conversas encerradas. Comparar o produto consigo mesmo ao longo do tempo, considerando o volume de visitas e o ciclo de venda.

## Rastreabilidade dos materiais

| Produto | Fontes nos repositórios | Origem das pranchas desta entrega |
| --- | --- | --- |
| IA Foto Estúdio | photo-studio/web/src/features/editor, generation e library · ia-foto-estudio-site/src/pages/home | public/images/pizza-antes.jpg e pizza-depois.jpg da landing |
| Cardápio | photo-studio/web/src/features/menus · site-cardapio-inteligente/src/data/site.ts | public/images/cardapio-pdf.webp e cardapio-link.webp da landing |
| Pomake | post-maker · post-maker-site/app/components/landing · landing comercial | public/images/product/detalhe-marcas-cores.webp e detalhe-post-pronto.webp da landing |
| CTCheck | ctcheck/docs/contexto-do-app.md no clone cteck · README do painel ctecheck-web | Diagrama produzido a partir dos papéis e ações documentados |

As pranchas de 1200 × 650 servem para revisar a história de cada produto e já podem ilustrar o planejamento. Na implementação, manter títulos e legendas também em HTML e servir recortes próprios para telas estreitas. Prioridade da próxima sessão de captura: comprovante fictício no Android e conferência no painel CTCheck, seguidos pela atualização de preço no link público do Cardápio.
