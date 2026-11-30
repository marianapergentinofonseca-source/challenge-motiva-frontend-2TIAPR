import { TIPOS } from '../data/opcoes.js'
import { rotuloDe } from './formatar.js'

// Regra do grupo: 3 ou mais ocorrências de gravidade alta ainda não
// resolvidas no mesmo trecho disparam o alerta do painel.
export const LIMITE_GRAVES = 3

// Recebe só as ocorrências do trecho atual e devolve o resumo do painel.
// Não desenha tela: quem desenha é o PainelTrecho.
export function analisarTrecho(ocorrencias) {
    const total = ocorrencias.length
    const graves = ocorrencias.filter((item) => item.gravidade === 'alta').length
    const gravesPendentes = ocorrencias.filter(
        (item) => item.gravidade === 'alta' && item.status !== 'resolvida',
    ).length
    const resolvidas = ocorrencias.filter((item) => item.status === 'resolvida').length

    // Conta quantas vezes cada tipo aparece: { vegetacao: 2, buraco: 1 }
    const contagem = {}
    for (const item of ocorrencias) {
        contagem[item.tipo] = (contagem[item.tipo] ?? 0) + 1
    }

    let tipoFrequente = 'Nenhuma ocorrência'
    let maior = 0
    for (const tipo in contagem) {
        if (contagem[tipo] > maior) {
            maior = contagem[tipo]
            tipoFrequente = rotuloDe(TIPOS, tipo)
        }
    }

    return {
        total,
        graves,
        gravesPendentes,
        resolvidas,
        tipoFrequente,
        alerta: gravesPendentes >= LIMITE_GRAVES,
    }
}
