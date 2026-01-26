/* eslint-disable @next/next/no-img-element */
import React from 'react'
import btnBase from '../../assets/sprites/ui/btn-base.png'
import btnPrimary from '../../assets/sprites/ui/btn-blue.png'
import btnSecondary from '../../assets/sprites/ui/btn-secondary.png'
import btnError from '../../assets/sprites/ui/btn-error.png'

const size = 64

type Props = {
    onClick?: () => void
    children?: React.ReactNode
    disabled?: boolean
    title?: string
}

export const ButtonSquareBase = ({ onClick, children, disabled, title }: Props) => {
    return (
        <div role='button' title={title} onClick={onClick} className={`custom-btn relative transition-all hover:opacity-80 cursor-pointer active:scale-95 ${disabled && 'opacity-50 pointer-events-none'}`} style={{ width: size, height: size }}>
            <img className="absolute top-0 left-0 z-10 " src={btnBase.src} width={size} height={size} alt='back' />
            <div className='relative w-full h-full flex justify-center items-center z-20  text-neutral text-2xl'>
                {children}
            </div>
        </div>
    )
}
export const ButtonSquarePrimary = ({ onClick, children, disabled, title }: Props) => {
    return (
        <div role='button' title={title} onClick={onClick} className={`custom-btn relative transition-all hover:opacity-80 cursor-pointer active:scale-95 ${disabled && 'opacity-50 pointer-events-none'}`} style={{ width: size, height: size }}>
            <img className="absolute top-0 left-0 z-10 " src={btnPrimary.src} width={size} height={size} alt='back' />
            <div className='relative w-full h-full flex justify-center items-center z-20   text-2xl'>
                {children}
            </div>
        </div>
    )
}

export const ButtonSquareSecondary = ({ onClick, children, disabled, title }: Props) => {
    return (
        <div role='button' title={title} onClick={onClick} className={`custom-btn relative transition-all hover:opacity-80 cursor-pointer active:scale-95 ${disabled && 'opacity-50 pointer-events-none'}`} style={{ width: size, height: size }}>
            <img className="absolute top-0 left-0 z-10 " src={btnSecondary.src} width={size} height={size} alt='back' />
            <div className='relative w-full h-full flex justify-center items-center z-20  text-neutral text-2xl'>
                {children}
            </div>
        </div>
    )
}

export const ButtonSquareError = ({ onClick, children, disabled, title }: Props) => {
    return (
        <div role='button' title={title} onClick={onClick} className={`custom-btn relative transition-all hover:opacity-80 cursor-pointer active:scale-95 ${disabled && 'opacity-50 pointer-events-none'}`} style={{ width: size, height: size }}>
            <img className="absolute top-0 left-0 z-10 " src={btnError.src} width={size} height={size} alt='back' />
            <div className='relative w-full h-full flex justify-center items-center z-20  text-2xl'>
                {children}
            </div>
        </div>
    )
}