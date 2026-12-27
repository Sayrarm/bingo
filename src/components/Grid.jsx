import Cell from './Cell.jsx'
import styles from './Grid.module.css'

export default function Grid({ cells, onCellClick }) {
    return (
        <div
            className={styles.grid}
            style={{ gridTemplateColumns: `repeat(3, 1fr)` }}
        >
            {cells.map((cell) => (
                <Cell key={cell.id} cell={cell} onClick={onCellClick} />
            ))}
        </div>
    )
}