export const IMAGES = [
    { id: '1', src: `${import.meta.env.BASE_URL}images/lads_by_tinyfile_bot_agad7k4aah7jgeg.png`, label: '1' },
    { id: '2', src: `${import.meta.env.BASE_URL}images/lads_by_tinyfile_bot_agad9ryaaiawieg.png`, label: '2' },
    { id: '3', src: `${import.meta.env.BASE_URL}images/lads_by_tinyfile_bot_agadeqiaa06jsa.png`, label: '3' },
    { id: '4', src: `${import.meta.env.BASE_URL}images/lads_by_tinyfile_bot_agadjaqaai9koek.png`, label: '4' },
    { id: '5', src: `${import.meta.env.BASE_URL}images/lads_by_tinyfile_bot_agadsp4aavb80ug.png`, label: '5' },
    { id: '6', src: `${import.meta.env.BASE_URL}images/lads_by_tinyfile_bot_agadwk8aauqygug.png`, label: '6' },
    { id: '7', src: `${import.meta.env.BASE_URL}images/peregovory_lads_agad1hiaalyiauk.png`, label: '7' },
    { id: '8', src: `${import.meta.env.BASE_URL}images/peregovory_lads_agadoxqaahebgek.png`, label: '8' },
    { id: '9', src: `${import.meta.env.BASE_URL}images/peregovory_lads_agadq3iaamda0eo.png`, label: '9' },
    { id: '10', src: `${import.meta.env.BASE_URL}images/peregovory_lads_agadr3eaav7nwug.png`, label: '10' },
    { id: '11', src: `${import.meta.env.BASE_URL}images/peregovory_lads_agadxhcaai5wyeg.png`, label: '11' },
    { id: '12', src: `${import.meta.env.BASE_URL}images/peregovory_lads_agadxnoaaukuyug.png`, label: '12' },
    { id: '13', src: `${import.meta.env.BASE_URL}images/peregovory_lads_agad3mwaala5iuk.png`, label: '13' },
    { id: '14', src: `${import.meta.env.BASE_URL}images/peregovory_lads_agadxgwaat88gek.png`, label: '14' },
]

/**
 * Читает файл как Data URL и сжимает до maxSize по большей стороне.
 * Возвращает Promise<string> с data URL (JPEG или PNG).
 */
export function fileToCompressedDataUrl(file, maxSize = 400) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onerror = () => reject(new Error('Не удалось прочитать файл'))
        reader.onload = () => {
            const img = new Image()
            img.onerror = () => reject(new Error('Не удалось загрузить изображение'))
            img.onload = () => {
                const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
                const w = Math.round(img.width * scale)
                const h = Math.round(img.height * scale)

                const canvas = document.createElement('canvas')
                canvas.width = w
                canvas.height = h
                const ctx = canvas.getContext('2d')
                ctx.drawImage(img, 0, 0, w, h)

                // JPEG весит меньше; если нужна прозрачность — можно PNG
                resolve(canvas.toDataURL('image/jpeg', 0.85))
            }
            img.src = reader.result
        }
        reader.readAsDataURL(file)
    })
}