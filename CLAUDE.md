# CLAUDE.md — linkless-ui

Biblioteca Angular de componentes do Linkless (`@linkless/ui`, npm público, licença MIT), recriando os componentes do DSGOV com a identidade do Linkless. Repositório público `Aluisio205/linkless-ui`. O uso e o mapa de componentes estão no `README.md`; este arquivo guarda as **regras e combinados**.

## Manter este arquivo atualizado

Sempre que surgir uma regra, definição ou planejamento novo nas conversas, atualize este `CLAUDE.md` no mesmo commit. Regra que mudou: troque o texto, não acumule versões.

## Fluxo de trabalho

- A conversa com o dono do projeto é em **português**. Commits e comentários de código também.
- **Não abrir PR nem fazer merge sem o pedido explícito.** O primeiro envio foi direto na `main` (repositório novo), a pedido do dono.
- Publicar = criar a tag `vX.Y.Z` igual ao `version` de `projects/ui/package.json` (o workflow `publicar.yml` publica com provenance). Versão publicada não muda: correção é versão nova. A tag é criada pelo dono.
- O catálogo (`projects/catalogo`) sai no GitHub Pages (`https://aluisio205.github.io/linkless-ui/`) pelo workflow `catalogo.yml` a cada push na `main` (build com `--base-href /linkless-ui/`).
- O segredo `NPM_TOKEN` fica só nos secrets do GitHub. Nunca no código nem no chat.

## Código

- **Componente em três arquivos:** `*.component.ts`, `*.component.html` e `*.component.scss` (`templateUrl` e `styleUrl`). Nada de `template` ou `styles` no `.ts`. Diretiva sem visual fica só no `.ts`.
- Seletores e nomes em português com prefixo `lk-` (classes `Lk*`). Signals (`input`, `model`, `output`, `computed`), standalone, `ChangeDetectionStrategy.OnPush`, sem zone.
- Todo `input` booleano usa `{ transform: booleanAttribute }` (para funcionar como atributo solto).
- Campo de formulário estende `LkControle<T>` (`core/controle.ts`) e registra `NG_VALUE_ACCESSOR`.
- Nenhum texto fixo na interface: entra em `LkTextos` (`core/textos.ts`) em português e inglês.
- **Nada de `::ng-deep`** (regra do dono; o CI recusa). O que a pessoa projeta dentro de um componente (ícone, botão, item, imagem) é estilizado no CSS global `projects/ui/styles/linkless-ui.css`, no bloco "Conteúdo projetado", sempre com o seletor do componente na frente (`lk-modal footer > *`, `[lkBotao] svg`). Por isso o `linkless-ui.css` é obrigatório em quem usa a lib.
- Cores, espaços e raios só pelos tokens `--lk-*` de `projects/ui/styles/linkless-ui.css`. Token novo entra nas quatro variações (Petróleo claro/escuro e reserva claro/escuro).
- Acessibilidade: papéis ARIA, teclado (setas, Home/End, Esc) e foco visível como no DSGOV. Nada de identidade visual do gov.br.
- **Forma e tamanho seguem o DSGOV** (comparado em 16/12/2026 com o `@govbr-ds/core` 3.7): caixa de seleção e radio de 24 px, interruptor 52×30 (pequeno 40×24), abas de 56 px, células da tabela 16/24 px, páginas de 32 px redondas, passos de 40 px, tag de 24 px, mensagem sem faixa lateral e envio em barra de 40 px. Ficam da marca: cores, raios (`--lk-raio-*`), fonte e a escala de texto (base 15 px; o DSGOV usa 16,8 px).
- **Uma entrada por pasta** (desde a 0.2.0): `src/lib/<pasta>/index.ts`, a linha `"./<pasta>"` nos `exports` de `projects/ui/package.json` e o `export * from '@linkless/ui/<pasta>'` em `src/public-api.ts`. Import entre pastas é sempre pelo pacote (`@linkless/ui/core`, nunca `../core/...`), senão o código (e o `LK_CONFIGURACAO`) sai duplicado em duas entradas. Só as pastas de formulário importam o `@angular/forms` (e as que usam o `lk-selecao` por dentro: paginação e calendário).
- Componente novo: entrada própria (acima), no catálogo (`projects/catalogo`) e no mapa do `README.md`.
- Lógica pura (ordenar, paginar, filtrar, datas) fica em arquivo `.ts` separado e tem teste (as datas e horas em `core/datas.ts`).
- **Modal só fecha pelo X, por um botão dela ou pelo componente pai** (`[(aberta)]`); nem clicar fora nem o Esc fecham (decisão do dono, 16/12/2026); se o navegador fechar sozinho, ela reabre. `semFechar` esconde o X.
- **Seleção:** opção com texto longo quebra a linha e fica mais alta, nunca rola na horizontal. Seletor dentro de outro componente (ex.: itens por página da paginação) usa o `lk-selecao`, nunca o `<select>` nativo; sem rótulo visível, use `rotuloAcessivel`.
- **Painel que abre sob o campo** (calendário do `lk-data`, relógio do `lk-hora`): `popover="manual"` e `mostrarPainel()` (`core/painel.ts`), que põe o painel na camada de cima e o posiciona pela âncora. Assim ele não é cortado por modal nem por rolagem. Estilo base em `core/_painel.scss`.
- **Variações do DSGOV** (0.4.0): cada componente traz as variações do DSGOV (tamanhos, densidades, vertical, agrupado, circular...) por inputs, não por componentes novos. Peça nova só quando o DSGOV tem um padrão próprio: `lk-calendario`, `lk-periodo`, `lk-grupo-de-tags`, `lk-grupo-de-caixas`, `lk-grupo-da-lista`, `lk-popover` e `lk-menu-de-contexto`. Ícone passado por dado (passo, ação) é o `d` de um `<path>` 24×24 com traço.
- **Posição de balão e painel pela área visível** (`areaVisivel()` da dica, com `visualViewport`), nunca só pelo `innerWidth`: no celular, quando algo na página é mais largo que a tela, o `innerWidth` vira a largura da página e o balão sai da tela. A dica troca de lado quando não cabe e a seta acompanha o elemento (`--seta`).
- **Menu fixo abaixo de um cabeçalho fixo** (0.4.3): o `lk-menu fixo` usa `--lk-menu-topo` (altura do cabeçalho) e `--lk-menu-largura`; item com `exato: true` só fica marcado na própria rota (o "Início" em `/`). Fechado, a gaveta fica com `visibility: hidden` (fora do Tab).
- Data e hora são **dois componentes** (`lk-data` e `lk-hora`), com o visual do Datetimepicker do DSGOV, sem flatpickr. O `lk-data-hora` (seletor nativo) continua para quem quiser o do navegador.

## Testes

- `npm run test:ui` (Vitest + jsdom) e `npm run build:ui`; `npm run build:catalogo` quando mexer no visual.
- O jsdom não tem `scrollIntoView` nem `showModal`: chame com `?.()`.
