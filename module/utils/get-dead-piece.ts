import { Chess } from "chess.js"

type PieceCode = "p" | "r" | "n" | "b" | "q" | "k"

const ALL_PIECES: PieceCode[] = [
    "p", "p", "p", "p", "p", "p", "p", "p",
    "r", "r",
    "n", "n",
    "b", "b",
    "q",
    "k"
]


export const getDeadPieces = (chess: Chess) => {
    const turn = chess.turn() // "w" | "b"
    const board = chess.board()

    const alive: PieceCode[] = []

    for (const row of board) {
        for (const square of row) {
            if (square && square.color === turn) {
                alive.push(square.type)
            }
        }
    }

    const dead: PieceCode[] = []

    for (const piece of ALL_PIECES) {
        const index = alive.indexOf(piece)
        if (index !== -1) {
            alive.splice(index, 1)
        } else {
            dead.push(piece)
        }
    }

    return dead
}