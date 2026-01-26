import { historyType } from "@/module/game/context/use-history";
import { Chess, PieceSymbol, Square } from "chess.js";

export const revert2turns = (chess: Chess, historyTwoLastMove: historyType[]) => {

    console.log("History: ", historyTwoLastMove)
    historyTwoLastMove.forEach((move) => {
        chess.remove(move.to as Square);
        chess.put({ type: move.piece as PieceSymbol, color: move.color }, move.from as Square);
        // chess.remove(move.piece)
    })

}

export const revert1turn = (chess: Chess) => {
    chess.undo();
    chess.setTurn(chess.turn() === 'w' ? 'b' : 'w');
}