'use client';

import { Dispatch, SetStateAction, useCallback, useEffect, useRef, useState } from "react";
import { Chess, Square } from "chess.js";
import backCard from '../../assets/sprites/cards/card_back.png'
import Image from "next/image";
import { randomCardSelected } from "@/module/cards/logic/random";
import { drawSprite } from "@/module/assets/utils/animate-sprite";
import { ButtonSquareBase, ButtonSquareError } from "../ui/button-square";
import { historyType, useHistory } from "../context/use-history";
import { useToast } from "@/module/common/hook/useToast";
import { useCards } from "../context/use-cards";
import { pieceByName } from "@/module/assets";

type args = {
    game: Chess;
    update: Dispatch<SetStateAction<Chess>>;
}

export const CardSelector = ({ game, update }: args) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const containerAnimation = useRef<HTMLDivElement>(null)
    const refImage = useRef<HTMLImageElement>(null)
    const [showAnimation, setShowAnimation] = useState(false)
    const { openToast } = useToast()
    const { cardSelected, setCardSelected } = useCards()
    const { history, getTwoLastItem } = useHistory()



    const startSelection = () => {
        if (cardSelected) return openToast('Ya hay una carta seleccionada', 'warning')
        if (history.length == 0) return openToast('No puedes seleccionar una carta sin hacer previamente un movimiento', 'warning')
        const _cardSelected = randomCardSelected();

        if (!containerRef.current) return;

        const sprite = drawSprite({
            src: _cardSelected.src,
            frameWidth: 60,
            frameHeight: 90,
            fps: 10,
            loop: true
        });
        setCardSelected(_cardSelected);
        sprite.canvas.style.width = "240px";
        sprite.canvas.style.height = "360px";
        sprite.canvas.style.imageRendering = "pixelated";

        containerRef.current.innerHTML = "";
        containerRef.current.appendChild(sprite.canvas);
        sprite.start();
    };

    const quitSelection = useCallback(() => {
        if (!containerRef.current) return;
        setCardSelected(null);
        containerRef.current.innerHTML = "";
    }, [setCardSelected]);

    const exce = () => {
        if (!cardSelected) return;
        if (!game) return;
        if (!cardSelected.exce) return;

        const newGame = new Chess(game.fen());
        newGame.loadPgn(game.pgn());

        if (cardSelected.title === 'Return 1') {
            cardSelected.exce(newGame);
        }

        if (cardSelected.title === 'Return 2') {
            cardSelected.exce(newGame, getTwoLastItem());
        }
        if (cardSelected.title === 'Revive Jackpot' && cardSelected.animation) {
            const pieceRevive = cardSelected.exce(newGame) as { piece: string, square: Square };
            if (pieceRevive) {

                const sprite = cardSelected.animation(pieceRevive.piece, {
                    loop: false
                });
                containerAnimation.current?.appendChild(sprite.container);
                setShowAnimation(true);
                sprite.start();
            }
            else {
                openToast('No hay piezas para revivir', 'warning')
            }
        }

        update(newGame);
        quitSelection();
    }

    const closeAnimation = useCallback(() => {
        setShowAnimation(false);
        if (!containerAnimation.current) return
        containerAnimation.current.innerHTML = '';
    }, [setShowAnimation])

    useEffect(() => {
        if (cardSelected == null) {
            quitSelection()

        }
    }, [cardSelected, quitSelection])

    return (
        <>
            <div
                style={{
                    transform: showAnimation ? 'translateY(0%)' : 'translateY(-100%)',
                    transition: '200ms ease-in-out'
                }}
                className=" fixed w-full h-full bg-black/40 top-0 left-0 z-30 flex justify-center items-center" >
                <div className="absolute top-4 right-4">
                    <ButtonSquareError onClick={closeAnimation}>
                        <p>X</p>
                    </ButtonSquareError>
                </div>
                <div
                    className="  "
                    ref={containerAnimation}
                />
            </div>
            <div className="flex flex-col gap-2 items-center h-full">
                <p className="cursor-pointer text-center text-2xl">Carta seleccionada</p>

                <div ref={containerRef} style={{ width: '240px', height: '360px' }} className=" flex justify-center items-center mt-4 bg-base-300 ">
                </div>
                {
                    !cardSelected &&
                    <p className=" cursor-pointer" >
                        Sin selección
                    </p>
                }
                <div className={`flex gap-2 opacity-0 transition-all ${cardSelected && 'opacity-100'}`}>
                    <ButtonSquareBase disabled={!cardSelected} title="Ejecutar carta" onClick={exce} >
                        <p  >
                            E
                        </p>
                    </ButtonSquareBase>

                    <ButtonSquareError disabled={!cardSelected} title="Quitar carta" onClick={quitSelection} >
                        <p>
                            Q
                        </p>
                    </ButtonSquareError>
                </div>
                {
                    cardSelected &&
                    <div className="w-full bg-base-200 p-2 px-3 mt-3">
                        <p className="text-white">Expliación de la carta:</p>
                        <p className="mt-2">{cardSelected?.description}</p>
                    </div>
                }

                <div className="w-full grid grid-cols-5 mt-auto border-t-2 border-base-content/50 h-[250px] px-10 pt-2">
                    <p className="col-span-5 text-center text-2xl">Tus cartas:</p>
                    {
                        Array.from({ length: 5 }).map((_, index) => (
                            <div key={index} onClick={startSelection} className={` grayscale`}>
                                <Image src={backCard} className="hover:-translate-y-5 transition-all cursor-pointer" width={80} height={120} alt='back' style={{ imageRendering: 'pixelated' }} />
                            </div>
                        ))
                    }
                </div>
            </div>
        </>
    );
};
