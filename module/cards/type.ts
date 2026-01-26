/* eslint-disable @typescript-eslint/no-explicit-any */
import { Chess } from "chess.js";

export type CardRarety = 'common' | 'rare' | 'epic' | 'legendary';
export type Category = 'post-move' | 'pre-move';
export type Type = 'buff' | 'neutral' | 'debuff';
export type Excecute = 'automatic' | 'Manual';

type OptionAnimation = {
    canvas?: {
        width?: number;
        height?: number;
    };
    frameWidth?: number;
    frameHeight?: number;
    fps?: number;
    loop?: boolean;
};

export interface Card {
    rarety: CardRarety;
    category: Category;
    type: Type;
    excecute: Excecute;
    title: string;
    description: string;
    src: string;
    exce?: (chess: Chess, args?: any) => any | Promise<any>;
    animation?: (args: any, options?: OptionAnimation) => { container: HTMLDivElement, start: () => void };
}