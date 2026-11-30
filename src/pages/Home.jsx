import PainelGraficos from '../components/PainelGraficos.jsx'
import TabelaTrechos from '../components/TabelaTrechos.jsx'
import { plataforma } from '../data/plataforma.js'

export default function Home({ trechos, ocorrencias, onNavegar }) {
  const emAtencao = trechos.filter((trecho) => trecho.atencao).length
  const abertas = ocorrencias.filter((item) => item.status !== 'resolvida').length

  return (
    <section className="painel">
      <div className="abertura">
        <h2>{plataforma.problemaTitulo}</h2>
        <p className="lead">{plataforma.problemaTexto}</p>
        <p className="meta">
          {plataforma.usuario}. {plataforma.resumo}
        </p>
        <p className="acoes">
          <button type="button" className="link-acao" onClick={() => onNavegar('trechos')}>
            Cadastrar ou escolher trecho
          </button>
          <button
            type="button"
            className="link-acao secundario"
            onClick={() => onNavegar('ocorrencias')}
          >
            Registrar ocorrência
          </button>
        </p>
      </div>

      <dl className="indicadores">
        <div className="ind ind-navy">
          <dt>Trechos na malha</dt>
          <dd>{trechos.length}</dd>
        </div>
        <div className="ind ind-ambar">
          <dt>Em atenção</dt>
          <dd>{emAtencao}</dd>
        </div>
        <div className="ind ind-teal">
          <dt>Ocorrências registradas</dt>
          <dd>{ocorrencias.length}</dd>
        </div>
        <div className="ind ind-ceu">
          <dt>Ainda não resolvidas</dt>
          <dd>{abertas}</dd>
        </div>
      </dl>

      <PainelGraficos />
      <TabelaTrechos trechos={trechos} />
    </section>
  )
}
