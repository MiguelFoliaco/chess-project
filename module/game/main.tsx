'use client';

import { useEffect, useState } from "react";
import { Chess } from "chess.js";
import { Chessboard, PieceDropHandlerArgs } from "react-chessboard";
import { pieces } from "../assets";
import { CardSelector } from "./left/card-selector";
import { TurnPanel } from "./right/turn-panel";
import { useToast } from "../common/hook/useToast";

const whiteTurns = ['wP', 'wN', 'wB', 'wR', 'wQ', 'wK']


export const Maingame = () => {
    const [game, setGame] = useState(new Chess());
    const [checked, setChecked] = useState<string>('')
    const { openToast } = useToast()
    // const [loading, setLoading] = useState(true)

    const onDrop = (args: PieceDropHandlerArgs) => {
        if (game.isGameOver()) {
            alert("Game Over winner: " + game.turn())
            return false
        }
        const turn = game.turn()
        if (whiteTurns.includes(args.piece.pieceType) && turn === 'b' || !whiteTurns.includes(args.piece.pieceType) && turn === 'w') {
            openToast('Es el turno de las ' + (turn != 'b' ? 'Blancas' : 'Negras'), 'warning')
            return false
        }
        if (args.sourceSquare === args.targetSquare) return false;

        const gameCopy = new Chess(game.fen());

        const move = gameCopy.move({
            from: args.sourceSquare,
            to: args.targetSquare!,
            promotion: "q"
        });

        if (move === null) {
            return false; // cancela el movimiento visualmente
        }

        setGame(gameCopy);
        showCheck(gameCopy)
        return true; // permite el movimiento
    }




    const showCheck = (game: Chess) => {
        if (!game.inCheck()) return setChecked('');

        const board = game.board()
        let kingSquare = ''

        const attackedColor = game.turn() !== 'w' ? 'b' : 'w'
        const files = ["a", "b", "c", "d", "e", "f", "g", "h"]

        board.forEach((row, r) => {
            row.forEach((sq, f) => {
                if (sq && sq.type === "k" && sq.color === attackedColor) {
                    kingSquare = `${files[f]}${8 - r}`
                }
            })
        })

        setChecked(kingSquare)
    }


    return (
        <>

            <div className="flex items-center justify-between h-screen overflow-y-hidden bg-base-100">
                <div className="w-[30%]  h-full p-4">
                    <TurnPanel game={game} update={setGame} />
                </div>
                <div style={{ width: 800 }}>
                    <Chessboard
                        options={{
                            position: game.fen(),
                            onPieceDrop: onDrop,
                            pieces: pieces,
                            darkSquareStyle: {
                                backgroundColor: '#2b0803',
                            },
                            lightSquareStyle: {
                                backgroundColor: '#e3baac',
                            },
                            squareStyles: {
                                [checked]: {
                                    backgroundColor: '#E84848'
                                }
                            }
                        }}
                    />
                </div>
                <div className="w-[30%] h-full p-4">
                    <CardSelector game={game} update={setGame} />
                </div>
            </div>

        </>
    )
}