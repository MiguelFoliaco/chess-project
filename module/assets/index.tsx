'use client';
/* eslint-disable @next/next/no-img-element */
import { PieceRenderObject } from "react-chessboard";

// black negro
import wp from './sprites/pieces/0/peon.png'
import wr from './sprites/pieces/0/torre.png'
import wB from './sprites/pieces/0/arfil.png'
import wN from './sprites/pieces/0/caballo.png'
import wQ from './sprites/pieces/0/reina.png'
import wK from './sprites/pieces/0/rey.png'

// black
import bK from './sprites/pieces/0/black_rey.png'
import bQ from './sprites/pieces/0/black_reina.png'
import bN from './sprites/pieces/0/black_caballo.png'
import bB from './sprites/pieces/0/black_arfil.png'
import bR from './sprites/pieces/0/black_torre.png'
import bP from './sprites/pieces/0/black_peon.png'

/*
Rey: King (K)
Dama/Reina: Queen (Q)
Torre: Rook (R)
Alfil: Bishop (B)
Caballo: Knight (N)
Peón: Pawn (P) 
*/
export const pieces: PieceRenderObject = {
    // Negras
    wP: () => <img alt={'wp'} style={{ imageRendering: 'pixelated' }} className="w-full h-full " src={wp.src} />,
    wR: () => <img alt={'wr'} style={{ imageRendering: 'pixelated' }} className="w-full h-full " src={wr.src} />,
    wB: () => <img alt={'wB'} style={{ imageRendering: 'pixelated' }} className="w-full h-full " src={wB.src} />,
    wN: () => <img alt={'wN'} style={{ imageRendering: 'pixelated' }} className="w-full h-full " src={wN.src} />,
    wQ: () => <img alt={'wQ'} style={{ imageRendering: 'pixelated' }} className="w-full h-full " src={wQ.src} />,
    wK: () => <img alt={'wK'} style={{ imageRendering: 'pixelated' }} className="w-full h-full " src={wK.src} />,

    // Negras
    bP: () => <img alt={'bK'} style={{ imageRendering: 'pixelated' }} className="w-full h-full" src={bP.src} />,
    bR: () => <img alt={'br'} style={{ imageRendering: 'pixelated' }} className="w-full h-full" src={bR.src} />,
    bB: () => <img alt={'bB'} style={{ imageRendering: 'pixelated' }} className="w-full h-full" src={bB.src} />,
    bN: () => <img alt={'bN'} style={{ imageRendering: 'pixelated' }} className="w-full h-full" src={bN.src} />,
    bQ: () => <img alt={'bQ'} style={{ imageRendering: 'pixelated' }} className="w-full h-full" src={bQ.src} />,
    bK: () => <img alt={'bK'} style={{ imageRendering: 'pixelated' }} className="w-full h-full" src={bK.src} />,
}

export const pieceByName = {
    wP: wp.src,
    wR: wr.src,
    wB: wB.src,
    wN: wN.src,
    wQ: wQ.src,
    wK: wK.src,
    bP: bP.src,
    bR: bR.src,
    bB: bB.src,
    bN: bN.src,
    bQ: bQ.src,
    bK: bK.src,
}

