import ScreenshotButton from './ScreenshotButton.jsx'
import styles from './Toolbar.module.css'

export default function Toolbar({
                                    crossMode,
                                    onToggleCrossMode,
                                    onClearAll,
                                    filledCount,
                                    gridRef,
                                }) {
    return (
        <div className={styles.toolbar}>
            <button
                className={`${styles.crossBtn} ${crossMode ? styles.modeActive : ''}`}
                onClick={onToggleCrossMode}
            >
                {crossMode ? 'Выйти из зачёркивания' : 'Зачеркнуть ячейку'}
            </button>

            <button
                className={styles.clearAll}
                onClick={onClearAll}
                disabled={filledCount === 0}
            >
                Очистить всё
            </button>

            <ScreenshotButton targetRef={gridRef} fileName="bingo.png" />
        </div>
    )
}