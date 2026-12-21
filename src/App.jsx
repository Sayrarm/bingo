import { useState, useEffect } from 'react'
import { loadCells, saveCells } from './storage'
import './App.css'

const COLS = 3
const ROWS = 4
const TOTAL = COLS * ROWS

const initialCells = Array.from({ length: TOTAL }, (_, i) => ({
    id: i,
    text: '',
}))

function fontSizeFor(text) {
    const len = text.length
    if (len <= 12) return '1.5rem'
    if (len <= 24) return '1rem'
    if (len <= 40) return '0.8rem'
    if (len <= 60) return '0.7rem'
    return '0.65rem'
}

export default function App() {
    const [cells, setCells] = useState(() => {
        const saved = loadCells()
        if (saved && saved.length === TOTAL) return saved
        return initialCells
    })
    const [activeId, setActiveId] = useState(null)
    const [draft, setDraft] = useState('')

    useEffect(() => {
        saveCells(cells)
    }, [cells])

    const openModal = (cell) => {
        setActiveId(cell.id)
        setDraft(cell.text)
    }

    const closeModal = () => {
        setActiveId(null)
        setDraft('')
    }

    const save = () => {
        setCells((prev) =>
            prev.map((c) => (c.id === activeId ? { ...c, text: draft.trim() } : c))
        )
        closeModal()
    }

    const clearCell = () => {
        setCells((prev) =>
            prev.map((c) => (c.id === activeId ? { ...c, text: '' } : c))
        )
        closeModal()
    }

    const clearAll = () => {
        if (!confirm('Точно очистить все клетки?')) return
        setCells(initialCells)
    }

    const filledCount = cells.filter((c) => c.text).length

    return (
        <div className="app">
            <h1>BINGO</h1>
            <p className="hint">
                Нажми на клетку, чтобы заполнить её
            </p>

            <div className="toolbar">
                <button
                    className="btn-secondary"
                    onClick={clearAll}
                    disabled={filledCount === 0}
                >
                    Очистить всё
                </button>
            </div>

            <div
                className="grid"
                style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}
            >
                {cells.map((cell) => (
                    <button
                        key={cell.id}
                        className={`cell ${cell.text ? 'cell-filled' : ''}`}
                        onClick={() => openModal(cell)}
                        style={{ fontSize: cell.text ? fontSizeFor(cell.text) : undefined }}
                    >
                        {cell.text}
                    </button>
                ))}
            </div>

            {activeId !== null && (
                <div className="overlay" onClick={closeModal}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h2>Заполнить клетку</h2>
                        <textarea
                            autoFocus
                            value={draft}
                            onChange={(e) => setDraft(e.target.value)}
                            placeholder="Напиши что-нибудь..."
                            rows={4}
                        />
                        <div className="actions">
                            <button className="btn-secondary" onClick={clearCell}>
                                Очистить
                            </button>
                            <button className="btn-secondary" onClick={closeModal}>
                                Отмена
                            </button>
                            <button className="btn-primary" onClick={save}>
                                Сохранить
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}