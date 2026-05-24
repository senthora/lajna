import * as React from 'react'
import styles from './Button.module.css'

type Props = {
    children: React.ReactNode
    disabled?: boolean
    onClick?: () => void
}

export const Button = ({
    children,
    disabled = false,
    onClick,
}: Props) => {
    return (
        <button
            type="button"
            disabled={disabled}
            className={styles.button}
            onClick={onClick}
        >
            {children}
        </button>
    )
}
