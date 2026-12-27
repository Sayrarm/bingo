import { fontSizeFor } from '../utils/fontSize.js'
import styles from './Cell.module.css'

export default function Cell({ cell, onClick }) {
    const filled = cell.text || cell.image
    const classes = [
        styles.cell,
        filled ? styles.cellFilled : '',
        cell.image ? styles.cellHasImage : '',
        cell.crossed ? styles.cellCrossed : '',
    ].filter(Boolean).join(' ')

    return (
        <button
            className={classes}
            onClick={() => onClick(cell)}
            style={{ fontSize: cell.text ? fontSizeFor(cell.text) : undefined }}
        >
            {cell.image ? (
                <img src={cell.image.src} alt={cell.image.label} className={styles.cellImage} />
            ) : (
                cell.text
            )}
        </button>
    )
}