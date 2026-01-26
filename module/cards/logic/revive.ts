import { getDeadPieces } from "@/module/utils/get-dead-piece"
import { Chess, Square } from "chess.js"

export const revivePiece = (chess: Chess) => {
    const dead = getDeadPieces(chess)
    if (dead.length === 0) return null

    const piece = dead[Math.floor(Math.random() * dead.length)]
    const color = chess.turn()


    // buscar casillas vacías
    const empties: string[] = []
    const files = ["a", "b", "c", "d", "e", "f", "g", "h"]
    chess.board().forEach((row, r) => {
        row.forEach((sq, f) => {
            if (!sq) {
                const rank = 8 - r
                empties.push(files[f] + rank)
            }
        })
    })

    if (!empties.length) return null

    const square = empties[Math.floor(Math.random() * empties.length)] as Square

    chess.put({ type: piece, color }, square)

    return { piece: color + piece, square }

}
