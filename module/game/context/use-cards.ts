import { Card } from "@/module/cards/type"
import { create } from "zustand"

type ICardsContext = {
    cards: Card[]
    setCards: (cards: Card[]) => void
    cardSelected: Card | null
    setCardSelected: (card: Card | null) => void
}

export const useCards = create<ICardsContext>(set => ({
    cards: [],
    setCards: (cards) => set({ cards }),
    cardSelected: null,
    setCardSelected: (card) => set({ cardSelected: card }),
}))