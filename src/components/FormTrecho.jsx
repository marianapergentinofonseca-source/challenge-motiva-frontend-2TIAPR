import { useState } from 'react'

const VAZIO = { rodovia: '', nome: '', kmInicial: '', kmFinal: '', sentido: 'capital' }

// Formulário controlado: cada campo tem value (vem do estado) e onChange (atualiza o estado).
// Ele não gera id nem grava nada: só avisa o pai com onSalvar(dados).
export default function FormTrecho({ onSalvar }) {
  const [form, setForm] = useState(VAZIO)
  const [erro, setErro] = useState('')

  function alterar(evento) {
    const { name, value } = evento.target
    setForm({ ...form, [name]: value })
  }

  function enviar(evento) {
    evento.preventDefault()

    if (!form.rodovia.trim() || !form.nome.trim()) {
      setErro('Informe a rodovia e o nome dela.')
      return
    }
    if (form.kmInicial === '' || form.kmFinal === '') {
      setErro('Informe o km inicial e o km final.')
      return
    }

    const kmInicial = Number(form.kmInicial)
    const kmFinal = Number(form.kmFinal)
    if (kmInicial < 0 || kmFinal <= kmInicial) {
      setErro('O km final precisa ser maior que o km inicial.')
      return
    }

    onSalvar({
      rodovia: form.rodovia.trim().toUpperCase(),
      nome: form.nome.trim(),
      kmInicial,
      kmFinal,
      sentido: form.sentido,
    })
    setForm(VAZIO)
    setErro('')
  }

  return (
    <form className="bloco formulario" onSubmit={enviar}>
      <h3>Cadastrar trecho</h3>
      <div className="campos">
        <label className="campo">
          Rodovia
          <input name="rodovia" value={form.rodovia} onChange={alterar} placeholder="SP-280" />
        </label>
        <label className="campo">
          Nome da rodovia
          <input name="nome" value={form.nome} onChange={alterar} placeholder="Castello Branco" />
        </label>
        <label className="campo">
          Km inicial
          <input name="kmInicial" type="number" min="0" value={form.kmInicial} onChange={alterar} />
        </label>
        <label className="campo">
          Km final
          <input name="kmFinal" type="number" min="0" value={form.kmFinal} onChange={alterar} />
        </label>
        <label className="campo">
          Sentido
          <select name="sentido" value={form.sentido} onChange={alterar}>
            <option value="capital">Capital</option>
            <option value="interior">Interior</option>
            <option value="norte">Norte</option>
            <option value="sul">Sul</option>
            <option value="leste">Leste</option>
            <option value="oeste">Oeste</option>
          </select>
        </label>
      </div>
      <div className="formulario-rodape">
        <button type="submit" className="link-acao">
          Salvar trecho
        </button>
        {erro && <p className="erro">{erro}</p>}
      </div>
    </form>
  )
}
