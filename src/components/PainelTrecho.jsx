import { analisarTrecho, LIMITE_GRAVES } from '../utils/analisarTrecho.js'

// O cálculo mora em utils/analisarTrecho.js. Este componente só mostra.
export default function PainelTrecho({ trecho, ocorrencias }) {
  const resumo = analisarTrecho(ocorrencias)

  return (
    <div className="bloco">
      <h3>
        Painel do trecho · {trecho.rodovia} km {trecho.kmInicial} ao {trecho.kmFinal}
      </h3>

      {resumo.alerta && (
        <p className="alerta" role="alert">
          Atenção: {resumo.gravesPendentes} ocorrências de gravidade alta sem solução
          neste trecho (limite: {LIMITE_GRAVES}). Priorize o atendimento.
        </p>
      )}

      <dl className="indicadores">
        <div className="ind ind-navy">
          <dt>Total</dt>
          <dd>{resumo.total}</dd>
        </div>
        <div className="ind ind-ambar">
          <dt>Gravidade alta</dt>
          <dd>{resumo.graves}</dd>
        </div>
        <div className="ind ind-teal">
          <dt>Tipo mais frequente</dt>
          <dd className="ind-texto">{resumo.tipoFrequente}</dd>
        </div>
        <div className="ind ind-ceu">
          <dt>Resolvidas</dt>
          <dd>{resumo.resolvidas}</dd>
        </div>
      </dl>
    </div>
  )
}
