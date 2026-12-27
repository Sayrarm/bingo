import ScreenshotButton from './ScreenshotButton.jsx'

export default function Toolbar({
                                    crossMode,
                                    onToggleCrossMode,
                                    onClearAll,
                                    filledCount,
                                    gridRef,
                                }) {
    return (
        <div className="toolbar">
            <button
                className={`clear-all ${crossMode ? 'mode-active' : ''}`}
                onClick={onToggleCrossMode}
            >
                {crossMode ? 'Выйти из зачёркивания' : 'Зачеркнуть ячейку'}
            </button>

            <button
                className="clear-all"
                onClick={onClearAll}
                disabled={filledCount === 0}
            >
                Очистить всё
            </button>

            <ScreenshotButton targetRef={gridRef} fileName="bingo.png" />
        </div>
    )
}