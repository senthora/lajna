import * as React from 'react'
import styles from './Button.module.css'

type Variant = 'primary' | 'secondary'

type Props = {
    children: React.ReactNode
    variant?: Variant
    disabled?: boolean
    onClick?: () => void
}

export const Button = ({
    children,
    variant = 'primary',
    disabled = false,
    onClick,
}: Props) => {
    return (
        <button
            type="button"
            disabled={disabled}
            className={`${styles.button} ${styles[variant]}`}
            onClick={onClick}
        >
            {children}
        </button>
    )
}
