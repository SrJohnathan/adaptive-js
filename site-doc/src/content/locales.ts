import type { DocsLocale } from "./locale";

const ptBR = {
  navigation: [
    {
      label: "Primeiros passos",
      items: [
        { title: "Visão geral", path: "/docs", description: "O que é AdaptiveJS e quais problemas ele resolve." },
        { title: "Instalação local", path: "/instalacao", description: "Crie um projeto com create-adaptive-app, pacotes locais e Tailwind 4." },
      ],
    },
    {
      label: "Conceitos",
      items: [
        { title: "Fundamentos", path: "/fundamentos", description: "Diretivas server, hydrate e client e hidratação DOM-first." },
        { title: "Reatividade", path: "/reatividade", description: "Signals, thunks, @thunk, memos, stores, efeitos e callbacks." },
        { title: "Roteamento", path: "/roteamento", description: "Rotas por arquivos, parâmetros e navegação no cliente." },
        { title: "Server Actions", path: "/server-actions", description: "Chame lógica de backend como uma função TypeScript." },
      ],
    },
    {
      label: "Extensões",
      items: [
        { title: "Components", path: "/extensoes#components", description: "Listas virtuais, skeletons, Reveal e imagens." },
        { title: "Auth", path: "/extensoes#auth", description: "Sessões, CSRF e proteção de páginas e ações." },
        { title: "Security", path: "/extensoes#security", description: "Headers, CSP, rate limiting e guards." },
        { title: "i18n", path: "/extensoes#i18n", description: "Traduções reativas, fallback, interpolação e loader server-side." },
        { title: "Ícones", path: "/icones", description: "Galeria de ícones Lucide com busca e animações." },
      ],
    },
    {
      label: "Referência",
      items: [
        { title: "API", path: "/api", description: "Referência das principais APIs do runtime e do roteador." },
        { title: "Metadados", path: "/api#metadados", description: "generateMetadata, Open Graph, Twitter Card e canonical." },
      ],
    },
  ],
  search: [
    { title: "Visão geral", description: "SSR, DOM-first e reatividade granular", path: "/docs", section: "Primeiros passos" },
    { title: "Instalação local", description: "Scaffold, workspace, dependências file e primeiro projeto", path: "/instalacao", section: "Primeiros passos" },
    { title: "create-adaptive-app", description: "Gere uma aplicação local com Tailwind 4 e contador hidratado", path: "/instalacao#projeto", section: "Primeiros passos" },
    { title: "Tailwind 4", description: "Configure o CSS global sem arquivos de configuração extras", path: "/instalacao#tailwind", section: "Primeiros passos" },
    { title: "Build e deploy por preset", description: "node-server, vercel, netlify, cloudflare, bun, deno, lambda e azure", path: "/instalacao#presets", section: "Primeiros passos" },
    { title: "Diretiva server", description: "Mantenha banco de dados e segredos no servidor", path: "/fundamentos#server", section: "Conceitos" },
    { title: "Diretiva hydrate", description: "Renderize no servidor e adicione interatividade ao DOM", path: "/fundamentos#hydrate", section: "Conceitos" },
    { title: "Diretiva client", description: "Construa uma ilha inteira no navegador", path: "/fundamentos#client", section: "Conceitos" },
    { title: "Hidratação DOM-first", description: "Eventos, refs e bindings sobre o HTML existente", path: "/fundamentos#hidratacao", section: "Conceitos" },
    { title: "Diretivas, camadas e ilhas", description: "Server, hydrate e client aninhados, cada ilha com seu boundary", path: "/fundamentos#camadas", section: "Conceitos" },
    { title: "Por que três modos", description: "Server, hydrate e client explícitos na arquitetura", path: "/fundamentos#modelo", section: "Conceitos" },
    { title: "Como os filhos se comportam", description: "Herança de boundary e filhos client ou server", path: "/fundamentos#combinacoes", section: "Conceitos" },
    { title: "Regra prática das diretivas", description: "Quando usar server, hydrate e client", path: "/fundamentos#regra", section: "Conceitos" },
    { title: "signal", description: "Crie estado local com getter e setter", path: "/reatividade#signal", section: "Conceitos" },
    { title: "memo", description: "Derive valores e acompanhe sinais automaticamente", path: "/reatividade#memo", section: "Conceitos" },
    { title: "store", description: "Transforme um objeto em vários signals", path: "/reatividade#store", section: "Conceitos" },
    { title: "events e init", description: "Efeitos reativos e ciclo de vida", path: "/reatividade#efeitos", section: "Conceitos" },
    { title: "Thunks reativos", description: "Use () => valor em textos, listas e condicionais", path: "/reatividade#thunks", section: "Conceitos" },
    { title: "Onde a reatividade ativa", description: "Passe o getter, não o valor, para manter o tracking", path: "/reatividade#rastreamento", section: "Conceitos" },
    { title: "Props reativas", description: "Encaminhe thunks até o DOM final sem resolver cedo", path: "/reatividade#props", section: "Conceitos" },
    { title: "@adaptive-js/components", description: "RecyclerView, SkeletonLoader, Reveal e imagens", path: "/extensoes#components", section: "Extensões" },
    { title: "@adaptive-js/extension-auth", description: "Autenticação server-first, sessões e CSRF", path: "/extensoes#auth", section: "Extensões" },
    { title: "@adaptive-js/extension-security", description: "Headers, CSP, rate limiting e guards", path: "/extensoes#security", section: "Extensões" },
    { title: "@adaptive-js/extension-i18n", description: "Traduções reativas, fallback por chave, interpolação e loader", path: "/extensoes#i18n", section: "Extensões" },
    { title: "Ícones Lucide animados", description: "Galeria completa com busca, tamanho, duração e cores", path: "/icones", section: "Extensões" },
    { title: "@thunk opt-in", description: "Transforme expressões JSX em limites reativos com anotação", path: "/reatividade#thunk-transform", section: "Conceitos" },
    { title: "Conditional UI: Reveal", description: "Alterne ramos com chaves estáveis e sem remontagem desnecessária", path: "/extensoes#reveal", section: "Extensões" },
    { title: "Callbacks entre componentes", description: "createHandler e useHandler com comunicação por broadcast", path: "/reatividade#handlers", section: "Conceitos" },
    { title: "Rotas por arquivos", description: "src/pages/index.tsx vira a rota raiz", path: "/roteamento#arquivos", section: "Conceitos" },
    { title: "Rotas dinâmicas", description: "Use [slug].tsx e receba params", path: "/roteamento#dinamicas", section: "Conceitos" },
    { title: "useRouter", description: "Navegação reativa e leitura da URL", path: "/roteamento#router", section: "Conceitos" },
    { title: "Server Actions", description: "Funções assíncronas substituídas por proxies RPC", path: "/server-actions", section: "Conceitos" },
    { title: "Segurança das actions", description: "Validação, autorização e código que não vai ao browser", path: "/server-actions#seguranca", section: "Conceitos" },
    { title: "API do runtime", description: "Estado, efeitos, handlers e utilitários", path: "/api#runtime", section: "Referência" },
    { title: "API do roteador", description: "pathname, query, params, push, replace e refresh", path: "/api#roteador", section: "Referência" },
    { title: "Monorepo packages", description: "core, web, jsx, ci, runtime e extensões", path: "/api#pacotes", section: "Referência" },
    { title: "Metadados de página", description: "generateMetadata, Open Graph, Twitter Card e canonical por rota", path: "/api#metadados", section: "Referência" },
    { title: "generateMetadata", description: "Exporte metadados da página e o AdaptiveJS injeta no head", path: "/api#metadados", section: "Referência" },
  ],
  home: {
    heroTitle: "A web que começa no servidor.",
    heroAccent: "E continua no DOM.",
    heroDescription: "AdaptiveJS combina SSR, hidratação DOM-first e reatividade granular. Você decide o que fica no servidor, o que hidrata e o que nasce no navegador.",
    createProject: "Criar projeto local",
    understandModel: "Entender o modelo",
    counterCode: `"hydrate";

import { signal } from "@adaptive-js/web";

export default function Counter() {
  const [count, setCount] = signal(0);

  return (
    <button onClick={() => setCount(count() + 1)}>
      Você clicou {() => count()} vezes
    </button>
  );
}`,
    domPreserved: "DOM · preservado",
    granularBinding: "binding · granular",
    stats: ["diretivas explícitas", "VDOM global", "DOM como verdade"],
    architecture: {
      title: "Uma arquitetura, três contextos",
      description: "Em vez de forçar toda aplicação ao mesmo modelo, AdaptiveJS escolhe o contexto adequado para cada parte da interface.",
      items: [
        { title: "Servidor", text: "Resolve dados e renderiza TSX" },
        { title: "HTML real", text: "Entrega a primeira pintura" },
        { title: "Hidratação", text: "Conecta o DOM existente" },
      ],
    },
    included: {
      title: "O que está incluído",
      description: "Uma base pequena e explícita para construir aplicações renderizadas no servidor sem esconder o funcionamento do runtime.",
      items: [
        { title: "Hidratação DOM-first", text: "O HTML do servidor não é descartado. Eventos, refs e bindings são conectados aos nós que já existem." },
        { title: "Reatividade granular", text: "Signals atualizam textos, atributos e ramos reativos sem renderizar o componente inteiro novamente." },
        { title: "Rotas por arquivos", text: "A estrutura de src/pages define as URLs, incluindo rotas dinâmicas e uma página 404 personalizada." },
        { title: "Server Actions", text: "Importe funções do servidor e chame-as como código assíncrono. O CI entrega um proxy RPC no cliente." },
      ],
    },
    demo: {
      title: "Veja a reatividade funcionando",
      description: "Este contador é uma ilha “hydrate” de verdade: o valor inicial vem do SSR e cada clique atualiza apenas os limites reativos.",
    },
    local: {
      title: "Seu primeiro app em poucos minutos",
      description: "Crie o projeto e comece a desenvolver com SSR, TypeScript e Tailwind já configurados.",
      steps: [
        { title: "Instale o criador", text: "Adicione a ferramenta oficial de criação de projetos ao npm." },
        { title: "Gere seu projeto", text: "Use create-adaptive-app com o nome que quiser para seu app." },
        { title: "Comece a programar", text: "Instale as dependências e rode o servidor de desenvolvimento." },
      ],
      calloutTitle: "Tudo pronto para começar",
      calloutText: "O projeto gerado já vem com uma página SSR, uma ilha interativa e Tailwind 4 configurado.",
    },
    cta: {
      pill: "Pronto para começar",
      title: "Crie seu primeiro app AdaptiveJS.",
      description: "Use create-adaptive-app para gerar um projeto pronto para desenvolver.",
      button: "Abrir o guia",
    },
  },
  installation: {
    toc: [
      { id: "projeto", title: "Criar um projeto" },
      { id: "arquivos", title: "Arquivos gerados" },
      { id: "tailwind", title: "Estilos" },
      { id: "executar", title: "Executar o app" },
      { id: "presets", title: "Build e deploy" },
    ],
    eyebrow: "Primeiros passos",
    title: "Comece com create-adaptive-app",
    description: "Instale o criador de projetos, gere seu app e instale as dependências pelo npm.",
    project: {
      title: "Crie a aplicação com create-adaptive-app",
      description: "Instale o criador de projetos e gere seu app. Escolha qualquer nome para a pasta do projeto.",
      commands: `npm install -g @adaptive-js/create-adaptive-app
create-adaptive-app meu-app`,
      text: "O comando cria a pasta meu-app com a estrutura inicial e as dependências necessárias para desenvolver.",
      extensions: {
        title: "Extensões opcionais",
        text: "Na criação, o CLI lista as extensões disponíveis e pergunta quais instalar. Pressione Enter para nenhuma. Em CI ou execução não interativa a pergunta é ignorada; use --ext ou --no-ext.",
        commands: `# escolher as extensões sem passar pelo menu
create-adaptive-app meu-app --ext i18n,icons

# criar sem nenhuma extensão
create-adaptive-app meu-app --no-ext`,
      },
    },
    files: {
      title: "Veja o que o scaffold gera",
      description: "A base já inclui uma página SSR, uma ilha hidratada, os marcadores de hidratação e a configuração do TypeScript.",
      structureText: "Os arquivos em src/pages definem as rotas: index.tsx corresponde à página inicial, e subpastas organizam caminhos adicionais. Use src/components para componentes reutilizáveis importados pelas páginas.",
      dependencyText: "dependency.ts é a entrada de dependências globais do cliente: o conteúdo é incluído nas páginas e serve para efeitos globais, como configurar o tema ou inicializar uma biblioteca. Ele não precisa da diretiva client nem de export {}.",
      envText: "O .env guarda configurações do ambiente local; não envie segredos ao cliente. O package.json reúne os comandos dev, build e typecheck, e o tsconfig.json configura o TypeScript e o JSX automático.",
      shellText: "index.html é o documento-base. O servidor insere o HTML renderizado em app-html; adaptive-head recebe metadados e hydration-script é o ponto de entrada da hidratação. Mantenha esses marcadores para o fluxo de renderização funcionar.",
      counterText: "O contador demonstra o fluxo atual: renderização no servidor, fronteira “hydrate”, sinal local e atualização granular do DOM.",
    },
    tailwind: {
      title: "Tailwind 4 já configurado",
      description: "Tailwind 4 já vem integrado para você estilizar suas páginas.",
      automatic: "processamento automático",
      text: "Edite o arquivo de estilos para personalizar a aparência do seu app. Tailwind já está pronto para uso.",
    },
    run: {
      title: "Instale as dependências e execute",
      description: "Instale as dependências e inicie o servidor local.",
      commands: `cd meu-app
npm install
npm run dev`,
      text: "Abra no navegador o endereço exibido no terminal.",
      next: "Próximo: fundamentos",
      action: "Criar uma Server Action",
    },
    presets: {
      title: "Build e deploy por preset",
      description: "O preset escolhe o runtime, a pasta de saída e o formato de empacotamento. A aplicação não muda: só a saída.",
      text: "Sem --preset e sem variável da plataforma, o comando apenas gera o build da aplicação. Para produzir uma saída pronta para deploy, informe o preset ou defina ADAPTIVE_PRESET.",
      commands: `# Node.js
adaptive build . --preset node-server

# Vercel (Build Output API)
adaptive build . --preset vercel
vercel deploy --prebuilt

# Netlify Functions
adaptive build . --preset netlify

# Cloudflare Pages
adaptive build . --preset cloudflare-pages`,
      tableTitle: "Presets disponíveis",
      tableHead: ["preset", "runtime", "saída"],
      table: [
        { preset: "node-server", runtime: "Node.js", output: ".adaptivejs/output/node-server" },
        { preset: "node-cluster", runtime: "Node.js (cluster)", output: ".adaptivejs/output/node-cluster" },
        { preset: "bun", runtime: "Bun", output: ".adaptivejs/output/bun" },
        { preset: "deno-server", runtime: "Deno", output: ".adaptivejs/output/deno-server" },
        { preset: "vercel", runtime: "Vercel Serverless", output: ".vercel/output" },
        { preset: "vercel-edge", runtime: "Vercel Edge", output: ".vercel/output" },
        { preset: "netlify", runtime: "Netlify Functions", output: ".adaptivejs/output/netlify" },
        { preset: "netlify-edge", runtime: "Netlify Edge (Deno)", output: ".adaptivejs/output/netlify-edge" },
        { preset: "cloudflare-pages", runtime: "Cloudflare Pages", output: ".adaptivejs/output/cloudflare-pages" },
        { preset: "cloudflare-module", runtime: "Cloudflare Workers", output: ".adaptivejs/output/cloudflare-module" },
        { preset: "aws-lambda", runtime: "AWS Lambda", output: ".adaptivejs/output/aws-lambda" },
        { preset: "azure-functions", runtime: "Azure Functions", output: ".adaptivejs/output/azure-functions" },
      ],
      detectTitle: "Detecção automática",
      detectText: "ADAPTIVE_PRESET, VERCEL, NETLIFY, CF_PAGES e AWS_LAMBDA_FUNCTION_NAME ativam o preset correspondente quando --preset não é passado.",
      notes: [
        "Vercel: a saída precisa ficar em .vercel/output; publique com vercel deploy --prebuilt.",
        "Netlify: publique .adaptivejs/output/netlify e mantenha as functions em .netlify/functions-internal.",
        "Cloudflare Pages: envie .adaptivejs/output/cloudflare-pages com wrangler pages deploy.",
      ],
    },
  },
  fundamentals: {
    toc: [
      { id: "modelo", title: "Por que três modos" },
      { id: "camadas", title: "Diretivas, camadas e ilhas" },
      { id: "server", title: "server" },
      { id: "hydrate", title: "hydrate" },
      { id: "client", title: "client" },
      { id: "hidratacao", title: "Hidratação DOM-first" },
      { id: "fronteiras", title: "Fronteiras" },
      { id: "combinacoes", title: "Como os filhos se comportam" },
      { id: "regra", title: "Regra prática" },
    ],
    eyebrow: "Conceitos",
    title: "Fundamentos",
    description: "AdaptiveJS não assume um único modelo para a aplicação inteira. Três diretivas tornam explícito onde cada módulo executa e como ele chega ao navegador.",
    model: {
      title: "Por que três modos",
      description: "A fronteira entre servidor, hidratação e cliente é explícita desde o primeiro arquivo. O objetivo não é esconder onde cada coisa roda, mas tornar essa escolha parte da arquitetura.",
      paragraphs: [
        "Em muitos frameworks a fronteira fica implícita: começar é fácil, mas ao crescer fica difícil saber o que roda no servidor, o que reaproveita HTML e o que depende de browser puro. AdaptiveJS troca essa ambiguidade por três diretivas legíveis.",
        "Na prática, quase toda a UI cai em dois caminhos: SSR puro e hydrate. O modo client existe para casos realmente cliente-first, e o modo server foi pensado principalmente para código de servidor, actions e arquivos .ts.",
      ],
    },
    directives: {
      title: "As três diretivas",
      description: "Coloque a diretiva como primeira instrução do módulo. O CI a reconhece durante a transformação de server e cliente.",
    },
    server: {
      description: "Use para lógica que deve permanecer no Node: acesso a banco, segredos, leitura de arquivos, integrações e Server Actions.",
      text: "Módulos em uma pasta chamada actions também são tratados como Server Actions por convenção. Fora dela, use “server” no topo.",
    },
    hydrate: {
      description: "O caminho característico do Adaptive: o servidor renderiza HTML real e o cliente adiciona comportamento sem recriar a árvore.",
      text: "O valor inicial de count aparece no HTML. Depois da hidratação, o evento e o thunk reativo passam a responder ao clique.",
    },
    client: {
      description: "Use quando a subárvore deve nascer no browser. O servidor pode emitir um marcador ou uma pré-renderização, mas a montagem final acontece no cliente.",
      example: `"client";

export default function Editor() {
  return <div className="editor">Editor created in the browser</div>;
}`,
      text: "É uma boa escolha para widgets que dependem de APIs exclusivas do navegador ou de montagem sobre um container vazio.",
    },
    hydration: {
      title: "Hidratação DOM-first",
      description: "O ponto central não é apenas renderizar no servidor. É preservar o DOM entregue por ele.",
      items: [
        { title: "1. SSR", text: "A função renderiza TSX e produz HTML, marcadores e instruções de hidratação." },
        { title: "2. Entrega", text: "O browser recebe conteúdo visível e um manifesto dos limites interativos." },
        { title: "3. Bindings", text: "O runtime localiza os nós e conecta eventos, refs, props e ranges reativos." },
      ],
      calloutTitle: "O que não acontece",
      calloutText: "Não há uma segunda renderização global que joga fora o HTML e reconstrói tudo. A subárvore interativa é assumida sobre os nós existentes.",
    },
    layers: {
      title: "Diretivas, camadas e ilhas",
      description: "As três diretivas criam camadas explícitas. O servidor entrega HTML real, o hydrate reaproveita o DOM e o client monta no navegador — cada ilha com seu próprio boundary.",
      intro: "Pense na árvore como caixas aninhadas: o servidor entrega a caixa externa já pronta; dentro dela, uma ilha hydrate reaproveita o DOM; e uma ilha client, quando existe, é montada do zero no navegador.",
      diagramLabel: "Diagrama de camadas: server contém hydrate, que contém client",
      diagramTitle: "Como elas se aninham",
      layers: [
        { title: "server", subtitle: "Node · HTML + manifesto", text: "Renderiza a página, resolve dados e entrega HTML real. Nada aqui é reexecutado no browser." },
        { title: "hydrate", subtitle: "ilha DOM-first", text: "Reaproveita o HTML do servidor e conecta eventos, refs, props e thunks aos nós existentes." },
        { title: "client", subtitle: "montagem no browser", text: "Nasce no cliente. O servidor emite apenas o marcador ou container; a árvore é criada no browser." },
      ],
      flowTitle: "O fluxo, passo a passo",
      steps: [
        { title: "Servidor renderiza", text: "A página resolve dados e produz HTML real, com marcadores e o manifesto das ilhas interativas." },
        { title: "Browser pinta o HTML", text: "O conteúdo já é visível antes de qualquer JavaScript. Não há tela vazia esperando o bundle." },
        { title: "Hidratação por ilha", text: "O runtime percorre cada boundary e conecta eventos, refs, props e thunks aos nós que já existem." },
        { title: "Updates granulares", text: "Depois de hidratada, cada signal atualiza apenas o trecho que leu o getter. O resto da página não rerenderiza." },
      ],
      islandsTitle: "O que “por ilhas” significa",
      islandsText: "Uma ilha é um boundary independente. A página pode ter uma ilha grande, várias ilhas pequenas ou nenhuma — o conteúdo estático continua servido pelo servidor.",
      islands: [
        { title: "Um boundary por ilha", text: "Cada “hydrate” inicia um limite próprio. Filhos sem diretiva participam do mesmo limite." },
        { title: "Ilhas não conversam pelo DOM", text: "Para coordenar ilhas, use createHandler/useHandler ou estado compartilhado, não eventos manuais." },
        { title: "“client” rompe o limite", text: "Um filho “client” deixa de ser continuação do hydrate e passa a montar sua própria subárvore." },
      ],
      calloutTitle: "O navegador não reconstrói a página",
      calloutText: "Hidratação por ilhas não é uma segunda renderização global. O HTML do servidor é preservado; só as regiões interativas são assumidas e religadas.",
    },
    boundaries: {
      title: "Componha fronteiras sem aninhar hydrate",
      description: "Uma ilha hydrate é a raiz de um limite. Componentes sem diretiva dentro dela participam do mesmo limite.",
      example: `// page.tsx · server component
import Hidrate from "./hidrate";

export default function Page() {
  return (
    <main>
      <h1>Static content</h1>
      <Hidrate />
    </main>
  );
}`,
      items: [
        "Filhos sem diretiva são renderizados inline e hidratados junto da fronteira pai.",
        "Um filho “client” rompe o limite e é montado separadamente.",
        "Evite “hydrate” dentro de “hydrate”: os contadores do manifesto podem divergir e forçar fallback.",
        "Prefira uma única fronteira raiz ou várias fronteiras em folhas.",
      ],
    },
    combinations: {
      title: "Como os filhos se comportam",
      description: "O modo do pai influencia a árvore, mas um filho pode declarar outro modo e mudar o comportamento.",
      items: [
        { title: "Filho sem diretiva", text: "Participa do mesmo boundary hidratado do pai. Não é preciso repetir “hydrate” em cada arquivo." },
        { title: "Filho “client”", text: "Rompe o boundary do pai e passa a ser uma parte cliente-first própria, montada separadamente." },
        { title: "Filho “server”", text: "Continua como bloco estático dentro da árvore. Não ganha comportamento cliente depois." },
      ],
      text: "Prefira uma boundary raiz grande ou várias boundaries em folhas. O que se evita é aninhar “hydrate” dentro de “hydrate”.",
    },
    mixed: {
      title: "Estático e interativo na mesma página",
      description: "A página pode continuar sendo um componente de servidor e declarar ilhas apenas onde necessário.",
      example: `import Counter from "../components/counter";
import Editor from "../components/editor";

export default function Page() {
  return (
    <main>
      <header>
        <h1>AdaptiveJS</h1>
        <p>This text arrives ready from the server.</p>
      </header>
      <Counter />
      <Editor />
    </main>
  );
}`,
    },
    rule: {
      title: "Regra prática",
      description: "Reduza a ambiguidade o mais cedo possível: a diretiva deve responder “onde este código roda?” sem precisar adivinhar.",
      items: [
        "server → actions, loaders, banco, segredos e integrações.",
        "hydrate → UI SSR que precisa continuar viva no browser. É o padrão para interface.",
        "client → canvas, editores ricos, gráficos e widgets acoplados a APIs do navegador.",
      ],
      calloutTitle: "Na dúvida",
      text: "Quando hydrate resolve bem, ele continua sendo a escolha mais equilibrada. client é exceção para problemas específicos, não o padrão.",
    },
  },
  reactivity: {
    toc: [
      { id: "signal", title: "signal" },
      { id: "memo", title: "memo" },
      { id: "store", title: "store" },
      { id: "efeitos", title: "Efeitos e ciclo de vida" },
      { id: "thunks", title: "Thunks reativos" },
      { id: "rastreamento", title: "Onde a reatividade ativa" },
      { id: "props", title: "Props reativas" },
      { id: "thunk-transform", title: "@thunk opt-in" },
      { id: "handlers", title: "Callbacks entre componentes" },
    ],
    eyebrow: "Conceitos",
    title: "Reatividade",
    description: "Estado é representado por getters e setters. O runtime acompanha as leituras e atualiza apenas os limites reativos que dependem daquele sinal.",
    signal: {
      title: "signal: estado local",
      description: "signal retorna uma tupla [getter, setter]. O getter lê o valor e registra dependência; o setter aceita um valor ou uma função de atualização.",
      text: "Use rootSignal para estado de módulo que não pertence a uma instância de componente. createSignal é um alias disponível no runtime.",
      inputTitle: "Texto e input",
      inputText: "O input escreve no signal e o texto lê pelo thunk. O SSR entrega o valor inicial e a hidratação mantém o mesmo binding depois.",
      dynamicTitle: "Props dinâmicas",
      dynamicText: "aria-*, data-*, className, style e disabled aceitam thunks. O atributo só é reescrito quando o signal lido dentro dele muda.",
    },
    memo: {
      title: "memo: valores derivados",
      description: "memo acompanha os signals lidos durante o cálculo e só recalcula quando essas dependências mudam.",
    },
    store: {
      title: "store: vários signals",
      description: "store transforma cada propriedade de um objeto em um signal independente. rootStore faz o mesmo no escopo de módulo.",
      text: "Para valores mutáveis sem reatividade, use ref. O valor fica em box.current e pode ser conectado a um elemento pela prop ref.",
    },
    effects: {
      title: "Efeitos e ciclo de vida",
      description: "events cria um efeito reativo; layoutEvents executa na fase de layout; init registra o ciclo de aparecimento e remoção do componente.",
      text: "events não executa no SSR. Use batch para agrupar várias escritas e disparar os efeitos uma única vez.",
      loopTitle: "Evite autoinscrição em loop",
      loopText: "Ler o getter dentro do próprio efeito só para comparar antes do set inscreve o efeito no signal que ele mesmo atualiza. Envie o valor direto: o setter já faz dedupe com Object.is.",
      loopBadTitle: "Pode reagendar em cascata",
      loopGoodTitle: "Sem leitura própria",
    },
    thunks: {
      title: "Thunks são os limites reativos",
      description: "Uma leitura direta é avaliada durante a renderização. Para que o runtime acompanhe mudanças, coloque a expressão dentro de uma função.",
      calloutTitle: "Regra prática",
      calloutText: "{count()} é estático. {() => count()} é reativo. O mesmo vale para textos, listas, condicionais e atributos dinâmicos.",
      text: "Essa é a forma explícita e recomendada para expressões complexas. O transformador @thunk e os callbacks entre componentes são conceitos documentados abaixo. O componente Reveal pertence à lib @adaptive-js/components e está em Extensões.",
    },
    tracking: {
      title: "Onde a reatividade ativa",
      description: "Um signal não torna a árvore inteira reativa. A leitura precisa acontecer dentro de um ponto vivo: um thunk, uma closure avaliada pelo runtime ou uma região ainda sendo rastreada.",
      paragraphs: [
        "Quando você passa selectedId() cedo demais, o filho recebe só o valor daquele instante. A primeira renderização até acerta, mas a ligação viva com o signal se perde: o runtime não tem mais um getter para rastrear.",
        "Foi o que aconteceu no caso do chat: o clique mudava o estado, mas a lista virtualizada não reconstruía o item selecionado porque a comparação usava um valor já resolvido.",
        "Ao passar selectedId em vez de selectedId(), o filho continua com a função viva. Quando ele chama props.selectedId() dentro da parte reativa da lista, o runtime registra a leitura e sabe exatamente qual região reexecutar.",
      ],
      ruleTitle: "Regra",
      rule: "Passe o getter, não o valor. Resolva a leitura o mais perto possível do DOM que precisa mudar.",
      inactiveTitle: "Reatividade não ativa",
      activeTitle: "Reatividade ativa",
    },
    props: {
      title: "Props reativas em componentes",
      description: "Uma prop pode continuar reativa desde que a função chegue viva ao elemento final. O componente pode encaminhá-la; o que ele não deve fazer é executá-la cedo demais.",
      goodTitle: "Encaminhe a função",
      badTitle: "Execute cedo e perca o binding",
      text: "Se o componente chama prop() antes do DOM final, a prop vira um valor estático. O SSR até gera o valor inicial, mas o hydrate perde a chance de religar o getter.",
    },
    transform: {
      title: "@thunk: transformador JSX opt-in",
      description: "Coloque // @thunk ou um JSDoc @thunk imediatamente antes de uma função ou arrow function reconhecível. Não existe uma flag global: somente o componente anotado é transformado.",
      text: "No build, @adaptive-js/ci aplica o transformador tanto na transpilação do servidor quanto no bundle client. A anotação não substitui as diretivas “hydrate” ou “client”; ela apenas cria os limites reativos.",
      involvedTitle: "Expressões envolvidas",
      involved: [
        "Chamadas como {count()}.",
        "Ternários e operadores && / ||.",
        "Arrays e cadeias como items().map(...).",
        "Props dinâmicas que contêm chamadas.",
      ],
      preservedTitle: "Expressões preservadas",
      preserved: [
        "Thunks já escritos como {() => ...}.",
        "Handlers on*, ref e bind.",
        "Literais estáticos, como textos e números.",
        "Componentes sem a anotação @thunk.",
      ],
      calloutTitle: "Heurística, não parser JSX completo",
      calloutText: "O transformador faz uma varredura textual do corpo anotado. Para expressões ambíguas, JSX muito complexo ou regras fora da lista acima, prefira escrever o thunk explicitamente.",
    },
    handlers: {
      title: "Callbacks entre componentes",
      description: "createHandler registra um callback nomeado no componente interativo atual. useHandler devolve uma função emissora que entrega o payload opcional a todos os registros montados com aquele nome.",
      calloutTitle: "1:N entre boundaries, um callback por nome",
      calloutBroadcast: "Um useHandler faz broadcast para todos os callbacks registrados com aquele nome em boundaries diferentes.",
      calloutScope: "Dentro de uma mesma boundary, cada nome guarda apenas um callback: repetir createHandler com o mesmo id substitui o registro anterior. Componentes filhos renderizados na mesma boundary também compartilham esse escopo.",
      howTitle: "Como usar",
      how: [
        "Registre e emita a partir de componentes “hydrate” ou “client”.",
        "Use um nome específico por funcionalidade: o disparo é broadcast, não direcionado.",
        "Você pode registrar vários handlers no mesmo componente quando os nomes são diferentes, até reutilizando a mesma função.",
        "Para atualizar vários trechos da mesma interface, registre o handler uma vez e use signals para distribuir as mudanças.",
      ],
      restrictionsTitle: "Restrições",
      restrictions: [
        "Sem um HandlerScope ativo, createHandler é ignorado com aviso no navegador.",
        "Não chame createHandler dentro de outro handler; o runtime lança um erro.",
        "O payload é opcional e todos os receptores registrados recebem a mesma chamada.",
      ],
      updatesTitle: "Um registro, várias atualizações",
      updatesText: "Não é necessário duplicar o handler para atualizar vários elementos. Um único callback pode modificar vários signals, e cada thunk reativo atualiza apenas o trecho que depende dele.",
      cleanupTitle: "Limpeza de handlers",
      cleanupText: "O escopo de handlers é limpo quando uma boundary é remontada e quando o runtime encontra uma boundary desconectada durante a hidratação — é o caminho da navegação SPA. Se você esvaziar ou remover um container na mão, chame disposeBoundary(container) antes: sem isso os handlers antigos continuam recebendo broadcast até a próxima hidratação.",
      exampleTitle: "Exemplo completo",
      exampleText: "O botão emite um evento e o painel registrado recebe a mensagem. A página abaixo compõe os dois componentes dentro da mesma boundary interativa.",
    },
  },
  routing: {
    toc: [
      { id: "arquivos", title: "Rotas por arquivos" },
      { id: "dinamicas", title: "Rotas dinâmicas" },
      { id: "router", title: "useRouter" },
      { id: "navegacao", title: "Navegação" },
      { id: "404", title: "Página 404" },
    ],
    eyebrow: "Conceitos",
    title: "Roteamento",
    description: "As páginas ficam em src/pages. O nome e a pasta dos arquivos definem as rotas, e o runtime oferece navegação reativa no cliente.",
    files: {
      title: "Rotas por arquivos",
      description: "Não existe um arquivo central de rotas. O CI e o core descobrem os módulos de página a partir da estrutura.",
      text: "index.tsx representa o índice de cada pasta. Pastas comuns podem conter um índice próprio e páginas filhas.",
    },
    dynamic: {
      title: "Rotas dinâmicas",
      description: "Use colchetes no nome do arquivo. O valor capturado é entregue na prop params.",
      calloutTitle: "Quando o recurso não existe",
    },
    router: {
      title: "useRouter",
      description: "useRouter expõe getters reativos para a URL e métodos de navegação. Chame-o dentro de um componente client ou hydrate.",
      rows: [
        ["pathname()", "caminho atual"],
        ["query()", "parâmetros da query"],
        ["params()", "parâmetros da rota"],
        ["searchParams()", "URLSearchParams"],
        ["hash() / url()", "fragmento e URL completa"],
        ["push / replace", "navegar no histórico"],
        ["back / forward", "voltar e avançar"],
        ["refresh", "recarregar a página"],
      ],
    },
    navigation: {
      title: "Links e navegação",
      description: "O runtime intercepta links internos após a inicialização do roteador. A nova página é buscada no servidor e o conteúdo de #root é substituído.",
      items: [
        { title: "Link comum", text: "Use <a href=\"/sobre\">. O roteador cuida da navegação quando ela é interna." },
        { title: "Navegação programática", text: "Use router.push(\"/blog/post\") ou router.replace(\"/login\") em eventos." },
        { title: "Fallback", text: "Se a resposta não puder ser aplicada, o runtime faz uma navegação real." },
      ],
    },
    notFound: {
      title: "Página 404 personalizada",
      description: "Crie src/pages/404.tsx. Ela é uma página de erro, não uma rota normal acessada em /404.",
      example: `export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center p-6">
      <div className="text-center">
        <p className="font-mono text-sm text-leaf">HTTP 404</p>
        <h1 className="mt-3 text-4xl font-bold text-lime">
          This page does not exist.
        </h1>
        <a href="/" className="mt-6 inline-block rounded-xl bg-forest px-5 py-3 text-sm font-bold text-lime">
          Back home
        </a>
      </div>
    </main>
  );
}`,
      text: "Prefira redirect quando a intenção for enviar o visitante a outra URL. Ele retorna um descritor de redirect compatível com SSR.",
      next: "Próximo: Server Actions",
      api: "Ver API do roteador",
    },
  },
  serverActions: {
    toc: [
      { id: "definir", title: "Definir actions" },
      { id: "chamar", title: "Chamar do cliente" },
      { id: "rpc", title: "Como funciona o RPC" },
      { id: "seguranca", title: "Segurança" },
      { id: "demonstracao", title: "Demonstração" },
    ],
    eyebrow: "Conceitos",
    title: "Server Actions",
    description: "Chame lógica de backend como uma função TypeScript. A implementação permanece no servidor; o cliente recebe um proxy que faz RPC.",
    define: {
      title: "Defina a ação no servidor",
      description: "Existem duas formas: colocar o módulo em uma pasta actions ou usar a diretiva “server” no topo de qualquer arquivo.",
      folder: "Por convenção de pasta",
      directive: "Por diretiva",
      calloutTitle: "Prefira “server” no código de aplicação",
      calloutText: "A diretiva deixa o contexto explícito. O alias legado “use server” ainda é reconhecido, mas não é a convenção atual.",
    },
    call: {
      title: "Importe e chame como uma função",
      description: "Um componente hydrate ou client importa a action normalmente. O build substitui o módulo por um proxy no bundle do navegador.",
      text: "A chamada é assíncrona e o retorno precisa ser serializável. O transporte aceita JSON, tipos binários e FormData.",
    },
    rpc: {
      title: "O que acontece por baixo",
      description: "Não existe mágica de execução no browser: existe uma fronteira de RPC explícita.",
      items: [
        { title: "1. Proxy", text: "O import da action vira uma chamada a callServerAction no cliente." },
        { title: "2. Requisição", text: "O runtime envia os argumentos para /_action e aguarda a resposta." },
        { title: "3. Execução", text: "O servidor localiza a implementação, executa e serializa o resultado." },
      ],
      calloutTitle: "Código de servidor não vai no bundle",
      calloutText: "Dependências Node-only e constantes privadas ficam no módulo do servidor. Inspecione o bundle se quiser validar essa fronteira.",
    },
    security: {
      title: "Segurança não é automática",
      description: "Server Actions reduzem código repetido, mas não substituem validação, autenticação nem autorização.",
      items: [
        "Valide todos os argumentos no servidor, mesmo que o formulário já tenha validação no browser.",
        "Verifique sessão e permissões dentro de cada ação sensível.",
        "Nunca retorne segredos, stacks detalhados ou dados além do necessário.",
        "Trate limites de requisição e abuse nas camadas de deploy.",
        "Use FormData quando fizer upload; o runtime preserva arquivos e campos.",
      ],
    },
    demo: {
      title: "Experimente uma action real",
      description: "Esta demonstração chama src/actions/docs.ts. O resultado inclui a versão do Node e um requestId gerados no servidor.",
    },
    api: "Consultar a API",
    back: "Voltar à instalação",
  },
  extensions: {
    toc: [
      { id: "pacotes", title: "Pacotes" },
      { id: "components", title: "Components" },
      { id: "reveal", title: "Reveal" },
      { id: "auth", title: "Auth" },
      { id: "security", title: "Security" },
      { id: "i18n", title: "i18n" },
      { id: "lucide", title: "Lucide animados" },
    ],
    eyebrow: "Extensões",
    title: "Extensões",
    description: "Os pacotes oficiais da pasta extension/ do monorepo: componentes, autenticação, segurança, traduções e ícones animados.",
    packages: [
      ["@adaptive-js/components", "extension/components", "RecyclerView, SkeletonLoader, Reveal e carregamento de imagens."],
      ["@adaptive-js/extension-auth", "extension/auth", "Autenticação e sessões server-first, CSRF e estado de auth no cliente."],
      ["@adaptive-js/extension-security", "extension/security", "Headers de segurança, CSP, rate limiting e guards de ações."],
      ["@adaptive-js/extension-i18n", "extension/i18n", "Traduções reativas, fallback por chave, interpolação e loader server-side."],
      ["@adaptive-js/extension-lucide-animation-icons", "extension/lucide-animation-icons", "Ícones no estilo Lucide com animações WAAPI."],
    ],
    packageSection: {
      title: "Pacotes do monorepo",
      description: "Estas libs vivem em extension/ e ainda são usadas localmente. O caminho file: abaixo considera um aplicativo criado em examples/.",
      package: "Pacote",
      responsibility: "Local e responsabilidade",
      calloutTitle: "Uso local",
      calloutText: "Rode npm install na raiz para construir e vincular os workspaces. A documentação não assume que os pacotes já estejam publicados no npm.",
    },
    componentsApi: [
      ["RecyclerView<T>", "Lista virtualizada com altura fixa, overscan, reciclagem de slots e eventos de borda."],
      ["SkeletonLoader", "Placeholders text, circular, rectangular, rounded e card com props reativas."],
      ["Reveal", "Alternância de ramos com chaves estáveis e montagem/desmontagem real."],
      ["ImageLoadingChunkProgress", "Carregamento incremental com skeleton, progresso e feedback de erro."],
    ],
    components: {
      description: "Primitivas de interface para listas virtuais, estados de carregamento, imagens e UI condicional.",
      text: "Importe o pacote por @adaptive-js/components. Ele não faz parte do runtime principal @adaptive-js/web.",
      revealText: "Reveal alterna ramos com chaves estáveis. Enquanto a condição permanece no mesmo estado, o ramo ativo não é remontado; quando o estado muda, o runtime monta ou remove o ramo de verdade.",
      revealItems: [
        "when aceita um booleano ou uma função que devolve booleano.",
        "Reveal.If e Reveal.Else definem os dois ramos. Sem marcadores, os filhos são o ramo positivo e fallback é o negativo.",
        "As chaves on e off evitam remontagem quando o sinal muda mas o ramo continua o mesmo.",
        "Ao alternar o ramo, init executa a montagem e o cleanup do componente removido. Não existe keep-alive.",
      ],
    },
    authApi: [
      ["createAuth(options)", "Cria a instância server-first; csrf.allowedOrigins é obrigatório."],
      ["auth.action(...)", "Protege Server Actions com sessão, CSRF e roles opcionais."],
      ["auth.protectPage(...)", "Protege páginas SSR e configura 401, 403, 404 ou redirect."],
      ["createMemoryAuthAdapter()", "Adapter de desenvolvimento e testes; não use em produção."],
      ["createAuthClient()", "Cria AuthProvider e useAuth para estado reativo no cliente."],
    ],
    auth: {
      description: "Autenticação server-first com sessões, cookies, CSRF, rate limit e proteção de páginas e Server Actions.",
      calloutTitle: "Autoridade no servidor",
      calloutText: "O estado de useAuth() é apenas apresentacional. O servidor continua revalidando sessão, CSRF e permissões em cada requisição.",
      memoryText: "O subcaminho /memory-adapter perde os dados ao reiniciar o processo e é destinado somente a desenvolvimento e testes.",
    },
    securityApi: [
      ["createSecurity(options?)", "Cria uma instância com padrões seguros e validação fail-closed."],
      ["security.applyHeaders(...)", "Aplica CSP, frameguard, HSTS, Permissions-Policy e outros headers."],
      ["security.rateLimit(...)", "Avalia o limite global e retorna ou lança SecurityError 429."],
      ["security.protectAction(...)", "Aplica rate limit e validação de origem para /_action."],
      ["security.generateNonce()", "Gera o nonce usado pelo CSP e pelos scripts inline."],
    ],
    security: {
      description: "Proteções de resposta e requisição com defaults seguros: CSP, headers, nonce, rate limiting e guard para ações.",
      exports: "O pacote também exporta buildCspHeader, buildHstsHeader, buildFrameguardHeader, buildPermissionsPolicyHeader e MemoryRateLimitStorage.",
      calloutTitle: "Integração com adapter",
      calloutText: "A aplicação automática de headers depende do adapter ou handler usado. O README do pacote cita @adaptive-js/adapter-nitro, mas esse pacote não existe neste checkout; valide a integração antes de usar esse caminho.",
    },
    i18nApi: [
      ["createI18n(config)", "Cria o Provider e o hook useI18n para um conjunto de mensagens."],
      ["I18nProvider", "Disponibiliza locale, fallback, mensagens e setLocale; as props aceitam valores ou thunks."],
      ["useI18n()", "Lê o contexto de traduções dentro do Provider."],
      ["t(key, params?)", "Resolve a chave, interpola {param} e usa o fallback quando necessário."],
      ["setLocale(next)", "Atualiza o locale por valor ou por função de atualização."],
      ["defineMessages(messages)", "Preserve a tipagem do dicionário de mensagens."],
      ["loadProjectLanguages(options?)", "Carrega JSONs de language/ no servidor para montar o dicionário de mensagens."],
    ],
    i18n: {
      description: "Traduções tipadas com locale reativo, fallback por chave, interpolação de parâmetros e carregamento de JSONs no servidor.",
      items: [
        "Chame t() dentro de um thunk, como {() => i18n.t(\"greeting\")}, para atualizar o texto quando o locale mudar.",
        "O fallback é resolvido por chave: se a tradução não existir no idioma ativo, o pacote procura a mesma chave no idioma de fallback.",
        "Parâmetros como {name} e {count} são interpolados; valores ausentes viram texto vazio.",
        "Mensagens devem ser strings ou objetos aninhados serializáveis; funções não sobrevivem à serialização das boundaries.",
        "Locales como pt_BR e pt-BR são normalizados para pt-br, inclusive nas chaves do dicionário.",
        "I18nProvider e useI18n precisam estar na mesma boundary. Para SSR, resolva o locale no request e defina <html lang> antes da hidratação.",
        "Depois da hidratação, o Provider sincroniza document.documentElement.lang no navegador.",
      ],
      loaderTitle: "Carregar traduções de arquivos",
      loaderText: "O subcaminho /loader aceita pastas como language/pt-br/common.json ou arquivos como language/pt-br.json. Cada arquivo vira um namespace: common.json expõe chaves como common.greeting, enquanto index.json na raiz do locale é mesclado na raiz. O loader normaliza locales, ordena os arquivos e rejeita caminhos inseguros, chaves de protótipo e conflitos de mensagens. Passe as mensagens carregadas para a prop messages do I18nProvider na boundary hidratada.",
      loaderCalloutTitle: "Loader server-only",
      loaderCalloutText: "O loader usa node:fs e deve permanecer em um módulo “server”. Não importe @adaptive-js/extension-i18n/loader dentro de um componente “hydrate” ou “client”.",
    },
    lucide: {
      description: "Ícones SVG no estilo Lucide com animações pela Web Animations API e controle por hover ou handle.",
      items: [
        "size, duration, strokeWidth e animateOnHover controlam a apresentação.",
        "iconRef recebe um handle com startAnimation() e stopAnimation().",
        "Os ícones são componentes TSX de @adaptive-js/extension-lucide-animation-icons, como BellIcon, ArrowRightIcon e SparklesIcon.",
      ],
      gallery: "Abrir galeria de ícones",
      back: "Voltar à reatividade",
      api: "Consultar a API",
    },
    api: "API",
    descriptionLabel: "Descrição",
  },
  iconsPage: {
    toc: [
      { id: "galeria", title: "Galeria" },
      { id: "uso", title: "Como usar" },
    ],
    eyebrow: "Extensões",
    title: "Ícones Lucide animados",
    description: "Galeria interativa dos ícones de @adaptive-js/extension-lucide-animation-icons, com busca, controle de tamanho, duração e cores.",
    calloutTitle: "Pacote local",
    calloutText: "Use a dependência file:../../extension/lucide-animation-icons em um aplicativo dentro de examples/. A galeria abaixo descobre os exports do próprio pacote, sem manter uma lista manual.",
    gallery: {
      title: "Galeria de ícones",
      description: "Filtre pelo nome exportado, ajuste a apresentação e passe o mouse sobre um ícone para ver a animação.",
    },
    usage: {
      title: "Como usar",
      description: "Importe o ícone como um componente TSX normal. As props de animação são opcionais e o comportamento padrão anima no hover.",
      text: "Para controlar a animação programaticamente, passe um ref em iconRef. O handle expõe startAnimation() e stopAnimation().",
      items: [
        "size aceita um número ou um getter reativo.",
        "duration define a duração base da animação.",
        "strokeWidth ajusta a espessura do traço.",
        "animateOnHover ativa ou desativa o comportamento padrão.",
        "color aceita uma string ou um getter, conforme o ícone.",
      ],
    },
    packageDocs: "Ver documentação do pacote",
    api: "Consultar a API",
  },
  api: {
    toc: [
      { id: "runtime", title: "Runtime web" },
      { id: "roteador", title: "Roteador" },
      { id: "pacotes", title: "Pacotes" },
      { id: "ferramentas", title: "CI e configuração" },
      { id: "metadados", title: "Metadados e SEO" },
    ],
    eyebrow: "Referência",
    title: "API",
    description: "Referência das principais APIs disponíveis neste checkout. O projeto é experimental: algumas áreas ainda estão em refinamento.",
    apiLabel: "API",
    descriptionLabel: "Descrição",
    packageLabel: "Pacote",
    responsibilityLabel: "Local e responsabilidade",
    importCalloutTitle: "Importação principal",
    importCalloutText: "As APIs de interface são exportadas de @adaptive-js/web. Use jsxImportSource: “@adaptive-js/web” no tsconfig para que o TSX encontre o runtime correto.",
    runtimeApi: [
      ["signal(initial)", "Signal local com getter e setter."],
      ["rootSignal(initial)", "Signal no escopo de módulo."],
      ["ref(initial?)", "Caixa mutável em .current, sem reatividade."],
      ["memo(compute, deps?)", "Valor derivado que acompanha sinais."],
      ["store(objeto)", "Um signal para cada propriedade."],
      ["rootStore(objeto)", "Store no escopo de módulo."],
      ["batch(fn)", "Agrupa escritas e flush dos efeitos."],
      ["events(fn, deps?)", "Efeito reativo; não roda no SSR."],
      ["layoutEvents(fn, deps?)", "Efeito reativo na fase de layout."],
      ["init(fn)", "Ciclo de aparecimento; retorne cleanup."],
      ["createHandler(nome, fn)", "Registra callback no escopo interativo atual."],
      ["useHandler(nome)", "Faz broadcast do payload para os registros."],
      ["untrack(fn)", "Lê sinais sem criar dependência."],
      ["isSSR()", "Indica se a execução está no servidor."],
      ["redirect(url, status?)", "Retorna um descritor de redirect SSR-safe."],
    ],
    runtime: {
      title: "Runtime web",
      description: "Estado, efeitos, ciclo de vida e comunicação entre componentes.",
    },
    routerApi: [
      ["pathname()", "Caminho atual."],
      ["query()", "Parâmetros de consulta como objeto."],
      ["params()", "Parâmetros capturados pela rota."],
      ["searchParams()", "Instância de URLSearchParams."],
      ["hash()", "Fragmento depois de #."],
      ["url()", "Caminho, query e hash."],
      ["push(href, options?)", "Navega adicionando ao histórico."],
      ["replace(href, options?)", "Substitui a entrada atual."],
      ["back() / forward()", "Navega no histórico."],
      ["refresh()", "Recarrega a página."],
      ["prefetch(href)", "Hook reservado no runtime atual."],
      ["init()", "Inicializa listeners e navegação."],
    ],
    router: {
      title: "Roteador",
      description: "useRouter retorna esses getters e métodos. Os getters são reativos quando lidos dentro de um limite reativo.",
    },
    packages: [
      ["@adaptive-js/web", "Runtime web, hidratação e reatividade."],
      ["@adaptive-js/core", "SSR, roteamento e primitivas do framework."],
      ["@adaptive-js/jsx", "Runtime JSX e superfície de tipos TSX."],
      ["@adaptive-js/shared", "Tipos e helpers compartilhados."],
      ["@adaptive-js/ssr", "Suporte compartilhado de renderização."],
      ["@adaptive-js/runtime", "Helpers de runtime entre pacotes."],
      ["@adaptive-js/ci", "Build, desenvolvimento e transformador @thunk."],
      ["@adaptive-js/adapter", "Adapters de deploy (Node, Vercel, Netlify, Cloudflare…) e plugins de build."],
      ["@adaptive-js/create-adaptive-app", "Scaffold local com Tailwind 4."],
      ["@adaptive-js/devtools", "Diagnósticos de desenvolvimento."],
      ["@adaptive-js/components", "Primitivas de interface, virtualização e Reveal."],
      ["@adaptive-js/extension-auth", "Autenticação."],
      ["@adaptive-js/extension-security", "Headers e proteções de requisição."],
      ["@adaptive-js/extension-i18n", "Traduções reativas, fallback e loader server-side."],
      ["@adaptive-js/extension-lucide-animation-icons", "Ícones animados."],
    ],
    packagesSection: {
      title: "Pacotes do monorepo",
      description: "A lista abaixo reflete os pacotes presentes neste repositório, não uma lista de publicação no npm.",
    },
    tools: {
      title: "CI e configuração",
      description: "@adaptive-js/ci oferece os comandos dev e build, compilação TSX, Tailwind, live reload e o transformador opcional @thunk.",
      dev: "Build de desenvolvimento, servidor e recarga ao vivo.",
      build: "Gera dist/server e dist/client com assets processados.",
      calloutTitle: "Estado dos comandos de produção",
      calloutText: "Neste checkout, preview e start ainda estão marcados como TODO no CLI. Para validar o projeto, use dev e build.",
      transform: "O transformador @thunk é opt-in por componente e roda no servidor e no cliente. Anote uma declaração com // @thunk ou JSDoc @thunk; não há configuração global adicional.",
      config: "O arquivo adaptive.config.ts ou adaptive.config.mjs pode configurar externals do cliente.",
      setup: "Configurar meu projeto",
      home: "Voltar à visão geral",
    },
    metadata: {
      title: "Metadados de página (SEO e Open Graph)",
      description: "Cada página em src/pages pode exportar generateMetadata ou um objeto metadata. O AdaptiveJS chama isso no servidor e injeta as tags no <head> pela marca <!--adaptive-head-->.",
      code: "// src/pages/index.tsx\nimport type { AdaptiveMetadata, AdaptiveMetadataContext } from \"@adaptive-js/shared\";\n\nexport function generateMetadata({\n  url,\n  pathname,\n  params,\n  query,\n}: AdaptiveMetadataContext): AdaptiveMetadata {\n  const lang = String(query.lang ?? query.locale ?? \"\").toLowerCase();\n  const copy = lang.startsWith(\"en\") ? EN : PT_BR;\n\n  const origin = process.env.SITE_URL ?? new URL(url).origin;\n  const image = `${origin}/og-image.png`;\n\n  return {\n    title: copy.title,\n    description: copy.description,\n    image,\n    canonical: `${origin}${pathname}`,\n    siteName: \"My App\",\n    locale: lang.startsWith(\"en\") ? \"en_US\" : \"pt_BR\",\n    type: \"website\",\n    openGraph: {\n      title: copy.title,\n      description: copy.description,\n      image,\n      url: `${origin}${pathname}`,\n      siteName: \"My App\",\n      locale: lang.startsWith(\"en\") ? \"en_US\" : \"pt_BR\",\n      type: \"website\",\n    },\n    twitter: {\n      card: \"summary_large_image\",\n      title: copy.title,\n      description: copy.description,\n      image,\n    },\n  };",
      context: [
        ["url", "URL completa da requisição (ex.: https://example.com/page?lang=en)"],
        ["pathname", "Caminho da rota (ex.: /page)"],
        ["params", "Parâmetros capturados pela rota (ex.: { slug: 'post-1' })"],
        ["query", "Query string (ex.: { lang: 'en' })"],
      ],
      fields: [
        ["title", "Título da página — aparece no <title> e no og:title"],
        ["description", "Descrição — aparece no meta description e no og:description"],
        ["image", "Imagem de compartilhamento (og:image e twitter:image)"],
        ["url / canonical", "URL canônica para SEO"],
        ["siteName", "Nome do site (og:site_name)"],
        ["locale", "Idioma e região (ex.: pt_BR, en_US)"],
        ["type", "Tipo de conteúdo (website, article, etc.)"],
        ["openGraph", "Objeto para sobrescrever campos do Open Graph"],
        ["twitter", "Objeto para sobrescrever campos do Twitter Card"],
        ["themeColor", "Cor do tema (meta theme-color)"],
        ["robots", "Diretivas robots (ex.: noindex, nofollow)"],
        ["keywords", "Palavras-chave separadas por vírgula"],
      ],
      html: "O index.html só precisa da marca <!--adaptive-head-->. O dev server e os adapters (Nitro, etc.) injetam as tags geradas por generateMetadata. Não é preciso definir title ou meta description estáticos.",
      calloutTitle: "Dica",
      callout: "Use SITE_URL no .env para gerar URLs absolutas em produção. O contexto inclui query e params, o que permite localizar e canonicalizar por requisição.",
    },
  },
  notFound: {
    title: "Este caminho não existe.",
    description: "A página pode ter mudado ou o endereço está incorreto. Volte ao início para continuar lendo a documentação.",
    home: "Voltar ao início",
    api: "Abrir a API",
  },
  demos: {
    counter: {
      title: "Demonstração reativa",
      current: "Valor atual",
      double: "dobro",
      clicks: "Cliques:",
      batch: "atualização em lote com batch()",
      decrement: "Diminuir",
      increment: "Incrementar",
      reset: "Reset",
      step: "Passo",
    },
    directive: {
      server: {
        label: "Servidor",
        eyebrow: "Backend privado",
        description: "Executa no Node. Acesso a banco, variáveis de ambiente e segredos sem enviar implementação ao browser.",
        code: `"server";\n\nexport async function getDados() {\n  return consultarBanco();\n}`,
        timing: "SSR · RPC",
      },
      hydrate: {
        label: "Hidratar",
        eyebrow: "HTML primeiro",
        description: "O servidor entrega a interface pronta. O cliente encontra os nós e conecta eventos, refs e bindings.",
        code: `"hydrate";\n\nconst [n, setN] = signal(0);\n\n<button onClick={() => setN(n() + 1)}>\n  {() => n()}\n</button>`,
        timing: "SSR + cliente",
      },
      client: {
        label: "Cliente",
        eyebrow: "Ilha no browser",
        description: "A árvore é construída no navegador. Útil para editores, mapas e widgets que dependem do DOM local.",
        code: `"client";\n\nexport default function Mapa() {\n  return <CanvasInterativo />;\n}`,
        timing: "Só cliente",
      },
    },
    playground: {
      title: "Playground de estado",
      updates: "atualizações",
      decrement: "Diminuir quantidade",
      increment: "Aumentar quantidade",
      subtotal: "subtotal",
      discount: "desconto",
      total: "total",
      apply: "Aplicar 10%",
      remove: "Remover cupom",
      name: "Nome",
      email: "E-mail",
      preview: "Prévia:",
      guest: "Visitante",
      enterEmail: "informe um e-mail",
    },
    action: {
      title: "Chamada real para o servidor",
      run: "Executar action",
      running: "Executando…",
      error: "Não foi possível executar a action. Tente novamente.",
      idle: "O resultado abaixo é produzido no servidor e trafega como JSON até esta ilha hidratada.",
      runtime: "server action local",
    },
    handler: {
      title: "Callbacks em ação",
      boundaries: "boundaries · receptores",
      sender: "Componente emissor",
      payload: "Payload da mensagem",
      messagePlaceholder: "Digite uma mensagem",
      defaultMessage: "Documento salvo",
      emit: "Emitir callback",
      noPayload: "Enviar sem payload",
      primaryPanel: "Painel principal",
      secondaryPanel: "Painel secundário",
      waiting: "Aguardando um evento",
      notification: "Nova notificação",
      received: "recebeu",
      registered: "registrado",
      events: "Eventos recebidos:",
      explanation: "O emissor não conhece os painéis. O nome docs-callback-demo conecta todos os registros montados, cada um em sua própria boundary.",
    },
    lucide: {
      search: "Buscar ícone",
      searchPlaceholder: "Ex.: Bell, Arrow, User...",
      size: "Tamanho:",
      duration: "Duração:",
      randomColors: "Cores variáveis ativadas",
      defaultColor: "Usar cor padrão",
      showing: "Mostrando",
      of: "de",
      icons: "ícones",
      hover: "Passe o mouse para animar.",
      empty: "Nenhum ícone encontrado",
      emptyHint: "Tente outro termo para",
    },
    i18nDemo: {
      title: "i18n em ação",
      activeLanguage: "Idioma ativo",
      reactiveTranslation: "Tradução reativa",
      fallback: "Fallback",
      decrement: "Diminuir quantidade",
      increment: "Aumentar quantidade",
      explanation: "Trocar o locale atualiza os thunks e sincroniza document.documentElement.lang. A interpolação usa {param}.",
    },
  },
};

