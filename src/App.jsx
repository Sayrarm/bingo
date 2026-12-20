import { useState, useEffect } from 'react'
import { loadCells, saveCells } from './storage'
import './App.css'

const SIZE = 4
const TOTAL = SIZE * SIZE

const initialCells = Array.from({ length: TOTAL }, (_, i) => ({
    id: i,
    text: '',
}))

export default function App() {
    const [cells, setCells] = useState(() => {
        const saved = loadCells()
        if (saved && saved.length === TOTAL) return saved
        return initialCells
    })
    const [activeId, setActiveId] = useState(null)
    const [draft, setDraft] = useState('')

    // сохраняем при каждом изменении cells
    useEffect(() => {
        saveCells(cells)
    }, [cells])

    const openModal = (cell) => {
        if (cell.free) return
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
            <h1>Bingo {SIZE}×{SIZE}</h1>
            <p className="hint">
                Нажми на клетку, чтобы заполнить её · заполнено {filledCount} из {TOTAL}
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
                style={{ gridTemplateColumns: `repeat(${SIZE}, 1fr)` }}
            >
                {cells.map((cell) => (
                    <button
                        key={cell.id}
                        className={`cell ${cell.text ? 'cell-filled' : ''}`}
                        onClick={() => openModal(cell)}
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