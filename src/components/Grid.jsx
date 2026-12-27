import Cell from './Cell.jsx'

export default function Grid({ cells, onCellClick }) {
    return (
        <div
            className="grid"
            style={{ gridTemplateColumns: `repeat(3, 1fr)` }}
        >
            {cells.map((cell) => (
                <Cell key={cell.id} cell={cell} onClick={onCellClick} />
            ))}
        </div>
    )
}