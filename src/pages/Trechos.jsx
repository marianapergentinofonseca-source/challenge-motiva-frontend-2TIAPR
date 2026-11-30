import FormTrecho from '../components/FormTrecho.jsx'
import ListaTrechos from '../components/ListaTrechos.jsx'

export default function Trechos({
  trechos,
  trechoAtualId,
  ocorrencias,
  onSalvarTrecho,
  onSelecionarTrecho,
  onNavegar,
}) {
  return (
    <section>
      <h2>Trechos</h2>
      <p className="intro">
        Cadastre os trechos que a equipe acompanha e escolha o trecho atual. Toda
        ocorrência registrada fica presa ao trecho escolhido.
      </p>

      <FormTrecho onSalvar={onSalvarTrecho} />

      {trechoAtualId && (
        <p className="acoes">
          <button type="button" className="link-acao" onClick={() => onNavegar('ocorrencias')}>
            Ver ocorrências do trecho atual
          </button>
        </p>
      )}

      {trechos.length === 0 ? (
        <p className="vazio">Nenhum trecho cadastrado. Use o formulário acima para começar.</p>
      ) : (
        <ListaTrechos
          trechos={trechos}
          trechoAtualId={trechoAtualId}
          ocorrencias={ocorrencias}
          onSelecionar={onSelecionarTrecho}
        />
      )}
    </section>
  )
}
