import { cards as c } from "../constant"
import { Card } from "../type"

// cards son las cartas que estan en la base de datos
export const randomCardSelected = (cards: Card[] = c) => {
    return cards[Math.floor(Math.random() * cards.length)]
}