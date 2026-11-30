# Motiva App: apoio ao profissional de campo

Desafio Motiva · Sprint 2 · FIAP · Turma 2TIAPR · 2026

## O que a plataforma faz

O profissional de campo da Motiva usa a plataforma para acompanhar as ocorrências nas rodovias: galhos acima do permitido, buracos, placas danificadas e outros problemas na faixa de domínio.

Na Sprint 2, o MVP virou uma plataforma funcional:

- **Trechos:** cadastra trechos (rodovia, nome, km inicial, km final e sentido) e escolhe o trecho atual.
- **Ocorrências:** registra ocorrências no trecho atual com tipo, descrição e gravidade. Cada uma é gravada com o `trechoId`, a data e a hora.
- **Consulta e filtro:** mostra só as ocorrências do trecho selecionado, com filtro por gravidade e por tipo. A gravidade aparece num selo colorido.
- **Painel do trecho:** total de ocorrências, quantas são de gravidade alta, tipo mais frequente, quantas foram resolvidas e um alerta quando há muitas ocorrências graves sem solução.
- **Status:** cada ocorrência pode ser marcada como aberta, em atendimento ou resolvida.
- **Persistência:** tudo fica salvo no navegador. Apertar F5 não apaga nada.

As interações por voz continuam simuladas: o agente de voz ainda não existe.

## Quem usa

Operadores da Motiva: o profissional de campo, que está na rodovia, e a equipe de atendimento, que acompanha as ocorrências.

## Telas

| Tela | O que mostra |
|---|---|
| **Início** | O problema, quatro indicadores calculados a partir do estado, os gráficos do recorte simulado e a tabela dos trechos |
| **Trechos** | Formulário de cadastro e lista dos trechos, com botão para escolher o trecho atual |
| **Ocorrências** | Painel do trecho atual, formulário de registro e histórico com filtro, selo de gravidade e troca de status |
| **Interações** | Histórico simulado de comandos de voz |
| **Dashboard** | Os gráficos do recorte simulado de outubro |

## Como o estado está organizado

O `App.jsx` é o único dono dos dados. Ele guarda três estados:

| Estado | O que guarda |
|---|---|
| `trechos` | Lista de trechos (`id`, `rodovia`, `nome`, `kmInicial`, `kmFinal`, `sentido`, `situacao`, `atencao`, `atualizadoEm`) |
| `trechoAtualId` | O `id` do trecho escolhido, ou `null` |
| `ocorrencias` | Lista de ocorrências de todos os trechos |

Cada ocorrência tem este formato:

```js
{
  id: 'o-…',              // único, gerado com crypto.randomUUID()
  trechoId: 't-sp280-8',  // carimbo do trecho dono da ocorrência
  tipo: 'vegetacao',      // vegetacao | buraco | sinalizacao | outro
  descricao: 'Galhos encobrindo a placa do km 9',
  gravidade: 'alta',      // baixa | media | alta
  status: 'aberta',       // aberta | em-atendimento | resolvida
  data: '2026-11-03T08:40:00.000Z',
}
```

**Isolamento por trecho:** o App filtra `ocorrencias` pelo `trechoAtualId` antes de passar para a tela. O histórico de um trecho nunca mostra ocorrências de outro.

As telas recebem os dados e as funções por props (`onSalvarTrecho`, `onSelecionarTrecho`, `onSalvarOcorrencia`, `onAtualizarStatus`). Os componentes avisam o App, e o App atualiza o estado.

Os valores aceitos de tipo, gravidade e status ficam em `src/data/opcoes.js`. O formulário, o filtro e o selo leem a mesma lista.

## Como o localStorage está organizado

- **Chave:** `motiva-app-dados-v1`
- **Valor:** um único objeto `{ trechos, trechoAtualId, ocorrencias }`
- **Leitura:** `carregarDados()` (em `src/utils/armazenamento.js`) roda uma vez, na criação do estado. Se não houver nada salvo, a plataforma começa com os trechos e as ocorrências de exemplo de `src/data/`.
- **Gravação:** um `useEffect` no `App.jsx` chama `salvarDados()` sempre que um dos três estados muda.