export type DocsContent = typeof ptBR;

const en: DocsContent = {
  navigation: [
    {
      label: "Getting started",
      items: [
        { title: "Overview", path: "/docs", description: "What AdaptiveJS is and which problems it solves." },
        { title: "Local installation", path: "/instalacao", description: "Create a project with create-adaptive-app, local packages and Tailwind 4." },
      ],
    },
    {
      label: "Concepts",
      items: [
        { title: "Fundamentals", path: "/fundamentos", description: "server, hydrate and client directives and DOM-first hydration." },
        { title: "Reactivity", path: "/reatividade", description: "Signals, thunks, @thunk, memos, stores, effects and callbacks." },
        { title: "Routing", path: "/roteamento", description: "File-based routes, parameters and client navigation." },
        { title: "Server Actions", path: "/server-actions", description: "Call backend logic like a TypeScript function." },
      ],
    },
    {
      label: "Extensions",
      items: [
        { title: "Components", path: "/extensoes#components", description: "Virtual lists, skeletons, Reveal and images." },
        { title: "Auth", path: "/extensoes#auth", description: "Sessions, CSRF and protection for pages and actions." },
        { title: "Security", path: "/extensoes#security", description: "Headers, CSP, rate limiting and guards." },
        { title: "i18n", path: "/extensoes#i18n", description: "Reactive translations, fallback, interpolation and server-side loader." },
        { title: "Icons", path: "/icones", description: "Lucide icon gallery with search and animations." },
      ],
    },
    {
      label: "Reference",
      items: [
        { title: "API", path: "/api", description: "Reference for the main runtime and router APIs." },
        { title: "Metadata", path: "/api#metadados", description: "generateMetadata, Open Graph, Twitter Card and canonical." },
      ],
    },
  ],
  search: [
    { title: "Overview", description: "SSR, DOM-first and fine-grained reactivity", path: "/docs", section: "Getting started" },
    { title: "Local installation", description: "Scaffold, workspace, file dependencies and your first project", path: "/instalacao", section: "Getting started" },
    { title: "create-adaptive-app", description: "Generate a local app with Tailwind 4 and a hydrated counter", path: "/instalacao#projeto", section: "Getting started" },
    { title: "Tailwind 4", description: "Configure global CSS without extra configuration files", path: "/instalacao#tailwind", section: "Getting started" },
    { title: "Build and deploy by preset", description: "node-server, vercel, netlify, cloudflare, bun, deno, lambda and azure", path: "/instalacao#presets", section: "Getting started" },
    { title: "server directive", description: "Keep databases and secrets on the server", path: "/fundamentos#server", section: "Concepts" },
    { title: "hydrate directive", description: "Render on the server and add interactivity to the DOM", path: "/fundamentos#hydrate", section: "Concepts" },
    { title: "client directive", description: "Build an entire island in the browser", path: "/fundamentos#client", section: "Concepts" },
    { title: "DOM-first hydration", description: "Events, refs and bindings over existing HTML", path: "/fundamentos#hidratacao", section: "Concepts" },
    { title: "Directives, layers and islands", description: "Server, hydrate and client nested, each island with its own boundary", path: "/fundamentos#camadas", section: "Concepts" },
    { title: "Why three modes", description: "Server, hydrate and client explicit in the architecture", path: "/fundamentos#modelo", section: "Concepts" },
    { title: "How children behave", description: "Boundary inheritance and client or server children", path: "/fundamentos#combinacoes", section: "Concepts" },
    { title: "Practical directive rule", description: "When to use server, hydrate and client", path: "/fundamentos#regra", section: "Concepts" },
    { title: "signal", description: "Create local state with a getter and setter", path: "/reatividade#signal", section: "Concepts" },
    { title: "memo", description: "Derive values and track signals automatically", path: "/reatividade#memo", section: "Concepts" },
    { title: "store", description: "Turn an object into multiple signals", path: "/reatividade#store", section: "Concepts" },
    { title: "events and init", description: "Reactive effects and lifecycle", path: "/reatividade#efeitos", section: "Concepts" },
    { title: "Reactive thunks", description: "Use () => value in text, lists and conditionals", path: "/reatividade#thunks", section: "Concepts" },
    { title: "Where reactivity activates", description: "Pass the getter, not the value, to keep tracking", path: "/reatividade#rastreamento", section: "Concepts" },
    { title: "Reactive props", description: "Forward thunks to the final DOM without resolving early", path: "/reatividade#props", section: "Concepts" },
    { title: "@adaptive-js/components", description: "RecyclerView, SkeletonLoader, Reveal and images", path: "/extensoes#components", section: "Extensions" },
    { title: "@adaptive-js/extension-auth", description: "Server-first authentication, sessions and CSRF", path: "/extensoes#auth", section: "Extensions" },
    { title: "@adaptive-js/extension-security", description: "Headers, CSP, rate limiting and guards", path: "/extensoes#security", section: "Extensions" },
    { title: "@adaptive-js/extension-i18n", description: "Reactive translations, per-key fallback, interpolation and loader", path: "/extensoes#i18n", section: "Extensions" },
    { title: "Animated Lucide icons", description: "Complete gallery with search, size, duration and colors", path: "/icones", section: "Extensions" },
    { title: "@thunk opt-in", description: "Turn JSX expressions into reactive boundaries with an annotation", path: "/reatividade#thunk-transform", section: "Concepts" },
    { title: "Conditional UI: Reveal", description: "Switch branches with stable keys and no unnecessary remounting", path: "/extensoes#reveal", section: "Extensions" },
    { title: "Callbacks between components", description: "createHandler and useHandler with broadcast communication", path: "/reatividade#handlers", section: "Concepts" },
    { title: "File-based routes", description: "src/pages/index.tsx becomes the root route", path: "/roteamento#arquivos", section: "Concepts" },
    { title: "Dynamic routes", description: "Use [slug].tsx and receive params", path: "/roteamento#dinamicas", section: "Concepts" },
    { title: "useRouter", description: "Reactive navigation and URL reading", path: "/roteamento#router", section: "Concepts" },
    { title: "Server Actions", description: "Async functions replaced by RPC proxies", path: "/server-actions", section: "Concepts" },
    { title: "Action security", description: "Validation, authorization and code that never reaches the browser", path: "/server-actions#seguranca", section: "Concepts" },
    { title: "Runtime API", description: "State, effects, handlers and utilities", path: "/api#runtime", section: "Reference" },
    { title: "Router API", description: "pathname, query, params, push, replace and refresh", path: "/api#roteador", section: "Reference" },
    { title: "Monorepo packages", description: "core, web, jsx, ci, runtime and extensions", path: "/api#pacotes", section: "Reference" },
    { title: "Page metadata", description: "generateMetadata, Open Graph, Twitter Card and canonical per route", path: "/api#metadados", section: "Reference" },
    { title: "generateMetadata", description: "Export page metadata and AdaptiveJS injects it into the head", path: "/api#metadados", section: "Reference" },
  ],
  home: {
    heroTitle: "The web starts on the server.",
    heroAccent: "And continues in the DOM.",
    heroDescription: "AdaptiveJS combines SSR, DOM-first hydration and fine-grained reactivity. You decide what stays on the server, what hydrates and what is born in the browser.",
    createProject: "Create a local project",
    understandModel: "Understand the model",
    counterCode: `"hydrate";

import { signal } from "@adaptive-js/web";

export default function Counter() {
  const [count, setCount] = signal(0);

  return (
    <button onClick={() => setCount(count() + 1)}>
      You clicked {() => count()} times
    </button>
  );
}`,
    domPreserved: "DOM · preserved",
    granularBinding: "binding · granular",
    stats: ["explicit directives", "global VDOM", "DOM as the source of truth"],
    architecture: {
      title: "One architecture, three contexts",
      description: "Instead of forcing the whole application into one model, AdaptiveJS chooses the right context for each part of the interface.",
      items: [
        { title: "Server", text: "Resolves data and renders TSX" },
        { title: "Real HTML", text: "Delivers the first paint" },
        { title: "Hydration", text: "Connects the existing DOM" },
      ],
    },
    included: {
      title: "What is included",
      description: "A small, explicit foundation for building server-rendered applications without hiding how the runtime works.",
      items: [
        { title: "DOM-first hydration", text: "Server HTML is not discarded. Events, refs and bindings connect to nodes that already exist." },
        { title: "Fine-grained reactivity", text: "Signals update text, attributes and reactive branches without rendering the whole component again." },
        { title: "File-based routes", text: "The src/pages structure defines URLs, including dynamic routes and a custom 404 page." },
        { title: "Server Actions", text: "Import server functions and call them like async code. The CI delivers an RPC proxy to the client." },
      ],
    },
    demo: {
      title: "See reactivity in action",
      description: "This counter is a real “hydrate” island: its initial value comes from SSR and each click updates only the reactive boundaries.",
    },
    local: {
      title: "Your first app in minutes",
      description: "Create a project and start building with SSR, TypeScript and Tailwind already configured.",
      steps: [
        { title: "Install the creator", text: "Add the official project creator to npm globally." },
        { title: "Create your project", text: "Run create-adaptive-app with the name you want for your app." },
        { title: "Start building", text: "Install dependencies and run the development server." },
      ],
      calloutTitle: "Everything is ready",
      calloutText: "The generated project includes an SSR page, an interactive island and Tailwind 4 configuration.",
    },
    cta: {
      pill: "Ready to start",
      title: "Create your first AdaptiveJS app.",
      description: "Use create-adaptive-app to generate a project that is ready for development.",
      button: "Open the guide",
    },
  },
  installation: {
    toc: [
      { id: "projeto", title: "Create a project" },
      { id: "arquivos", title: "Generated files" },
      { id: "tailwind", title: "Styles" },
      { id: "executar", title: "Run your app" },
      { id: "presets", title: "Build and deploy" },
    ],
    eyebrow: "Getting started",
    title: "Start with create-adaptive-app",
    description: "Install the project creator, scaffold your app and install its dependencies with npm.",
    project: {
      title: "Create an app with create-adaptive-app",
      description: "Install the project creator and scaffold your app. Choose any name for your project folder.",
      commands: `npm install -g @adaptive-js/create-adaptive-app
create-adaptive-app my-app`,
      text: "The command creates the my-app folder with the initial structure and dependencies you need to start building.",
      extensions: {
        title: "Optional extensions",
        text: "During creation the CLI lists the available extensions and asks which ones to install. Press Enter for none. In CI or non-interactive runs the question is skipped; use --ext or --no-ext.",
        commands: `# pick extensions without the menu
create-adaptive-app my-app --ext i18n,icons

# no extensions
create-adaptive-app my-app --no-ext`,
      },
    },
    files: {
      title: "See what the scaffold generates",
      description: "The base already includes an SSR page, a hydrated island, hydration markers and TypeScript configuration.",
      structureText: "Files in src/pages define routes: index.tsx maps to the home page, and subfolders organize additional paths. Use src/components for reusable components imported by pages.",
      dependencyText: "dependency.ts is the global client dependency entry: its contents are included across pages and can run global effects, such as setting a theme or initializing a library. It does not need the client directive or export {}.",
      envText: ".env holds local environment configuration; do not expose secrets to the client. package.json contains the dev, build and typecheck commands, while tsconfig.json configures TypeScript and automatic JSX.",
      shellText: "index.html is the base document. The server inserts rendered HTML into app-html; adaptive-head receives metadata, and hydration-script is the hydration entry point. Keep these markers in place for rendering to work.",
      counterText: "The counter demonstrates the current flow: server rendering, a “hydrate” boundary, a local signal and fine-grained DOM updates.",
    },
    tailwind: {
      title: "Tailwind 4 is configured",
      description: "Tailwind 4 is already integrated and ready to style your pages.",
      automatic: "automatic processing",
      text: "Edit the stylesheet to customize your app's appearance. Tailwind is ready to use.",
    },
    run: {
      title: "Install dependencies and run",
      description: "Install dependencies and start the local server.",
      commands: `cd my-app
npm install
npm run dev`,
      text: "Open the address printed in your terminal in a browser.",
      next: "Next: fundamentals",
      action: "Create a Server Action",
    },
    presets: {
      title: "Build and deploy by preset",
      description: "The preset chooses the runtime, the output folder and the packaging format. The application does not change: only the output does.",
      text: "Without --preset and without a platform variable, the command only builds the application. To produce a deploy-ready output, pass the preset or set ADAPTIVE_PRESET.",
      commands: `# Node.js
adaptive build . --preset node-server

# Vercel (Build Output API)
adaptive build . --preset vercel
vercel deploy --prebuilt

# Netlify Functions
adaptive build . --preset netlify

# Cloudflare Pages
adaptive build . --preset cloudflare-pages`,
      tableTitle: "Available presets",
      tableHead: ["preset", "runtime", "output"],
      table: [
        { preset: "node-server", runtime: "Node.js", output: ".adaptivejs/output/node-server" },
        { preset: "node-cluster", runtime: "Node.js (cluster)", output: ".adaptivejs/output/node-cluster" },
        { preset: "bun", runtime: "Bun", output: ".adaptivejs/output/bun" },
        { preset: "deno-server", runtime: "Deno", output: ".adaptivejs/output/deno-server" },
        { preset: "vercel", runtime: "Vercel Serverless", output: ".vercel/output" },
        { preset: "vercel-edge", runtime: "Vercel Edge", output: ".vercel/output" },
        { preset: "netlify", runtime: "Netlify Functions", output: ".adaptivejs/output/netlify" },
        { preset: "netlify-edge", runtime: "Netlify Edge (Deno)", output: ".adaptivejs/output/netlify-edge" },
        { preset: "cloudflare-pages", runtime: "Cloudflare Pages", output: ".adaptivejs/output/cloudflare-pages" },
        { preset: "cloudflare-module", runtime: "Cloudflare Workers", output: ".adaptivejs/output/cloudflare-module" },
        { preset: "aws-lambda", runtime: "AWS Lambda", output: ".adaptivejs/output/aws-lambda" },
        { preset: "azure-functions", runtime: "Azure Functions", output: ".adaptivejs/output/azure-functions" },
      ],
      detectTitle: "Automatic detection",
      detectText: "ADAPTIVE_PRESET, VERCEL, NETLIFY, CF_PAGES and AWS_LAMBDA_FUNCTION_NAME enable the matching preset when --preset is not passed.",
      notes: [
        "Vercel: the output must live in .vercel/output; publish with vercel deploy --prebuilt.",
        "Netlify: publish .adaptivejs/output/netlify and keep functions in .netlify/functions-internal.",
        "Cloudflare Pages: upload .adaptivejs/output/cloudflare-pages with wrangler pages deploy.",
      ],
    },
  },
  fundamentals: {
    toc: [
      { id: "modelo", title: "Why three modes" },
      { id: "camadas", title: "Directives, layers and islands" },
      { id: "server", title: "server" },
      { id: "hydrate", title: "hydrate" },
      { id: "client", title: "client" },
      { id: "hidratacao", title: "DOM-first hydration" },
      { id: "fronteiras", title: "Boundaries" },
      { id: "combinacoes", title: "How children behave" },
      { id: "regra", title: "Practical rule" },
    ],
    eyebrow: "Concepts",
    title: "Fundamentals",
    description: "AdaptiveJS does not assume one model for the entire application. Three directives make it explicit where each module runs and how it reaches the browser.",
    model: {
      title: "Why three modes",
      description: "The boundary between server, hydration and client is explicit from the first file. The goal is not to hide where each thing runs, but to make that choice part of the architecture.",
      paragraphs: [
        "In many frameworks the boundary stays implicit: starting is easy, but as the project grows it becomes hard to tell what runs on the server, what reuses HTML and what depends on the browser. AdaptiveJS trades that ambiguity for three readable directives.",
        "In practice, almost all UI falls into two paths: pure SSR and hydrate. The client mode exists for truly client-first cases, and the server mode was designed mainly for server code, actions and .ts files.",
      ],
    },
    directives: {
      title: "The three directives",
      description: "Place the directive as the first statement in the module. The CI recognizes it while transforming server and client code.",
    },
    server: {
      description: "Use it for logic that must remain in Node: database access, secrets, file reads, integrations and Server Actions.",
      text: "Modules in a folder named actions are also treated as Server Actions by convention. Outside that folder, put “server” at the top.",
    },
    hydrate: {
      description: "The characteristic AdaptiveJS path: the server renders real HTML and the client adds behavior without recreating the tree.",
      text: "The initial count value appears in the HTML. After hydration, the event and reactive thunk respond to clicks.",
    },
    client: {
      description: "Use it when the subtree must be born in the browser. The server may emit a marker or a pre-render, but final mounting happens on the client.",
      example: `"client";

export default function Editor() {
  return <div className="editor">Editor created in the browser</div>;
}`,
      text: "It is a good choice for widgets that depend on browser-only APIs or mount onto an empty container.",
    },
    hydration: {
      title: "DOM-first hydration",
      description: "The central idea is not just rendering on the server. It is preserving the DOM delivered by it.",
      items: [
        { title: "1. SSR", text: "The function renders TSX and produces HTML, markers and hydration instructions." },
        { title: "2. Delivery", text: "The browser receives visible content and a manifest of interactive boundaries." },
        { title: "3. Bindings", text: "The runtime finds nodes and connects events, refs, props and reactive ranges." },
      ],
      calloutTitle: "What does not happen",
      calloutText: "There is no second global render that throws away the HTML and rebuilds everything. The interactive subtree takes over the existing nodes.",
    },
    layers: {
      title: "Directives, layers and islands",
      description: "The three directives create explicit layers. The server delivers real HTML, hydrate reuses the DOM and client mounts in the browser — each island with its own boundary.",
      intro: "Think of the tree as nested boxes: the server delivers the outer box ready; inside it, a hydrate island reuses the DOM; and a client island, when present, is mounted from scratch in the browser.",
      diagramLabel: "Layer diagram: server contains hydrate, which contains client",
      diagramTitle: "How they nest",
      layers: [
        { title: "server", subtitle: "Node · HTML + manifest", text: "Renders the page, resolves data and delivers real HTML. Nothing here reruns in the browser." },
        { title: "hydrate", subtitle: "DOM-first island", text: "Reuses the server HTML and connects events, refs, props and thunks to existing nodes." },
        { title: "client", subtitle: "browser mount", text: "Born in the client. The server emits only the marker or container; the tree is created in the browser." },
      ],
      flowTitle: "The flow, step by step",
      steps: [
        { title: "Server renders", text: "The page resolves data and produces real HTML, with markers and the manifest of interactive islands." },
        { title: "Browser paints the HTML", text: "Content is visible before any JavaScript. There is no empty screen waiting for the bundle." },
        { title: "Hydration per island", text: "The runtime walks each boundary and connects events, refs, props and thunks to nodes that already exist." },
        { title: "Granular updates", text: "Once hydrated, each signal updates only the fragment that read the getter. The rest of the page does not rerender." },
      ],
      islandsTitle: "What “by islands” means",
      islandsText: "An island is an independent boundary. A page can have one large island, several small islands or none — static content keeps being served by the server.",
      islands: [
        { title: "One boundary per island", text: "Each “hydrate” starts its own limit. Children without a directive join the same limit." },
        { title: "Islands do not talk through the DOM", text: "To coordinate islands, use createHandler/useHandler or shared state, not manual events." },
        { title: "“client” breaks the limit", text: "A “client” child stops being a continuation of hydrate and mounts its own subtree." },
      ],
      calloutTitle: "The browser does not rebuild the page",
      calloutText: "Hydration by islands is not a second global render. The server HTML is preserved; only interactive regions are assumed and reconnected.",
    },
    boundaries: {
      title: "Compose boundaries without nesting hydrate",
      description: "A hydrate island is the root of a boundary. Components without a directive inside it participate in the same boundary.",
      example: `// page.tsx · server component
import Hidrate from "./hidrate";

export default function Page() {
  return (
    <main>
      <h1>Static content</h1>
      <Hidrate />
    </main>
  );
}`,
      items: [
        "Children without a directive render inline and hydrate with the parent boundary.",
        "A “client” child breaks the boundary and mounts separately.",
        "Avoid “hydrate” inside “hydrate”: manifest counters can diverge and force a fallback.",
        "Prefer one root boundary or several leaf boundaries.",
      ],
    },
    combinations: {
      title: "How children behave",
      description: "The parent mode influences the tree, but a child can declare another mode and change the behavior.",
      items: [
        { title: "Child without a directive", text: "Joins the parent's hydrated boundary. You do not need to repeat “hydrate” in every file." },
        { title: "“client” child", text: "Breaks the parent boundary and becomes its own client-first part, mounted separately." },
        { title: "“server” child", text: "Remains a static block inside the tree. It does not gain client behavior later." },
      ],
      text: "Prefer one large root boundary or several leaf boundaries. What you avoid is nesting “hydrate” inside “hydrate”.",
    },
    mixed: {
      title: "Static and interactive on the same page",
      description: "The page can remain a server component and declare islands only where needed.",
      example: `import Counter from "../components/counter";
import Editor from "../components/editor";

export default function Page() {
  return (
    <main>
      <header>
        <h1>AdaptiveJS</h1>
        <p>This text arrives ready from the server.</p>
      </header>
      <Counter />
      <Editor />
    </main>
  );
}`,
    },
    rule: {
      title: "Practical rule",
      description: "Remove ambiguity as early as possible: the directive should answer “where does this code run?” without guessing.",
      items: [
        "server → actions, loaders, databases, secrets and integrations.",
        "hydrate → SSR UI that must stay alive in the browser. It is the default for interfaces.",
        "client → canvas, rich editors, charts and widgets tied to browser APIs.",
      ],
      calloutTitle: "When in doubt",
      text: "When hydrate solves the problem well, it remains the most balanced choice. client is the exception for specific problems, not the default.",
    },
  },
  reactivity: {
    toc: [
      { id: "signal", title: "signal" },
      { id: "memo", title: "memo" },
      { id: "store", title: "store" },
      { id: "efeitos", title: "Effects and lifecycle" },
      { id: "thunks", title: "Reactive thunks" },
      { id: "rastreamento", title: "Where reactivity activates" },
      { id: "props", title: "Reactive props" },
      { id: "thunk-transform", title: "@thunk opt-in" },
      { id: "handlers", title: "Callbacks between components" },
    ],
    eyebrow: "Concepts",
    title: "Reactivity",
    description: "State is represented by getters and setters. The runtime tracks reads and updates only the reactive boundaries that depend on that signal.",
    signal: {
      title: "signal: local state",
      description: "signal returns a [getter, setter] tuple. The getter reads the value and registers a dependency; the setter accepts a value or an updater function.",
      text: "Use rootSignal for module state that does not belong to a component instance. createSignal is an alias available in the runtime.",
      inputTitle: "Text and input",
      inputText: "The input writes to the signal and the text reads through the thunk. SSR delivers the initial value and hydration keeps the same binding afterwards.",
      dynamicTitle: "Dynamic props",
      dynamicText: "aria-*, data-*, className, style and disabled accept thunks. The attribute is only rewritten when the signal read inside it changes.",
    },
    memo: {
      title: "memo: derived values",
      description: "memo tracks signals read during computation and recalculates only when those dependencies change.",
    },
    store: {
      title: "store: multiple signals",
      description: "store turns each object property into an independent signal. rootStore does the same at module scope.",
      text: "For mutable values without reactivity, use ref. The value lives in box.current and can be connected to an element through the ref prop.",
    },
    effects: {
      title: "Effects and lifecycle",
      description: "events creates a reactive effect; layoutEvents runs in the layout phase; init registers the component's appearance and removal lifecycle.",
      text: "events does not run during SSR. Use batch to group writes and flush effects once.",
      loopTitle: "Avoid self-subscription loops",
      loopText: "Reading the getter inside the effect just to compare before setting subscribes the effect to the signal it writes. Send the value directly: the setter already dedupes with Object.is.",
      loopBadTitle: "Can reschedule in a cascade",
      loopGoodTitle: "No self-read",
    },
    thunks: {
      title: "Thunks are reactive boundaries",
      description: "A direct read is evaluated during rendering. To let the runtime track changes, put the expression inside a function.",
      calloutTitle: "Practical rule",
      calloutText: "{count()} is static. {() => count()} is reactive. The same applies to text, lists, conditionals and dynamic attributes.",
      text: "This is the explicit, recommended form for complex expressions. The @thunk transform and callbacks between components are concepts documented below. Reveal belongs to @adaptive-js/components and is covered in Extensions.",
    },
    tracking: {
      title: "Where reactivity activates",
      description: "A signal does not make the whole tree reactive. The read must happen inside a live point: a thunk, a closure evaluated by the runtime or a region still being tracked.",
      paragraphs: [
        "When you pass selectedId() too early, the child receives only the value from that instant. The first render may be correct, but the live link to the signal is lost: the runtime no longer has a getter to track.",
        "That is what happened in the chat case: the click changed the state, but the virtualized list did not rebuild the selected item because the comparison used an already-resolved value.",
        "By passing selectedId instead of selectedId(), the child keeps the live function. When it calls props.selectedId() inside the reactive part of the list, the runtime records the read and knows exactly which region to rerun.",
      ],
      ruleTitle: "Rule",
      rule: "Pass the getter, not the value. Resolve the read as close as possible to the DOM that must change.",
      inactiveTitle: "Reactivity does not activate",
      activeTitle: "Reactivity activates",
    },
    props: {
      title: "Reactive props in components",
      description: "A prop can stay reactive as long as the function reaches the final element alive. The component may forward it; what it must not do is execute it too early.",
      goodTitle: "Forward the function",
      badTitle: "Execute early and lose the binding",
      text: "If the component calls prop() before the final DOM, the prop becomes a static value. SSR still renders the initial value, but hydration loses the chance to reconnect the getter.",
    },
    transform: {
      title: "@thunk: opt-in JSX transform",
      description: "Place // @thunk or a @thunk JSDoc immediately before a recognizable function or arrow function. There is no global flag: only the annotated component is transformed.",
      text: "During the build, @adaptive-js/ci applies the transform to both server transpilation and the client bundle. The annotation does not replace the “hydrate” or “client” directives; it only creates reactive boundaries.",
      involvedTitle: "Expressions involved",
      involved: [
        "Calls such as {count()}.",
        "Ternaries and && / || operators.",
        "Arrays and chains such as items().map(...).",
        "Dynamic props that contain calls.",
      ],
      preservedTitle: "Preserved expressions",
      preserved: [
        "Thunks already written as {() => ...}.",
        "on* handlers, ref and bind.",
        "Static literals such as text and numbers.",
        "Components without the @thunk annotation.",
      ],
      calloutTitle: "Heuristic, not a complete JSX parser",
      calloutText: "The transform scans the annotated body textually. For ambiguous expressions, very complex JSX or rules outside the list above, prefer writing the thunk explicitly.",
    },
    handlers: {
      title: "Callbacks between components",
      description: "createHandler registers a named callback in the current interactive component. useHandler returns an emitter that delivers the optional payload to every mounted registration with that name.",
      calloutTitle: "1:N across boundaries, one callback per name",
      calloutBroadcast: "A useHandler broadcasts to every callback registered with that name in different boundaries.",
      calloutScope: "Within one boundary, each name stores only one callback: repeating createHandler with the same id replaces the previous registration. Child components rendered in the same boundary also share that scope.",
      howTitle: "How to use it",
      how: [
        "Register and emit from “hydrate” or “client” components.",
        "Use a feature-specific name: emission is broadcast, not targeted.",
        "You can register multiple handlers in one component when their names differ, even reusing the same function.",
        "To update several parts of one interface, register the handler once and use signals to distribute changes.",
      ],
      restrictionsTitle: "Restrictions",
      restrictions: [
        "Without an active HandlerScope, createHandler is ignored with a browser warning.",
        "Do not call createHandler inside another handler; the runtime throws an error.",
        "The payload is optional and every registered receiver gets the same call.",
      ],
      updatesTitle: "One registration, multiple updates",
      updatesText: "You do not need to duplicate the handler to update several elements. One callback can modify multiple signals, and each reactive thunk updates only the part that depends on it.",
      cleanupTitle: "Handler cleanup",
      cleanupText: "The handler scope is cleared when a boundary remounts and when the runtime finds a disconnected boundary during hydration — that is the SPA navigation path. If you empty or remove a container by hand, call disposeBoundary(container) first; otherwise the old handlers keep receiving broadcasts until the next hydration.",
      exampleTitle: "Complete example",
      exampleText: "The button emits an event and the registered panel receives the message. The page below composes both components inside the same interactive boundary.",
    },
  },
  routing: {
    toc: [
      { id: "arquivos", title: "File-based routes" },
      { id: "dinamicas", title: "Dynamic routes" },
      { id: "router", title: "useRouter" },
      { id: "navegacao", title: "Navigation" },
      { id: "404", title: "404 page" },
    ],
    eyebrow: "Concepts",
    title: "Routing",
    description: "Pages live in src/pages. File and folder names define routes, and the runtime provides reactive client navigation.",
    files: {
      title: "File-based routes",
      description: "There is no central route file. The CI and core discover page modules from the structure.",
      text: "index.tsx represents the index of each folder. Regular folders can contain their own index and child pages.",
    },
    dynamic: {
      title: "Dynamic routes",
      description: "Use brackets in the file name. The captured value is delivered in the params prop.",
      calloutTitle: "When the resource does not exist",
    },
    router: {
      title: "useRouter",
      description: "useRouter exposes reactive URL getters and navigation methods. Call it inside a client or hydrate component.",
      rows: [
        ["pathname()", "current path"],
        ["query()", "query parameters"],
        ["params()", "route parameters"],
        ["searchParams()", "URLSearchParams"],
        ["hash() / url()", "fragment and full URL"],
        ["push / replace", "navigate through history"],
        ["back / forward", "go back and forward"],
        ["refresh", "reload the page"],
      ],
    },
    navigation: {
      title: "Links and navigation",
      description: "The runtime intercepts internal links after router initialization. The new page is fetched from the server and the contents of #root are replaced.",
      items: [
        { title: "Regular link", text: "Use <a href=\"/sobre\">. The router handles navigation when the link is internal." },
        { title: "Programmatic navigation", text: "Use router.push(\"/blog/post\") or router.replace(\"/login\") in events." },
        { title: "Fallback", text: "If the response cannot be applied, the runtime performs a real navigation." },
      ],
    },
    notFound: {
      title: "Custom 404 page",
      description: "Create src/pages/404.tsx. It is an error page, not a regular route accessed at /404.",
      example: `export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center p-6">
      <div className="text-center">
        <p className="font-mono text-sm text-leaf">HTTP 404</p>
        <h1 className="mt-3 text-4xl font-bold text-lime">
          This page does not exist.
        </h1>
        <a href="/" className="mt-6 inline-block rounded-xl bg-forest px-5 py-3 text-sm font-bold text-lime">
          Back home
        </a>
      </div>
    </main>
  );
}`,
      text: "Prefer redirect when the intent is to send the visitor to another URL. It returns an SSR-compatible redirect descriptor.",
      next: "Next: Server Actions",
      api: "View router API",
    },
  },
  serverActions: {
    toc: [
      { id: "definir", title: "Define actions" },
      { id: "chamar", title: "Call from the client" },
      { id: "rpc", title: "How RPC works" },
      { id: "seguranca", title: "Security" },
      { id: "demonstracao", title: "Demo" },
    ],
    eyebrow: "Concepts",
    title: "Server Actions",
    description: "Call backend logic like a TypeScript function. The implementation stays on the server; the client receives a proxy that performs RPC.",
    define: {
      title: "Define the action on the server",
      description: "There are two options: put the module in an actions folder or use the “server” directive at the top of any file.",
      folder: "By folder convention",
      directive: "By directive",
      calloutTitle: "Prefer “server” in application code",
      calloutText: "The directive makes the context explicit. The legacy “use server” alias is still recognized, but it is not the current convention.",
    },
    call: {
      title: "Import and call it like a function",
      description: "A hydrate or client component imports the action normally. The build replaces the module with a proxy in the browser bundle.",
      text: "The call is asynchronous and its return value must be serializable. The transport accepts JSON, binary types and FormData.",
    },
    rpc: {
      title: "What happens underneath",
      description: "There is no magic execution in the browser: there is an explicit RPC boundary.",
      items: [
        { title: "1. Proxy", text: "The action import becomes a callServerAction call on the client." },
        { title: "2. Request", text: "The runtime sends arguments to /_action and waits for the response." },
        { title: "3. Execution", text: "The server finds the implementation, executes it and serializes the result." },
      ],
      calloutTitle: "Server code does not enter the bundle",
      calloutText: "Node-only dependencies and private constants stay in the server module. Inspect the bundle to validate this boundary.",
    },
    security: {
      title: "Security is not automatic",
      description: "Server Actions reduce repetitive code, but they do not replace validation, authentication or authorization.",
      items: [
        "Validate every argument on the server, even if the form already validates it in the browser.",
        "Check the session and permissions inside every sensitive action.",
        "Never return secrets, detailed stacks or more data than necessary.",
        "Handle request limits and abuse in the deployment layers.",
        "Use FormData for uploads; the runtime preserves files and fields.",
      ],
    },
    demo: {
      title: "Try a real action",
      description: "This demo calls src/actions/docs.ts. The result includes the Node version and a requestId generated on the server.",
    },
    api: "Read the API",
    back: "Back to installation",
  },
  extensions: {
    toc: [
      { id: "pacotes", title: "Packages" },
      { id: "components", title: "Components" },
      { id: "reveal", title: "Reveal" },
      { id: "auth", title: "Auth" },
      { id: "security", title: "Security" },
      { id: "i18n", title: "i18n" },
      { id: "lucide", title: "Animated Lucide" },
    ],
    eyebrow: "Extensions",
    title: "Extensions",
    description: "The official packages in the monorepo's extension/ folder: components, authentication, security, translations and animated icons.",
    packages: [
      ["@adaptive-js/components", "extension/components", "RecyclerView, SkeletonLoader, Reveal and image loading."],
      ["@adaptive-js/extension-auth", "extension/auth", "Server-first authentication and sessions, CSRF and client auth state."],
      ["@adaptive-js/extension-security", "extension/security", "Security headers, CSP, rate limiting and action guards."],
      ["@adaptive-js/extension-i18n", "extension/i18n", "Reactive translations, per-key fallback, interpolation and server-side loader."],
      ["@adaptive-js/extension-lucide-animation-icons", "extension/lucide-animation-icons", "Lucide-style icons with WAAPI animations."],
    ],
    packageSection: {
      title: "Monorepo packages",
      description: "These libraries live in extension/ and are still used locally. The file: path below assumes an application created in examples/.",
      package: "Package",
      responsibility: "Location and responsibility",
      calloutTitle: "Local usage",
      calloutText: "Run npm install at the root to build and link the workspaces. This documentation does not assume the packages are already published on npm.",
    },
    componentsApi: [
      ["RecyclerView<T>", "Virtual list with fixed height, overscan, slot recycling and edge events."],
      ["SkeletonLoader", "Text, circular, rectangular, rounded and card placeholders with reactive props."],
      ["Reveal", "Branch switching with stable keys and real mounting/unmounting."],
      ["ImageLoadingChunkProgress", "Incremental loading with skeleton, progress and error feedback."],
    ],
    components: {
      description: "Interface primitives for virtual lists, loading states, images and conditional UI.",
      text: "Import the package from @adaptive-js/components. It is not part of the main @adaptive-js/web runtime.",
      revealText: "Reveal switches branches with stable keys. While the condition stays in the same state, the active branch is not remounted; when the state changes, the runtime really mounts or removes the branch.",
      revealItems: [
        "when accepts a boolean or a function that returns a boolean.",
        "Reveal.If and Reveal.Else define both branches. Without markers, children are the positive branch and fallback is the negative one.",
        "The on and off keys prevent remounting when the signal changes but the branch remains the same.",
        "When switching branches, init runs mounting and cleanup for the removed component. There is no keep-alive.",
      ],
    },
    authApi: [
      ["createAuth(options)", "Creates the server-first instance; csrf.allowedOrigins is required."],
      ["auth.action(...)", "Protects Server Actions with sessions, CSRF and optional roles."],
      ["auth.protectPage(...)", "Protects SSR pages and configures 401, 403, 404 or redirect."],
      ["createMemoryAuthAdapter()", "Development and testing adapter; do not use it in production."],
      ["createAuthClient()", "Creates AuthProvider and useAuth for reactive client state."],
    ],
    auth: {
      description: "Server-first authentication with sessions, cookies, CSRF, rate limiting and protection for pages and Server Actions.",
      calloutTitle: "Authority stays on the server",
      calloutText: "useAuth() state is presentational only. The server keeps revalidating sessions, CSRF and permissions on every request.",
      memoryText: "The /memory-adapter subpath loses data when the process restarts and is intended only for development and testing.",
    },
    securityApi: [
      ["createSecurity(options?)", "Creates an instance with secure defaults and fail-closed validation."],
      ["security.applyHeaders(...)", "Applies CSP, frameguard, HSTS, Permissions-Policy and other headers."],
      ["security.rateLimit(...)", "Evaluates the global limit and returns or throws SecurityError 429."],
      ["security.protectAction(...)", "Applies rate limiting and origin validation to /_action."],
      ["security.generateNonce()", "Generates the nonce used by CSP and inline scripts."],
    ],
    security: {
      description: "Response and request protections with secure defaults: CSP, headers, nonce, rate limiting and action guards.",
      exports: "The package also exports buildCspHeader, buildHstsHeader, buildFrameguardHeader, buildPermissionsPolicyHeader and MemoryRateLimitStorage.",
      calloutTitle: "Adapter integration",
      calloutText: "Automatic header application depends on the adapter or handler being used. The package README mentions @adaptive-js/adapter-nitro, but that package does not exist in this checkout; validate the integration before using that path.",
    },
    i18nApi: [
      ["createI18n(config)", "Creates the Provider and useI18n hook for a message set."],
      ["I18nProvider", "Provides locale, fallback, messages and setLocale; props accept values or thunks."],
      ["useI18n()", "Reads the translation context inside the Provider."],
      ["t(key, params?)", "Resolves the key, interpolates {param} and uses fallback when needed."],
      ["setLocale(next)", "Updates the locale by value or updater function."],
      ["defineMessages(messages)", "Preserves the message dictionary's type information."],
      ["loadProjectLanguages(options?)", "Loads JSON files from language/ on the server to build the message dictionary."],
    ],
    i18n: {
      description: "Typed translations with a reactive locale, per-key fallback, parameter interpolation and JSON loading on the server.",
      items: [
        "Call t() inside a thunk, such as {() => i18n.t(\"greeting\")}, to update text when the locale changes.",
        "Fallback is resolved per key: if a translation is missing in the active locale, the package looks for the same key in the fallback locale.",
        "Parameters such as {name} and {count} are interpolated; missing values become empty text.",
        "Messages must be strings or serializable nested objects; functions do not survive boundary serialization.",
        "Locales such as pt_BR and pt-BR are normalized to pt-br, including dictionary keys.",
        "I18nProvider and useI18n must stay in the same boundary. For SSR, resolve the locale from the request and set <html lang> before hydration.",
        "After hydration, the Provider synchronizes document.documentElement.lang in the browser.",
      ],
      loaderTitle: "Load translations from files",
      loaderText: "The /loader subpath accepts folders such as language/pt-br/common.json or files such as language/pt-br.json. Each file becomes a namespace: common.json exposes keys such as common.greeting, while index.json at the locale root is merged into the root. The loader normalizes locales, sorts files and rejects unsafe paths, prototype keys and message conflicts. Pass the loaded messages to the I18nProvider's messages prop in the hydrated boundary.",
      loaderCalloutTitle: "Server-only loader",
      loaderCalloutText: "The loader uses node:fs and must stay in a “server” module. Do not import @adaptive-js/extension-i18n/loader inside a “hydrate” or “client” component.",
    },
    lucide: {
      description: "Lucide-style SVG icons with Web Animations API animations and hover or handle control.",
      items: [
        "size, duration, strokeWidth and animateOnHover control presentation.",
        "iconRef receives a handle with startAnimation() and stopAnimation().",
        "Icons are TSX components from @adaptive-js/extension-lucide-animation-icons, such as BellIcon, ArrowRightIcon and SparklesIcon.",
      ],
      gallery: "Open icon gallery",
      back: "Back to reactivity",
      api: "Read the API",
    },
    api: "API",
    descriptionLabel: "Description",
  },
  iconsPage: {
    toc: [
      { id: "galeria", title: "Gallery" },
      { id: "uso", title: "How to use it" },
    ],
    eyebrow: "Extensions",
    title: "Animated Lucide icons",
    description: "Interactive gallery for @adaptive-js/extension-lucide-animation-icons, with search and controls for size, duration and colors.",
    calloutTitle: "Local package",
    calloutText: "Use the file:../../extension/lucide-animation-icons dependency in an application inside examples/. The gallery below discovers the package's exports without maintaining a manual list.",
    gallery: {
      title: "Icon gallery",
      description: "Filter by export name, adjust the presentation and hover over an icon to see its animation.",
    },
    usage: {
      title: "How to use it",
      description: "Import the icon as a regular TSX component. Animation props are optional and the default behavior animates on hover.",
      text: "To control animation programmatically, pass a ref through iconRef. The handle exposes startAnimation() and stopAnimation().",
      items: [
        "size accepts a number or a reactive getter.",
        "duration sets the base animation duration.",
        "strokeWidth adjusts the stroke thickness.",
        "animateOnHover enables or disables the default behavior.",
        "color accepts a string or a getter, depending on the icon.",
      ],
    },
    packageDocs: "View package documentation",
    api: "Read the API",
  },
  api: {
    toc: [
      { id: "runtime", title: "Web runtime" },
      { id: "roteador", title: "Router" },
      { id: "pacotes", title: "Packages" },
      { id: "ferramentas", title: "CI and configuration" },
      { id: "metadados", title: "Metadata & SEO" },
    ],
    eyebrow: "Reference",
    title: "API",
    description: "Reference for the main APIs available in this checkout. The project is experimental: some areas are still being refined.",
    apiLabel: "API",
    descriptionLabel: "Description",
    packageLabel: "Package",
    responsibilityLabel: "Location and responsibility",
    importCalloutTitle: "Main import",
    importCalloutText: "Interface APIs are exported from @adaptive-js/web. Set jsxImportSource to “@adaptive-js/web” in tsconfig so TSX finds the correct runtime.",
    runtimeApi: [
      ["signal(initial)", "Local signal with a getter and setter."],
      ["rootSignal(initial)", "Signal at module scope."],
      ["ref(initial?)", "Mutable box in .current, without reactivity."],
      ["memo(compute, deps?)", "Derived value that tracks signals."],
      ["store(object)", "One signal per property."],
      ["rootStore(object)", "Store at module scope."],
      ["batch(fn)", "Groups writes and flushes effects."],
      ["events(fn, deps?)", "Reactive effect; does not run during SSR."],
      ["layoutEvents(fn, deps?)", "Reactive effect in the layout phase."],
      ["init(fn)", "Appearance lifecycle; return a cleanup function."],
      ["createHandler(name, fn)", "Registers a callback in the current interactive scope."],
      ["useHandler(name)", "Broadcasts the payload to registrations."],
      ["untrack(fn)", "Reads signals without creating a dependency."],
      ["isSSR()", "Indicates whether execution is on the server."],
      ["redirect(url, status?)", "Returns an SSR-safe redirect descriptor."],
    ],
    runtime: {
      title: "Web runtime",
      description: "State, effects, lifecycle and communication between components.",
    },
    routerApi: [
      ["pathname()", "Current path."],
      ["query()", "Query parameters as an object."],
      ["params()", "Parameters captured by the route."],
      ["searchParams()", "URLSearchParams instance."],
      ["hash()", "Fragment after #."],
      ["url()", "Path, query and hash."],
      ["push(href, options?)", "Navigates by adding to history."],
      ["replace(href, options?)", "Replaces the current history entry."],
      ["back() / forward()", "Navigates through history."],
      ["refresh()", "Reloads the page."],
      ["prefetch(href)", "Reserved hook in the current runtime."],
      ["init()", "Initializes listeners and navigation."],
    ],
    router: {
      title: "Router",
      description: "useRouter returns these getters and methods. Getters are reactive when read inside a reactive boundary.",
    },
    packages: [
      ["@adaptive-js/web", "Web runtime, hydration and reactivity."],
      ["@adaptive-js/core", "SSR, routing and framework primitives."],
      ["@adaptive-js/jsx", "JSX runtime and TSX type surface."],
      ["@adaptive-js/shared", "Shared types and helpers."],
      ["@adaptive-js/ssr", "Shared rendering support."],
      ["@adaptive-js/runtime", "Runtime helpers shared between packages."],
      ["@adaptive-js/ci", "Build, development and the @thunk transform."],
      ["@adaptive-js/adapter", "Deploy adapters (Node, Vercel, Netlify, Cloudflare…) and build plugins."],
      ["@adaptive-js/create-adaptive-app", "Local scaffold with Tailwind 4."],
      ["@adaptive-js/devtools", "Development diagnostics."],
      ["@adaptive-js/components", "Interface primitives, virtualization and Reveal."],
      ["@adaptive-js/extension-auth", "Authentication."],
      ["@adaptive-js/extension-security", "Headers and request protections."],
      ["@adaptive-js/extension-i18n", "Reactive translations, fallback and server-side loader."],
      ["@adaptive-js/extension-lucide-animation-icons", "Animated icons."],
    ],
    packagesSection: {
      title: "Monorepo packages",
      description: "The list below reflects packages present in this repository, not a list of npm publications.",
    },
    tools: {
      title: "CI and configuration",
      description: "@adaptive-js/ci provides dev and build commands, TSX compilation, Tailwind, live reload and the optional @thunk transform.",
      dev: "Development build, server and live reload.",
      build: "Generates dist/server and dist/client with processed assets.",
      calloutTitle: "Production command status",
      calloutText: "In this checkout, preview and start are still marked as TODO in the CLI. Use dev and build to validate the project.",
      transform: "The @thunk transform is opt-in per component and runs on both server and client. Annotate a declaration with // @thunk or @thunk JSDoc; no additional global configuration is needed.",
      config: "The adaptive.config.ts or adaptive.config.mjs file can configure client externals.",
      setup: "Set up my project",
      home: "Back to overview",
    },
    metadata: {
      title: "Page metadata (SEO & Open Graph)",
      description: "Each page in src/pages can export generateMetadata or a metadata object. AdaptiveJS calls it on the server and injects the tags into the <head> through the <!--adaptive-head--> marker.",
      code: "// src/pages/index.tsx\nimport type { AdaptiveMetadata, AdaptiveMetadataContext } from \"@adaptive-js/shared\";\n\nexport function generateMetadata({\n  url,\n  pathname,\n  params,\n  query,\n}: AdaptiveMetadataContext): AdaptiveMetadata {\n  const lang = String(query.lang ?? query.locale ?? \"\").toLowerCase();\n  const copy = lang.startsWith(\"en\") ? EN : PT_BR;\n\n  const origin = process.env.SITE_URL ?? new URL(url).origin;\n  const image = `${origin}/og-image.png`;\n\n  return {\n    title: copy.title,\n    description: copy.description,\n    image,\n    canonical: `${origin}${pathname}`,\n    siteName: \"My App\",\n    locale: lang.startsWith(\"en\") ? \"en_US\" : \"pt_BR\",\n    type: \"website\",\n    openGraph: {\n      title: copy.title,\n      description: copy.description,\n      image,\n      url: `${origin}${pathname}`,\n      siteName: \"My App\",\n      locale: lang.startsWith(\"en\") ? \"en_US\" : \"pt_BR\",\n      type: \"website\",\n    },\n    twitter: {\n      card: \"summary_large_image\",\n      title: copy.title,\n      description: copy.description,\n      image,\n    },\n  };",
      context: [
        ["url", "Full request URL (e.g. https://example.com/page?lang=en)"],
        ["pathname", "Route path (e.g. /page)"],
        ["params", "Route parameters captured by the path (e.g. { slug: 'post-1' })"],
        ["query", "Query string (e.g. { lang: 'en' })"],
      ],
      fields: [
        ["title", "Page title — used in <title> and og:title"],
        ["description", "Description — used in meta description and og:description"],
        ["image", "Sharing image (og:image and twitter:image)"],
        ["url / canonical", "Canonical URL for SEO"],
        ["siteName", "Site name (og:site_name)"],
        ["locale", "Language and region (e.g. pt_BR, en_US)"],
        ["type", "Content type (website, article, etc.)"],
        ["openGraph", "Object to override Open Graph fields"],
        ["twitter", "Object to override Twitter Card fields"],
        ["themeColor", "Theme color (meta theme-color)"],
        ["robots", "Robots directives (e.g. noindex, nofollow)"],
        ["keywords", "Comma-separated keywords"],
      ],
      html: "index.html only needs the <!--adaptive-head--> marker. The dev server and the adapters (Nitro, etc.) inject the tags produced by generateMetadata. No static title or meta description is required.",
      calloutTitle: "Tip",
      callout: "Set SITE_URL in .env to emit absolute URLs in production. The context includes query and params, so you can localize and canonicalize per request.",
    },
  },
  notFound: {
    title: "This path does not exist.",
    description: "The page may have moved or the address is incorrect. Return home to keep reading the documentation.",
    home: "Back home",
    api: "Open the API",
  },
  demos: {
    counter: {
      title: "Reactive demo",
      current: "Current value",
      double: "double",
      clicks: "Clicks:",
      batch: "batched update with batch()",
      decrement: "Decrease",
      increment: "Increment",
      reset: "Reset",
      step: "Step",
    },
    directive: {
      server: {
        label: "Server",
        eyebrow: "Private backend",
        description: "Runs in Node. Database access, environment variables and secrets without sending the implementation to the browser.",
        code: `"server";\n\nexport async function getData() {\n  return queryDatabase();\n}`,
        timing: "SSR · RPC",
      },
      hydrate: {
        label: "Hydrate",
        eyebrow: "HTML first",
        description: "The server delivers a ready interface. The client finds the nodes and connects events, refs and bindings.",
        code: `"hydrate";\n\nconst [n, setN] = signal(0);\n\n<button onClick={() => setN(n() + 1)}>\n  {() => n()}\n</button>`,
        timing: "SSR + client",
      },
      client: {
        label: "Client",
        eyebrow: "Browser island",
        description: "The tree is built in the browser. Useful for editors, maps and widgets that depend on the local DOM.",
        code: `"client";\n\nexport default function Map() {\n  return <InteractiveCanvas />;\n}`,
        timing: "Client only",
      },
    },
    playground: {
      title: "State playground",
      updates: "updates",
      decrement: "Decrease quantity",
      increment: "Increase quantity",
      subtotal: "subtotal",
      discount: "discount",
      total: "total",
      apply: "Apply 10%",
      remove: "Remove coupon",
      name: "Name",
      email: "Email",
      preview: "Preview:",
      guest: "Guest",
      enterEmail: "enter an email",
    },
    action: {
      title: "Real server call",
      run: "Run action",
      running: "Running…",
      error: "The action could not run. Try again.",
      idle: "The result below is produced on the server and travels as JSON to this hydrated island.",
      runtime: "local server action",
    },
    handler: {
      title: "Callbacks in action",
      boundaries: "boundaries · receivers",
      sender: "Sender component",
      payload: "Message payload",
      messagePlaceholder: "Type a message",
      defaultMessage: "Document saved",
      emit: "Emit callback",
      noPayload: "Send without payload",
      primaryPanel: "Primary panel",
      secondaryPanel: "Secondary panel",
      waiting: "Waiting for an event",
      notification: "New notification",
      received: "received",
      registered: "registered",
      events: "Events received:",
      explanation: "The sender does not know the panels. The docs-callback-demo name connects every mounted registration, each in its own boundary.",
    },
    lucide: {
      search: "Search icon",
      searchPlaceholder: "E.g. Bell, Arrow, User...",
      size: "Size:",
      duration: "Duration:",
      randomColors: "Variable colors enabled",
      defaultColor: "Use default color",
      showing: "Showing",
      of: "of",
      icons: "icons",
      hover: "Hover to animate.",
      empty: "No icon found",
      emptyHint: "Try another term for",
    },
    i18nDemo: {
      title: "i18n in action",
      activeLanguage: "Active language",
      reactiveTranslation: "Reactive translation",
      fallback: "Fallback",
      decrement: "Decrease quantity",
      increment: "Increase quantity",
      explanation: "Changing the locale updates thunks and synchronizes document.documentElement.lang. Interpolation uses {param}.",
    },
  },
};

export const docsContent: Record<DocsLocale, DocsContent> = {
  "pt-br": ptBR,
  en,
};

export type ActionDemoLabels = DocsContent["demos"]["action"];
export type HandlerDemoLabels = DocsContent["demos"]["handler"];
export type I18nDemoLabels = DocsContent["demos"]["i18nDemo"];
export type LucideShowcaseLabels = DocsContent["demos"]["lucide"];
