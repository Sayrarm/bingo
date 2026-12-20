import { useState, useEffect } from 'react'
import { loadCells, saveCells } from './storage'
import './App.css'

const FREE_INDEX = 4 // центр сетки 3×3

const initialCells = Array.from({ length: 9 }, (_, i) => ({
    id: i,
    text: i === FREE_INDEX ? 'FREE' : '',
    free: i === FREE_INDEX,
}))

export default function App() {
    // при первом рендере пробуем взять данные из localStorage
    const [cells, setCells] = useState(() => loadCells() ?? initialCells)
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

    const clear = () => {
        setCells((prev) =>
            prev.map((c) => (c.id === activeId ? { ...c, text: '' } : c))
        )
        closeModal()
    }

    return (
        <div className="app">
            <h1>Bingo 3×3</h1>
            <p className="hint">Нажми на клетку, чтобы заполнить её</p>

            <div className="grid">
                {cells.map((cell) => (
                    <button
                        key={cell.id}
                        className={`cell ${cell.free ? 'cell-free' : ''} ${cell.text && !cell.free ? 'cell-filled' : ''}`}
                        onClick={() => openModal(cell)}
                        disabled={cell.free}
                    >
                        {cell.free ? '★' : cell.text}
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
                            <button className="btn-secondary" onClick={clear}>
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