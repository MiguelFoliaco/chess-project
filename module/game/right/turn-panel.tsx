'use client'
import { Chess } from "chess.js"
import peonWhite from '../../assets/sprites/pieces/0/peon.png'
import peonBlack from '../../assets/sprites/pieces/0/black_peon.png'
import Image from "next/image"
import { useEffect } from "react"
import { pieceByName } from "@/module/assets"
import { IoArrowForward } from "react-icons/io5"
import { useHistory } from "../context/use-history"
import { useCards } from "../context/use-cards"


type Args = {
    game: Chess;
    update: (game: Chess) => void
}

const turnByImage = {
    'w': peonWhite,
    'b': peonBlack
}


export const TurnPanel = ({ game, update }: Args) => {

    const { addHistory, history, resetHistory } = useHistory()
    const { setCardSelected } = useCards()
    const currentTurn = game.turn();

    useEffect(() => {
        if (game) {
            const _history = game.history({ verbose: true });
            if (_history.length === 0) return
            addHistory({
                from: _history[0].from,
                to: _history[0].to,
                piece: _history[0].piece,
                color: _history[0].color
            })
        }
    }, [game, addHistory])

    const reset = () => {
        const gameNew = new Chess();
        update(gameNew);
        resetHistory();
        setCardSelected(null);
    }

    return (
        <div
            className='flex flex-col gap-2 items-center h-full'
        >
            <p className="cursor-pointer text-center text-2xl">Información de la partida:</p>


            <div className="relative flex justify-center items-center mt-4 bg-base-300 w-full h-fit py-4 ">
                <div className='w-3 h-3 bg-base-100 absolute top-0 left-0'></div>
                <div className='w-3 h-3 bg-base-100 absolute top-0 right-0'></div>
                <div className='w-3 h-3 bg-base-100 absolute bottom-0 left-0'></div>
                <div className='w-3 h-3 bg-base-100 absolute bottom-0 right-0'></div>
                <div className='flex gap-2 items-center'>
                    <p className="cursor-pointer text-center text-2xl">Turno Actual:</p>
                    <Image src={turnByImage[currentTurn]} alt={currentTurn} className="w-16 h-16" width={100} height={100} />
                </div>
            </div>
            <div className="relative flex flex-col mt-4 bg-base-300 w-full 3xl:h-[300px] 2xl:h-[200px] p-5 ">
                <div className='w-3 h-3 bg-base-100 absolute top-0 left-0'></div>
                <div className='w-3 h-3 bg-base-100 absolute top-0 right-0'></div>
                <div className='w-3 h-3 bg-base-100 absolute bottom-0 left-0'></div>
                <div className='w-3 h-3 bg-base-100 absolute bottom-0 right-0'></div>

                <p className="">Historial de la partida:</p>

                <div className="flex flex-col gap-2 mt-auto overflow-y-scroll border-base-100  border-2 2xl:h-[150px] 3xl:h-[250px] ">
                    {
                        history.length === 0 &&
                        <p className="text-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">Sin registros aun</p>
                    }
                    {
                        history.map((move, index) => (
                            <div key={index} className={`p-2 ${index % 2 != 0 ? 'bg-base-200' : 'bg-base-100'} flex gap-3 cursor-pointer`}>
                                <Image src={pieceByName[`${move.color}${move.piece.toUpperCase()}` as keyof typeof pieceByName]} alt={move.color} width={20} height={20} />
                                <span className=" flex gap-3 items-center" >{move.from} <IoArrowForward />  {move.to}</span>
                            </div>
                        )
                        )
                    }
                </div>



            </div>
            {
                process.env.NODE_ENV === 'development' &&
                <div className="bg-base-300 p-5 w-full">
                    <p className="mb-4">Debug options: <span className="opacity-50">[is only visible in development]</span></p>
                    <button className="btn btn-neutral w-full" onClick={reset}>Reset game</button>
                </div>
            }
        </div >
    )
}
