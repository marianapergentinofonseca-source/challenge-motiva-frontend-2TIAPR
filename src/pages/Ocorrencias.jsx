import FormOcorrencia from '../components/FormOcorrencia.jsx'
import ListaOcorrencias from '../components/ListaOcorrencias.jsx'
import PainelTrecho from '../components/PainelTrecho.jsx'

// trecho: o trecho atual (ou null). ocorrencias: só as desse trecho.
export default function Ocorrencias({
  trecho,
  ocorrencias,
  onSalvarOcorrencia,
  onAtualizarStatus,
  onNavegar,
}) {
  if (!trecho) {
    return (
      <section>
        <h2>Ocorrências</h2>
        <p className="vazio">
          Nenhum trecho selecionado. Escolha um trecho para registrar e consultar ocorrências.
        </p>
        <p className="acoes">
          <button type="button" className="link-acao" onClick={() => onNavegar('trechos')}>
            Escolher trecho
          </button>
        </p>
      </section>
    )
  }

  return (
    <section>
      <h2>Ocorrências</h2>
      <p className="intro">
        Trecho atual: <strong>{trecho.rodovia} · {trecho.nome}</strong>, km {trecho.kmInicial}{' '}
        ao {trecho.kmFinal}, sentido {trecho.sentido}. Aqui aparecem só as ocorrências deste
        trecho.
      </p>

      <PainelTrecho trecho={trecho} ocorrencias={ocorrencias} />
      <FormOcorrencia trecho={trecho} onSalvar={onSalvarOcorrencia} />
      {/* key={trecho.id}: ao trocar de trecho, os filtros voltam para "Todas" */}
      <ListaOcorrencias
        key={trecho.id}
        ocorrencias={ocorrencias}
        onAtualizarStatus={onAtualizarStatus}
      />
    </section>
  )
}
