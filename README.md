# Linkless UI

Componentes Angular do [Linkless](https://www.linkless.com.br), baseados no **Padrão Digital de Governo (DSGOV)** e redesenhados com a identidade própria do Linkless. São 36 componentes, todos standalone e com signals, prontos para formulários reativos. Funcionam no tema claro e no escuro, têm textos em português e inglês e seguem as regras de acessibilidade do DSGOV.

- Angular 22 ou mais novo: standalone, zoneless e OnPush
- Tokens em CSS (`--lk-*`) com duas marcas: **Petróleo**, a padrão, e **reserva**, as cores atuais do Linkless
- Catálogo com todos os componentes: https://aluisio205.github.io/linkless-ui/
- Licença MIT ([LICENSE](LICENSE)); veja os créditos do DSGOV em [NOTICE.md](NOTICE.md)

## Instalação

```bash
npm i @linkless/ui
```

No `angular.json` (ou no seu `styles.scss`), inclua os tokens:

```json
"styles": ["node_modules/@linkless/ui/styles/linkless-ui.css", "src/styles.scss"]
```

A fonte é a Plus Jakarta Sans:

```html
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
<body class="lk-base">
```

Configuração opcional, para o idioma e para trocar textos:

```ts
import { provideLinklessUi } from '@linkless/ui';

export const appConfig = {
  providers: [provideLinklessUi({ idioma: 'pt-BR' /* ou um Signal<'pt-BR' | 'en'> */, textos: { fechar: 'Fechar' } })],
};
```

## Uso

Cada componente tem a sua entrada (`@linkless/ui/<pasta>`): importe dela, para o bundle levar só o que a tela usa. Só os campos de formulário puxam o `@angular/forms`.

```ts
import { LkBotao } from '@linkless/ui/botao';
import { LkCampo } from '@linkless/ui/campo';
import { LkModal } from '@linkless/ui/modal';
import { provideLinklessUi } from '@linkless/ui/core';
```

A entrada principal (`@linkless/ui`) continua exportando tudo.

```html
<lk-campo rotulo="E-mail" tipo="email" [formControl]="email" />
<button lkBotao variante="primario" (click)="aberta.set(true)">Abrir</button>
<lk-modal titulo="Confirmar" [(aberta)]="aberta">Tem certeza?</lk-modal>
```

Os campos (`lk-campo`, `lk-selecao`, `lk-caixa-de-selecao`, `lk-grupo-radio`, `lk-interruptor`, `lk-data`, `lk-hora`, `lk-data-hora`, `lk-area-de-texto`) aceitam `[(value)]`, `formControl` e `ngModel`.

## Temas

| Atributo no `<html>` | Efeito |
|---|---|
| `data-lk-tema="escuro"` (ou `data-theme="dark"`) | tema escuro |
| `data-lk-marca="reserva"` | cores de reserva (verde do site atual) |

Para criar a sua marca, basta redefinir as variáveis `--lk-primaria`, `--lk-destaque` e as outras `--lk-*` de `styles/linkless-ui.css`.

## Componentes (DSGOV → Linkless UI)

| DSGOV | Linkless UI |
|---|---|
| Avatar | `lk-avatar` (com menu: dentro do `lkMenuGatilho` do `lk-menu-de-contexto`) |
| Breadcrumb | `lk-trilha` |
| Button | `button[lkBotao]`, `a[lkBotao]` |
| Card | `lk-cartao` (`expansivel` com `[lkCartaoMais]`, `alturaMaxima` com rolagem) |
| Carousel | `lk-carrossel` (`circular`), `lk-carrossel-slide` (`titulo`, `texto`, `legenda`) |
| Checkbox | `lk-caixa-de-selecao`, `lk-grupo-de-caixas` |
| Collapse / Accordion | `lk-acordeao`, `lk-acordeao-item` |
| Cookiebar | `lk-aviso-de-cookies` |
| Datetimepicker | `lk-data` (calendário próprio, máscara dd/mm/aaaa), `lk-periodo` (intervalo de datas), `lk-hora` (hh:mm, setas, `passo`), `lk-calendario` (só a grade) e `lk-data-hora` (seletor nativo do navegador) |
| Divider | `lk-divisor` (`estilo` contínuo/tracejado/pontilhado, `espessura` 1 a 4) |
| Footer | `lk-rodape` |
| Header | `lk-cabecalho` (`compacto`, `compactarAoRolar`) |
| Input | `lk-campo` (`destaque`, `rotuloAoLado`) |
| Item | `lk-item` |
| List | `lk-lista` (`densidade`), `lk-grupo-da-lista` |
| Loading | `lk-carregamento` |
| Magic button | `button[lkBotaoMagico]` |
| Menu | `lk-menu` (itens com `grupo`, `icone` e `exato`; `fixo` ao lado do conteúdo, abaixo do cabeçalho com `--lk-menu-topo`), `lk-menu-de-contexto` (ações, ⋮) |
| Message | `lk-mensagem` |
| Modal | `lk-modal` |
| Notification | `lk-notificacao` |
| Pagination | `lk-paginacao` (`compacta`, `contextual`, `tamanho`) |
| Radio | `lk-grupo-radio` (`ajuda`, `mensagem`), `lk-radio` |
| Scrim | `lk-sobreposicao` |
| Select | `lk-selecao` |
| Sign-in | `lk-entrar` |
| Skiplink | `lk-links-de-atalho` |
| Step | `lk-passos` (`vertical`, `vazio`, ícone por passo) |
| Switch | `lk-interruptor` (`tamanho` até grande, `icone`, `textoEmCima`, `textoLigado`/`textoDesligado`) |
| Tab | `lk-abas` (`densidade`, `iconesEmCima`), `lk-aba` (+ `ng-template[lkAbaIcone]`) |
| Table | `lk-tabela` (+ `ng-template[lkCelula]`; coluna com `grupo` faz o cabeçalho agrupado) |
| Tag | `lk-tag` (`tamanho`, `contador`, `status`), `lk-grupo-de-tags` (escolha) |
| Textarea | `lk-area-de-texto` (`tamanho`, `destaque`, `rotuloAoLado`) |
| Tooltip | `[lkDica]` (`lkDicaTipo`, `lkDicaTempo`), `lk-popover` + `[lkPopover]` |
| Upload | `lk-envio` |
| Wizard | `lk-assistente` (`vertical`), `lk-assistente-passo` |

## Desenvolvimento

```bash
npm ci
npm start             # catálogo em http://localhost:4200
npm run test:ui       # testes (Vitest)
npm run build:ui      # pacote em dist/ui
```

A publicação no npm é feita pelo GitHub Actions quando uma tag `vX.Y.Z` é criada, igual ao `version` de `projects/ui/package.json`.
