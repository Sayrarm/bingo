import { useState, useEffect } from 'react'
import { loadCells, saveCells } from '../localstorage/storage.js'

const COLS = 3
const ROWS = 4
const TOTAL = COLS * ROWS

const initialCells = Array.from({ length: TOTAL }, (_, i) => ({
    id: i,
    text: '',
    image: null,
    crossed: false,
}))

export function useCells() {
    const [cells, setCells] = useState(() => {
        const saved = loadCells()
        if (saved && saved.length === TOTAL) {
            return saved.map((c) => ({ ...c, crossed: c.crossed ?? false }))
        }
        return initialCells
    })

    useEffect(() => {
        saveCells(cells)
    }, [cells])

    const toggleCross = (id) => {
        setCells((prev) =>
            prev.map((c) => (c.id === id ? { ...c, crossed: !c.crossed } : c))
        )
    }

    const setCellContent = (id, { text, image }) => {
        setCells((prev) =>
            prev.map((c) => (c.id === id ? { ...c, text, image } : c))
        )
    }

    const clearCell = (id) => {
        setCells((prev) =>
            prev.map((c) =>
                c.id === id ? { ...c, text: '', image: null, crossed: false } : c
            )
        )
    }

    const clearAll = () => setCells(initialCells)

    return { cells, toggleCross, setCellContent, clearCell, clearAll }
}