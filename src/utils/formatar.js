export function formatarData(iso) {
  return new Date(iso).toLocaleString('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  })
}

export function somar(valores) {
  let total = 0
  for (const valor of valores) {
    total += valor
  }
  return total
}

// Troca o valor salvo ('media') pelo texto da tela ('Média').
// lista é TIPOS, GRAVIDADES ou STATUS, de src/data/opcoes.js.
export function rotuloDe(lista, valor) {
  const item = lista.find((opcao) => opcao.valor === valor)
  return item ? item.rotulo : valor
}
