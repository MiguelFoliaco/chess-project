import { Card } from "./type";
import reviveCard from '../assets/sprites/cards/revive_pos_buff_exce.png'
import return2 from '../assets/sprites/cards/revertir_2_pos_buff_exce.png'
import return1 from '../assets/sprites/cards/revertir_1_pos_buff_exce.png'
import { revert1turn, revert2turns } from "./logic/reverts";
import { revivePiece } from "./logic/revive";
import { runAnimationRevive } from "./logic/run-animation";

export const cards: Card[] = [
    {
        category: 'post-move',
        description: 'Revive una ficha despuesta de realizar tu jugada.\n Esta ficha sera aleatoria.',
        rarety: 'legendary',
        excecute: 'Manual',
        title: 'Revive Jackpot',
        type: 'buff',
        src: reviveCard.src,
        exce: revivePiece,
        animation: runAnimationRevive
    },
    {
        category: 'post-move',
        description: 'Retrocede dos el movimiento de una ficha 2 turnos. Puede ser tus propias fichas o de la oponente.',
        rarety: 'common',
        excecute: 'Manual',
        title: 'Return 2',
        type: 'buff',
        src: return2.src,
        exce: revert2turns
    },
    {
        category: 'post-move',
        description: 'Retrocede dos el movimiento de una ficha 1 turno. Puede ser tus propias fichas o de la oponente.',
        rarety: 'common',
        excecute: 'Manual',
        title: 'Return 1',
        type: 'buff',
        src: return1.src,
        exce: revert1turn
    }
]