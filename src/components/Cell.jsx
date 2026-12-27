import { fontSizeFor } from '../utils/fontSize.js'

export default function Cell({ cell, onClick }) {
    const filled = cell.text || cell.image
    return (
        <button
            className={`cell ${filled ? 'cell-filled' : ''} ${cell.image ? 'cell-has-image' : ''} ${cell.crossed ? 'cell-crossed' : ''}`}
            onClick={() => onClick(cell)}
            style={{ fontSize: cell.text ? fontSizeFor(cell.text) : undefined }}
        >
            {cell.image ? (
                <img src={cell.image.src} alt={cell.image.label} className="cell-image" />
            ) : (
                cell.text
            )}
        </button>
    )
}