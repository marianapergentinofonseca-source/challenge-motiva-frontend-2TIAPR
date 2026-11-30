import { trechos as trechosIniciais } from '../data/trechos.js'
import { ocorrencias as ocorrenciasIniciais } from '../data/ocorrencias.js'

// Chave deste projeto no localStorage. Um objeto só, não três chaves soltas:
// { trechos: [...], trechoAtualId: '...', ocorrencias: [...] }
const CHAVE = 'motiva-app-dados-v1'

function dadosDeExemplo() {
  return {
    trechos: trechosIniciais,
    trechoAtualId: trechosIniciais[0]?.id ?? null,
    ocorrencias: ocorrenciasIniciais,
  }
}

// Chamada uma vez só, na criação do estado do App.
export function carregarDados() {
  try {
    const texto = localStorage.getItem(CHAVE)
    if (!texto) return dadosDeExemplo()

    const dados = JSON.parse(texto)
    return {
      trechos: Array.isArray(dados.trechos) ? dados.trechos : [],
      trechoAtualId: dados.trechoAtualId ?? null,
      ocorrencias: Array.isArray(dados.ocorrencias) ? dados.ocorrencias : [],
    }
  } catch {
    // JSON corrompido ou localStorage bloqueado: começa pelos dados de exemplo.
    return dadosDeExemplo()
  }
}

// Chamada pelo useEffect do App a cada mudança no estado.
export function salvarDados(dados) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(dados))
  } catch {
    // Armazenamento cheio ou bloqueado: a tela continua funcionando sem salvar.
  }
}
