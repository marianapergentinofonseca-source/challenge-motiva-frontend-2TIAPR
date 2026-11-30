import CardTrecho from './CardTrecho.jsx'

// Reaproveita o CardTrecho da Sprint 1 e acrescenta o botão de seleção.
// O clique só avisa o pai (onSelecionar). Quem guarda trechoAtualId é o App.
export default function ListaTrechos({ trechos, trechoAtualId, ocorrencias, onSelecionar }) {
  return (
    <ul className="lista">
      {trechos.map((trecho) => {
        const ativo = trecho.id === trechoAtualId
        const total = ocorrencias.filter((item) => item.trechoId === trecho.id).length

        return (
          <li key={trecho.id} className={ativo ? 'trecho-item ativo' : 'trecho-item'}>
            <CardTrecho trecho={trecho} />
            <div className="trecho-acoes">
              <span className="linha-meta">
                {total} {total === 1 ? 'ocorrência' : 'ocorrências'}
              </span>
              <button
                type="button"
                className={ativo ? 'link-acao' : 'link-acao secundario'}
                onClick={() => onSelecionar(trecho.id)}
                disabled={ativo}
              >
                {ativo ? 'Trecho atual' : 'Selecionar'}
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
