import { GRAVIDADES } from '../data/opcoes.js'
import { rotuloDe } from '../utils/formatar.js'

// Uma prop só: gravidade ('baixa', 'media' ou 'alta').
// A classe muda com o valor, e o CSS pinta cada uma de uma cor.
export default function Selo({ gravidade }) {
    return (
        <span className={`selo selo-${gravidade}`}>
            {rotuloDe(GRAVIDADES, gravidade)}
        </span>
    )
}
