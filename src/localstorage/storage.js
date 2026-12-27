const STORAGE_KEY = 'bingo-3x4-v1'
const GALLERY_KEY = 'bingo-gallery-v1'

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

/** Загружает список загруженных пользователем картинок. */
export function loadGallery() {
    try {
        const raw = localStorage.getItem(GALLERY_KEY)
        if (!raw) return []
        const parsed = JSON.parse(raw)
        if (!Array.isArray(parsed)) return []
        return parsed
    } catch (e) {
        console.warn('Не удалось прочитать галерею из localStorage:', e)
        return []
    }
}

/** Сохраняет список загруженных картинок. */
export function saveGallery(images) {
    try {
        localStorage.setItem(GALLERY_KEY, JSON.stringify(images))
    } catch (e) {
        console.warn('Не удалось сохранить галерею в localStorage:', e)
    }
}