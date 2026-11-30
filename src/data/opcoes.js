// Valores aceitos em cada ocorrência. O formulário, o filtro e o Selo
// leem estas listas, então o texto gravado é sempre o mesmo.
// valor: o que fica salvo no localStorage. rotulo: o que aparece na tela.

export const TIPOS = [
  { valor: 'vegetacao', rotulo: 'Vegetação' },
  { valor: 'buraco', rotulo: 'Buraco' },
  { valor: 'sinalizacao', rotulo: 'Sinalização' },
  { valor: 'outro', rotulo: 'Outro' },
]

export const GRAVIDADES = [
  { valor: 'baixa', rotulo: 'Baixa' },
  { valor: 'media', rotulo: 'Média' },
  { valor: 'alta', rotulo: 'Alta' },
]

export const STATUS = [
  { valor: 'aberta', rotulo: 'Aberta' },
  { valor: 'em-atendimento', rotulo: 'Em atendimento' },
  { valor: 'resolvida', rotulo: 'Resolvida' },
]
