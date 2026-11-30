import { useEffect, useState } from 'react'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Trechos from './pages/Trechos.jsx'
import Ocorrencias from './pages/Ocorrencias.jsx'
import Interacoes from './pages/Interacoes.jsx'
import Dashboard from './pages/Dashboard.jsx'
import { interacoes as interacoesFixas } from './data/interacoes.js'
import { plataforma } from './data/plataforma.js'
import { carregarDados, salvarDados } from './utils/armazenamento.js'
import './App.css'

export default function App() {
  const [pagina, setPagina] = useState('inicio')

  // Leitura do localStorage na criação do estado (uma vez só).
  // Não começamos em [] para o useEffect não gravar uma lista vazia por cima.
  const [inicial] = useState(carregarDados)
  const [trechos, setTrechos] = useState(inicial.trechos)
  const [trechoAtualId, setTrechoAtualId] = useState(inicial.trechoAtualId)
  const [ocorrencias, setOcorrencias] = useState(inicial.ocorrencias)

  // As interações continuam simuladas: o agente de voz ainda não existe.
  const interacoes = interacoesFixas

  // Gravação: um único objeto, a cada mudança em qualquer um dos três estados.
  useEffect(() => {
    salvarDados({ trechos, trechoAtualId, ocorrencias })
  }, [trechos, trechoAtualId, ocorrencias])

  useEffect(() => {
    const titulos = {
      inicio: plataforma.marca,
      trechos: `Trechos | ${plataforma.marca}`,
      ocorrencias: `Ocorrências | ${plataforma.marca}`,
      interacoes: `Interações | ${plataforma.marca}`,
      dashboard: `Dashboard | ${plataforma.marca}`,
    }
    document.title = titulos[pagina] ?? plataforma.marca
  }, [pagina])

  const trechoAtual = trechos.find((trecho) => trecho.id === trechoAtualId) ?? null

  // Isolamento: a tela de ocorrências só recebe as do trecho atual.
  const ocorrenciasDoTrecho = ocorrencias.filter((item) => item.trechoId === trechoAtualId)

  function adicionarTrecho(dados) {
    const novo = {
      ...dados,
      id: `t-${crypto.randomUUID()}`,
      situacao: 'Sem ocorrências registradas',
      atencao: false,
      atualizadoEm: new Date().toISOString(),
    }
    setTrechos([...trechos, novo])
    setTrechoAtualId(novo.id)
  }

  function selecionarTrecho(id) {
    setTrechoAtualId(id)
  }

  function adicionarOcorrencia(dados) {
    if (!trechoAtualId) return
    const agora = new Date().toISOString()

    // Carimbo: id único, trechoId do trecho atual, data/hora e status inicial.
    const nova = {
      ...dados,
      id: `o-${crypto.randomUUID()}`,
      trechoId: trechoAtualId,
      data: agora,
      status: 'aberta',
    }
    setOcorrencias([...ocorrencias, nova])

    // A situação do trecho (tabela da Início) passa a ser o último registro.
    setTrechos(
      trechos.map((trecho) =>
        trecho.id === trechoAtualId
          ? {
              ...trecho,
              situacao: dados.descricao,
              atencao: dados.gravidade === 'alta',
              atualizadoEm: agora,
            }
          : trecho,
      ),
    )
  }

  function atualizarStatus(id, status) {
    setOcorrencias(
      ocorrencias.map((item) => (item.id === id ? { ...item, status } : item)),
    )
  }

  return (
    <Layout paginaAtual={pagina} onNavegar={setPagina}>
      {pagina === 'inicio' && (
        <Home trechos={trechos} ocorrencias={ocorrencias} onNavegar={setPagina} />
      )}
      {pagina === 'trechos' && (
        <Trechos
          trechos={trechos}
          trechoAtualId={trechoAtualId}
          ocorrencias={ocorrencias}
          onSalvarTrecho={adicionarTrecho}
          onSelecionarTrecho={selecionarTrecho}
          onNavegar={setPagina}
        />
      )}
      {pagina === 'ocorrencias' && (
        <Ocorrencias
          trecho={trechoAtual}
          ocorrencias={ocorrenciasDoTrecho}
          onSalvarOcorrencia={adicionarOcorrencia}
          onAtualizarStatus={atualizarStatus}
          onNavegar={setPagina}
        />
      )}
      {pagina === 'interacoes' && <Interacoes interacoes={interacoes} />}
      {pagina === 'dashboard' && <Dashboard />}
    </Layout>
  )
}
