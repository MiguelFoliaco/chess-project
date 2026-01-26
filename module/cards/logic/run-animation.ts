import { drawSprite } from "@/module/assets/utils/animate-sprite"
import jacpotAnimation from '@/module/assets/sprites/cards/efects/revive_jacpot_animation.png'
import { pieceByName } from "@/module/assets";

type Args = {
    canvas?: {
        width?: number;
        height?: number;
    };
    frameWidth?: number;
    frameHeight?: number;
    fps?: number;
    loop?: boolean;
};


export const runAnimationRevive = (piece: string, options?: Args,) => {
    const keys = piece.split('')
    const pieceKey = keys[0] + keys[1].toUpperCase()
    const _piece = pieceByName[pieceKey as keyof typeof pieceByName]

    const sprite = drawSprite({
        src: jacpotAnimation.src,
        frameHeight: 31,
        frameWidth: 60,
        fps: 10,
        loop: false,
        onFinished() {
            container.appendChild(imagePieceRevive);

        },
        ...options
    });
    const container: HTMLDivElement = document.createElement('div');
    const imagePieceRevive = document.createElement('img');
    imagePieceRevive.src = _piece
    imagePieceRevive.style.width = '180px';
    imagePieceRevive.style.height = '180px';
    imagePieceRevive.style.imageRendering = 'pixelated';
    imagePieceRevive.classList.add('piece-animation-revive')

    sprite.canvas.style.width = '600px'
    sprite.canvas.style.height = '310px';
    sprite.canvas.style.imageRendering = 'pixelated';

    // container.appendChild(imagePieceRevive)
    container.appendChild(sprite.canvas);

    return {
        container: container,
        start: sprite.start
    }
}