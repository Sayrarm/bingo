import { useCallback, useRef } from 'react'
import { toPng } from 'html-to-image'
import styles from './ScreenshotButton.module.css'

export default function ScreenshotButton({ targetRef, fileName = 'bingo.png' }) {
    const isCapturing = useRef(false)

    const handleCapture = useCallback(async () => {
        if (!targetRef.current || isCapturing.current) return
        isCapturing.current = true

        try {
            const node = targetRef.current
            const width = node.scrollWidth
            const height = node.scrollHeight

            await Promise.all(
                Array.from(node.querySelectorAll('img')).map((img) =>
                    img.complete
                        ? Promise.resolve()
                        : new Promise((res) => {
                            img.onload = res
                            img.onerror = res
                        })
                )
            )

            const dataUrl = await toPng(node, {
                cacheBust: true,
                pixelRatio: 2,
                backgroundColor: '#A494E9',
                width,
                height,
                style: {
                    margin: '0',
                    transform: 'none',
                    width: `${width}px`,
                    height: `${height}px`,
                },
            })

            const link = document.createElement('a')
            link.download = fileName
            link.href = dataUrl
            link.click()
        } catch (err) {
            console.error('Ошибка скриншота:', err)
            alert('Не удалось сделать скриншот')
        } finally {
            isCapturing.current = false
        }
    }, [targetRef, fileName])

    return (
        <button className={styles.scrnBtn} onClick={handleCapture}>
            Сохранить скриншот
        </button>
    )
}