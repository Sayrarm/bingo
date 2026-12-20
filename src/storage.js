const STORAGE_KEY = 'bingo-3x4-v1'

export function loadCells() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (!raw) return null
        const parsed = JSON.parse(raw)
        if (!Array.isArray(parsed)) return null
        return parsed
    } catch (e) {
        console.warn('Не удалось прочитать состояние из localStorage:', e)
        return null
    }
}

export function saveCells(cells) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cells))
    } catch (e) {
        console.warn('Не удалось сохранить состояние в localStorage:', e)
    }
}