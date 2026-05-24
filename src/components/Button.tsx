import * as React from 'react'
import styles from './Button.module.css'

type Props = {
    children: React.ReactNode
    className?: string
    disabled?: boolean
    onClick?: () => void
}

export const Button = ({
    children,
    className = '',
    disabled = false,
    onClick,
}: Props) => {
    return (
        <button
            type="button"
            disabled={disabled}
            className={`${styles.button} ${className}`}
            onClick={onClick}
        >
            {children}
        </button>
    )
}
