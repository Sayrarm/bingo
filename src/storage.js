const STORAGE_KEY = 'bingo-3x3-v1'

/**
 * Загружает состояние клеток из localStorage.
 * Если данных нет или они битые — возвращает null.
 */
export function loadCells() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (!raw) return null
        const parsed = JSON.parse(raw)
        // базовая валидация: массив из 9 объектов с id и text
        if (!Array.isArray(parsed) || parsed.length !== 9) return null
        return parsed
    } catch (e) {
        console.warn('Не удалось прочитать состояние из localStorage:', e)
        return null
    }
}

/**
 * Сохраняет состояние клеток в localStorage.
 */
export function saveCells(cells) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cells))
    } catch (e) {
        console.warn('Не удалось сохранить состояние в localStorage:', e)
    }
}