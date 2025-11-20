import React from 'react';
import styles from './Cell.module.css';

export function Cell({ value, onClick, isOldest, isNextToRemove }) {
    return (
        <button
            className={`${styles.cell} ${value ? styles[value] : ''} ${isOldest ? styles.oldest : ''} ${isNextToRemove ? styles.nextToRemove : ''}`}
            onClick={onClick}
            disabled={!!value}
        >
            {value}
        </button>
    );
}
