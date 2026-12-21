import { useState, useEffect, useRef } from 'react'
import { loadCells, saveCells } from './storage'
import {fileToCompressedDataUrl, IMAGES} from './images'
import './App.css'
import ScreenshotButton from './ScreenshotButton'

const COLS = 3
const ROWS = 4
const TOTAL = COLS * ROWS

const initialCells = Array.from({ length: TOTAL }, (_, i) => ({
    id: i,
    text: '',
    image: null,
    crossed: false,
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
        if (saved && saved.length === TOTAL) {
            // подстраховка: у старых данных может не быть поля crossed
            return saved.map((c) => ({ ...c, crossed: c.crossed ?? false }))
        }
        return initialCells
    })
    const [activeId, setActiveId] = useState(null)
    const [draft, setDraft] = useState('')
    const [draftImage, setDraftImage] = useState(null)
    const [mode, setMode] = useState('text')
    const [crossMode, setCrossMode] = useState(false)
    const gridRef = useRef(null)

    useEffect(() => {
        saveCells(cells)
    }, [cells])

    const handleCellClick = (cell) => {
        if (crossMode) {
            // режим зачёркивания: переключаем crossed, модалку не открываем
            setCells((prev) =>
                prev.map((c) =>
                    c.id === cell.id ? { ...c, crossed: !c.crossed } : c
                )
            )
            return
        }
        openModal(cell)
    }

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
            prev.map((c) => (c.id === activeId ? { ...c, text: '', image: null, crossed: false } : c))
        )
        closeModal()
    }

    const clearAll = () => {
        if (!confirm('Точно очистить все клетки?')) return
        setCells(initialCells)
        setCrossMode(false)
    }

    const handleFileChange = async (e) => {
        const file = e.target.files?.[0]
        if (!file) return
        try {
            const dataUrl = await fileToCompressedDataUrl(file)
            setDraftImage({
                id: `upload-${Date.now()}`,
                src: dataUrl,
                label: file.name,
            })
        } catch (err) {
            console.error(err)
            alert('Не удалось загрузить картинку')
        } finally {
            // сбрасываем input, чтобы можно было выбрать тот же файл повторно
            e.target.value = ''
        }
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
                            className={`cell ${cell.text || cell.image ? 'cell-filled' : ''} ${cell.image ? 'cell-has-image' : ''} ${cell.crossed ? 'cell-crossed' : ''}`}
                            onClick={() => handleCellClick(cell)}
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
                    className={`clear-all ${crossMode ? 'mode-active' : ''}`}
                    onClick={() => setCrossMode((v) => !v)}
                >
                    {crossMode ? 'Выйти из зачёркивания' : 'Зачеркнуть ячейку'}
                </button>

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
                            <>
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

                                    {/* своя картинка — в конце списка */}
                                    {draftImage && !IMAGES.some((img) => img.id === draftImage.id) && (
                                        <button
                                            className="image-option image-option-selected"
                                            onClick={() => setDraftImage(draftImage)}
                                            title={draftImage.label}
                                        >
                                            <img src={draftImage.src} alt={draftImage.label} />
                                        </button>
                                    )}
                                </div>

                                <label className="upload-btn">
                                    Выбрать из галереи
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        hidden
                                    />
                                </label>
                            </>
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