Para voltar aos dados de exemplo: DevTools (Cmd + Option + I) > Application > Local Storage > apagar a chave `motiva-app-dados-v1` e recarregar.

## Painel do trecho

O cálculo fica em `src/utils/analisarTrecho.js`. A função recebe as ocorrências do trecho atual e devolve:

| Campo | Significado |
|---|---|
| `total` | Quantas ocorrências o trecho tem |
| `graves` | Quantas são de gravidade alta |
| `gravesPendentes` | Quantas são de gravidade alta e ainda não foram resolvidas |
| `resolvidas` | Quantas estão com status resolvida |
| `tipoFrequente` | O tipo que mais aparece |
| `alerta` | `true` quando há **3 ou mais** ocorrências de gravidade alta sem solução |

O alerta conta só as graves não resolvidas: quando a equipe resolve uma, o alerta pode sumir.

## Componentes

| Componente | Função |
|---|---|
| `FormTrecho` | Formulário controlado de cadastro de trecho, com validação dos km |
| `ListaTrechos` | Lista os trechos (reaproveita o `CardTrecho`) e permite escolher o atual |
| `FormOcorrencia` | Formulário controlado de tipo, gravidade e descrição |
| `ListaOcorrencias` | Histórico do trecho com filtro por gravidade e tipo e troca de status |
| `PainelTrecho` | Mostra o resumo calculado por `analisarTrecho` e o alerta |
| `Selo` | Mostra a gravidade com uma cor para cada valor |

## Gráficos

Os gráficos do Início e do Dashboard continuam mostrando o **recorte simulado de 34 ocorrências de outubro** da Sprint 1 (barras por tipo, pizza por rodovia e velocímetros). Os indicadores do Início e o painel do trecho já são calculados a partir do estado.

## Como rodar

Pré-requisito: Node.js 20.19+ ou 22.12+.

```bash
git clone https://github.com/marianapergentinofonseca-source/challenge-motiva-frontend-2TIAPR.git
cd challenge-motiva-frontend-2TIAPR
npm install
npm run dev
```

Abra a URL que aparecer no terminal (normalmente http://localhost:5173).

Para gerar a versão de produção:

```bash
npm run build
```

## Prints das telas

![Início](docs/prints/inicio.png)
![Trechos](docs/prints/trechos.png)
![Ocorrências e painel do trecho](docs/prints/ocorrencias.png)
![Filtro por gravidade](docs/prints/filtro.png)

## Tecnologias

- React 19 + Vite
- Chart.js + react-chartjs-2
- Navegação entre telas com `useState`, sem React Router
- `localStorage` para persistência

## Estrutura de pastas

```
src/
  components/   peças reutilizáveis (formulários, listas, selo, painel, gráficos)
  pages/        telas (Home, Trechos, Ocorrencias, Interacoes, Dashboard)
  data/         dados de exemplo e listas de opções
  utils/        funções sem JSX (formatar, analisarTrecho, armazenamento, charts)
```

## Integrantes e divisão de tarefas

| Integrante | RM | Responsável por |
|---|---|---|
| Alexandre | _RM_ | Estado e persistência: `App.jsx`, `armazenamento.js`, `ocorrencias.js`, `Nav.jsx`, `Home.jsx` |
| Roberto Batista de Oliveira | _RM_ | Formulários e telas: `FormTrecho`, `ListaTrechos`, `FormOcorrencia`, páginas `Trechos` e `Ocorrencias` |
| André | _RM_ | Lista, filtros e painel: `opcoes.js`, `analisarTrecho.js`, `formatar.js`, `Selo`, `ListaOcorrencias`, `PainelTrecho` |
| Mariana Pergentino Fonseca | 568252 | Organização, estilos da Sprint 2, README, prints, vídeo e entrega |

## Vídeo

Fluxo completo em até 3 minutos: [link do YouTube](COLE_AQUI_O_LINK)

## O que fica para a próxima sprint

- Agente de voz de verdade no lugar das interações simuladas
- Gráficos do Dashboard calculados a partir das ocorrências salvas
- Editar e excluir trechos e ocorrências
