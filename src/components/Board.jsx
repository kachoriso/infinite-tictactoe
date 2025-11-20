import React from 'react';
import { Cell } from './Cell';
import styles from './Board.module.css';

export function Board({ board, onCellClick, nextToRemoveIndex }) {
    return (
        <div className={styles.board}>
            {board.map((value, index) => (
                <Cell
                    key={index}
                    value={value}
                    onClick={() => onCellClick(index)}
                    isNextToRemove={index === nextToRemoveIndex}
                />
            ))}
        </div>
    );
}
