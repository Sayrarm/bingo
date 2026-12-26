/*

export const IMAGES = [
    { id: '14', src: `${import.meta.env.BASE_URL}images/14.png`, label: '14' },
    { id: '13', src: `${import.meta.env.BASE_URL}images/13.png`, label: '13' },
    { id: '12', src: `${import.meta.env.BASE_URL}images/12.png`, label: '12' },
    { id: '11', src: `${import.meta.env.BASE_URL}images/11.png`, label: '11' },
    { id: '10', src: `${import.meta.env.BASE_URL}images/10.png`, label: '10' },
    { id: '9', src: `${import.meta.env.BASE_URL}images/9.png`, label: '9' },
    { id: '8', src: `${import.meta.env.BASE_URL}images/8.png`, label: '8' },
    { id: '7', src: `${import.meta.env.BASE_URL}images/7.png`, label: '7' },
    { id: '6', src: `${import.meta.env.BASE_URL}images/6.png`, label: '6' },
    { id: '5', src: `${import.meta.env.BASE_URL}images/5.png`, label: '5' },
    { id: '4', src: `${import.meta.env.BASE_URL}images/4.png`, label: '4' },
    { id: '3', src: `${import.meta.env.BASE_URL}images/3.png`, label: '3' },
    { id: '2', src: `${import.meta.env.BASE_URL}images/2.png`, label: '2' },
    { id: '1', src: `${import.meta.env.BASE_URL}images/1.png`, label: '1' },
]
*/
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