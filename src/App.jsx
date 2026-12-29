import { useState, useRef } from 'react'
import { useCells } from './hooks/useCells.js'
import { useGallery } from './hooks/useGallery.js'
import { fileToCompressedDataUrl } from './utils/images.js'
import Grid from './components/Grid.jsx'
import Toolbar from './components/Toolbar.jsx'
import Modal from './components/Modal.jsx'
import './App.css'

export default function App() {
    const { cells, toggleCross, setCellContent, clearCell, clearAll } = useCells()
    const { gallery, addImage } = useGallery()

    const [activeId, setActiveId] = useState(null)
    const [draft, setDraft] = useState('')
    const [draftImage, setDraftImage] = useState(null)
    const [mode, setMode] = useState('text')
    const [crossMode, setCrossMode] = useState(false)
    const gridRef = useRef(null)

    const activeCell = activeId !== null ? cells.find((c) => c.id === activeId) : null

    const handleCellClick = (cell) => {
        if (crossMode) {
            toggleCross(cell.id)
            return
        }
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

    const handleSave = () => {
        if (mode === 'image') {
            setCellContent(activeId, { text: '', image: draftImage })
        } else {
            setCellContent(activeId, { text: draft.trim(), image: null })
        }
        closeModal()
    }

    const handleClear = () => {
        clearCell(activeId)
        closeModal()
    }

    const handleClearAll = () => {
        if (!confirm('Точно очистить все клетки?')) return
        clearAll()
        setCrossMode(false)
    }

    const handleFileChange = async (e) => {
        const file = e.target.files?.[0]
        if (!file) return
        try {
            const dataUrl = await fileToCompressedDataUrl(file)
            const newImage = {
                id: `upload-${Date.now()}`,
                src: dataUrl,
                label: file.name,
            }
            addImage(newImage)
            setDraftImage(newImage)
        } catch (err) {
            console.error(err)
            alert('Не удалось загрузить картинку')
        } finally {
            e.target.value = ''
        }
    }

    const filledCount = cells.filter((c) => c.text || c.image).length

    return (
        <div className="app">
            <p className="hint">Нажми на клетку, чтобы заполнить её</p>

            <div ref={gridRef}
                 className="capture-area">
                <h1>BINGO</h1>
                <Grid cells={cells} onCellClick={handleCellClick} />
            </div>

            <Toolbar
                crossMode={crossMode}
                onToggleCrossMode={() => setCrossMode((v) => !v)}
                onClearAll={handleClearAll}
                filledCount={filledCount}
                gridRef={gridRef}
            />

            {activeCell && (
                <Modal
                    mode={mode}
                    setMode={setMode}
                    draft={draft}
                    setDraft={setDraft}
                    draftImage={draftImage}
                    setDraftImage={setDraftImage}
                    gallery={gallery}
                    onFileChange={handleFileChange}
                    onSave={handleSave}
                    onClear={handleClear}
                    onClose={closeModal}
                />
            )}
        </div>
    )
}