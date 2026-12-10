import type { ReactNode } from 'react';

interface Props {
    open: boolean
    width?: number
    height?: number
    children: ReactNode
}

export const Modal = ({ open, width = 40, height = 40, children }: Props) => {
    if (!open) return null;
    
    return (
        <div style={{ width: `${width}%`, height: `${height}%`}}>
            {children}
        </div>
    )
}