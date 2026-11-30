import { useState } from 'react'
import { GRAVIDADES, TIPOS } from '../data/opcoes.js'

const VAZIO = { tipo: 'vegetacao', descricao: '', gravidade: 'media' }

// O formulário só junta tipo, descrição e gravidade.
// trechoId, data, hora e status são carimbados no App, como a aferição do CardioIA.
export default function FormOcorrencia({ trecho, onSalvar }) {
  const [form, setForm] = useState(VAZIO)
  const [erro, setErro] = useState('')

  function alterar(evento) {
    const { name, value } = evento.target
    setForm({ ...form, [name]: value })
  }

  function enviar(evento) {
    evento.preventDefault()
    const descricao = form.descricao.trim()

    if (descricao.length < 5) {
      setErro('Descreva a ocorrência (mínimo de 5 caracteres).')
      return
    }

    onSalvar({ tipo: form.tipo, descricao, gravidade: form.gravidade })
    setForm(VAZIO)
    setErro('')
  }

  return (
    <form className="bloco formulario" onSubmit={enviar}>
      <h3>
        Registrar ocorrência em {trecho.rodovia} · km {trecho.kmInicial} ao {trecho.kmFinal}
      </h3>
      <div className="campos">
        <label className="campo">
          Tipo
          <select name="tipo" value={form.tipo} onChange={alterar}>
            {TIPOS.map((opcao) => (
              <option key={opcao.valor} value={opcao.valor}>
                {opcao.rotulo}
              </option>
            ))}
          </select>
        </label>
        <label className="campo">
          Gravidade
          <select name="gravidade" value={form.gravidade} onChange={alterar}>
            {GRAVIDADES.map((opcao) => (
              <option key={opcao.valor} value={opcao.valor}>
                {opcao.rotulo}
              </option>
            ))}
          </select>
        </label>
        <label className="campo campo-largo">
          Descrição
          <textarea
            name="descricao"
            value={form.descricao}
            onChange={alterar}
            placeholder="Ex.: galhos encobrindo a placa de velocidade no km 9"
          />
        </label>
      </div>
      <div className="formulario-rodape">
        <button type="submit" className="link-acao">
          Registrar ocorrência
        </button>
        {erro && <p className="erro">{erro}</p>}
      </div>
    </form>
  )
}
