import styles from './Button.module.css'
import * as React from "react";

type ButtonVariant = 'primary' | 'secondary'

type Props = {
    children: React.ReactNode
    variant?: ButtonVariant
    onClick?: () => void
}

export const Button = ({
    children,
    variant = 'primary',
    onClick,
}: Props) => {
    return (
        <button
            className={`${styles.button} ${styles[variant]}`}
            onClick={onClick}
        >
            {children}
        </button>
    )
}
