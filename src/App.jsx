import { useState, useEffect, useRef } from 'react'
import { loadCells, saveCells } from './storage'
import { IMAGES } from './images'
import './App.css'
import ScreenshotButton from './ScreenshotButton'

const COLS = 3
const ROWS = 4
const TOTAL = COLS * ROWS

const initialCells = Array.from({ length: TOTAL }, (_, i) => ({
    id: i,
    text: '',
    image: null, // { id, src, label } | null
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
    const [draftImage, setDraftImage] = useState(null)
    const [mode, setMode] = useState('text') // 'text' | 'image'
    const gridRef = useRef(null)

    useEffect(() => {
        saveCells(cells)
    }, [cells])

    const openModal = (cell) => {
        setActiveId(cell.id)
        setDraft(cell.text)
        setDraftImage(cell.image)
        setMode(cell.image ? 'image' : 'text')
    }

    const closeModal = () => {
        setActiveId(null)
        setDraft('')
        setDraftImage(null)
    }

    const save = () => {
        setCells((prev) =>
            prev.map((c) => {
                if (c.id !== activeId) return c
                if (mode === 'image') {
                    return { ...c, text: '', image: draftImage }
                }
                return { ...c, text: draft.trim(), image: null }
            })
        )
        closeModal()
    }

    const clearCell = () => {
        setCells((prev) =>
            prev.map((c) => (c.id === activeId ? { ...c, text: '', image: null } : c))
        )
        closeModal()
    }

    const clearAll = () => {
        if (!confirm('Точно очистить все клетки?')) return
        setCells(initialCells)
    }

    const filledCount = cells.filter((c) => c.text || c.image).length

    return (
        <div className="app">
            <p className="hint">Нажми на клетку, чтобы заполнить её</p>

            <div ref={gridRef} className="capture-area">
                <h1>BINGO</h1>

                <div
                    className="grid"
                    style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}
                >
                    {cells.map((cell) => (
                        <button
                            key={cell.id}
                            className={`cell ${cell.text || cell.image ? 'cell-filled' : ''} ${cell.image ? 'cell-has-image' : ''}`}
                            onClick={() => openModal(cell)}
                            style={{ fontSize: cell.text ? fontSizeFor(cell.text) : undefined }}
                        >
                            {cell.image ? (
                                <img src={cell.image.src} alt={cell.image.label} className="cell-image" />
                            ) : (
                                cell.text
                            )}
                        </button>
                    ))}
                </div>
            </div>

            <div className="toolbar">
                <button
                    className="clear-all"
                    onClick={clearAll}
                    disabled={filledCount === 0}
                >
                    Очистить всё
                </button>

                <ScreenshotButton targetRef={gridRef} fileName="bingo.png" />
            </div>

            {activeId !== null && (
                <div className="overlay" onClick={closeModal}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h2>Заполнить клетку</h2>

                        {mode === 'text' && (
                            <textarea
                                autoFocus
                                value={draft}
                                onChange={(e) => setDraft(e.target.value)}
                                placeholder="Напиши что-нибудь..."
                                rows={4}
                            />
                        )}

                        {mode === 'image' && (
                            <div className="image-picker">
                                {IMAGES.map((img) => (
                                    <button
                                        key={img.id}
                                        className={`image-option ${draftImage?.id === img.id ? 'image-option-selected' : ''}`}
                                        onClick={() => setDraftImage(img)}
                                        title={img.label}
                                    >
                                        <img src={img.src} alt={img.label} />
                                    </button>
                                ))}
                            </div>
                        )}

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
                            <button
                                className="btn-secondary"
                                onClick={() => setMode(mode === 'image' ? 'text' : 'image')}
                            >
                                {mode === 'image' ? 'Текст' : 'Картинка'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}