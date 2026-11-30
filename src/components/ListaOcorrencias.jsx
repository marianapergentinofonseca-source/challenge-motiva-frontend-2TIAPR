import { useState } from 'react'
import Selo from './Selo.jsx'
import { GRAVIDADES, STATUS, TIPOS } from '../data/opcoes.js'
import { formatarData, rotuloDe } from '../utils/formatar.js'

// Recebe só as ocorrências do trecho atual (o App já filtrou por trechoId).
// O filtro de gravidade e tipo é estado desta tela, não dos dados.
export default function ListaOcorrencias({ ocorrencias, onAtualizarStatus }) {
  const [gravidade, setGravidade] = useState('todas')
  const [tipo, setTipo] = useState('todos')

  const filtradas = ocorrencias.filter((item) => {
    const passaGravidade = gravidade === 'todas' || item.gravidade === gravidade
    const passaTipo = tipo === 'todos' || item.tipo === tipo
    return passaGravidade && passaTipo
  })

  // Mais recentes primeiro. [...filtradas] cria uma cópia antes de ordenar.
  const ordenadas = [...filtradas].sort((a, b) => b.data.localeCompare(a.data))

  return (
    <div className="bloco">
      <h3>Histórico do trecho</h3>

      <div className="filtros">
        <label>
          Gravidade
          <select value={gravidade} onChange={(e) => setGravidade(e.target.value)}>
            <option value="todas">Todas</option>
            {GRAVIDADES.map((opcao) => (
              <option key={opcao.valor} value={opcao.valor}>
                {opcao.rotulo}
              </option>
            ))}
          </select>
        </label>
        <label>
          Tipo
          <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
            <option value="todos">Todos</option>
            {TIPOS.map((opcao) => (
              <option key={opcao.valor} value={opcao.valor}>
                {opcao.rotulo}
              </option>
            ))}
          </select>
        </label>
      </div>

      {ocorrencias.length === 0 ? (
        <p className="vazio">Nenhuma ocorrência registrada neste trecho ainda.</p>
      ) : ordenadas.length === 0 ? (
        <p className="vazio">Nenhuma ocorrência com esse filtro.</p>
      ) : (
        <ul className="lista">
          {ordenadas.map((item) => (
            <li
              key={item.id}
              className={item.status === 'resolvida' ? 'ocorrencia resolvida' : 'ocorrencia'}
            >
              <div>
                <p className="linha-kicker">{rotuloDe(TIPOS, item.tipo)}</p>
                <p className="linha-titulo">{item.descricao}</p>
                <p className="linha-meta">{formatarData(item.data)}</p>
              </div>
              <Selo gravidade={item.gravidade} />
              <label className="campo-status">
                Status
                <select
                  value={item.status}
                  onChange={(e) => onAtualizarStatus(item.id, e.target.value)}
                >
                  {STATUS.map((opcao) => (
                    <option key={opcao.valor} value={opcao.valor}>
                      {opcao.rotulo}
                    </option>
                  ))}
                </select>
              </label>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
