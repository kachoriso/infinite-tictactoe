import React from 'react';
import styles from './GameInfo.module.css';

export function GameInfo({ turn, winner, onReset }) {
    return (
        <div className={styles.info}>
            {winner ? (
                <div className={styles.winner}>
                    Winner: <span className={styles[winner]}>{winner}</span>
                </div>
            ) : (
                <div className={styles.turn}>
                    Turn: <span className={styles[turn]}>{turn}</span>
                </div>
            )}
            <button className={styles.reset} onClick={onReset}>
                Reset Game
            </button>
        </div>
    );
}
