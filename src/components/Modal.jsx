export default function Modal({
                                  mode,
                                  setMode,
                                  draft,
                                  setDraft,
                                  draftImage,
                                  setDraftImage,
                                  gallery,
                                  onFileChange,
                                  onSave,
                                  onClear,
                                  onClose,
                              }) {
    return (
        <div className="overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <h2>Заполнить клетку</h2>

                {mode === 'text' && (
                    <textarea
                        autoFocus
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        placeholder="Напиши что-нибудь..."
                        rows={4}
                    />
                )}

                {mode === 'image' && (
                    <>
                        <div className="image-picker">
                            {gallery.map((img) => (
                                <button
                                    key={img.id}
                                    className={`image-option ${draftImage?.id === img.id ? 'image-option-selected' : ''}`}
                                    onClick={() => setDraftImage(img)}
                                    title={img.label}
                                >
                                    <img src={img.src} alt={img.label} />
                                </button>
                            ))}
                        </div>

                        <label className="upload-btn">
                            Выбрать из галереи
                            <input
                                type="file"
                                accept="image/*"
                                onChange={onFileChange}
                                hidden
                            />
                        </label>
                    </>
                )}

                <div className="actions">
                    <button className="btn-secondary" onClick={onClear}>
                        Очистить
                    </button>
                    <button className="btn-secondary" onClick={onClose}>
                        Отмена
                    </button>
                    <button className="btn-primary" onClick={onSave}>
                        Сохранить
                    </button>
                    <button
                        className="btn-secondary"
                        onClick={() => setMode(mode === 'image' ? 'text' : 'image')}
                    >
                        {mode === 'image' ? 'Текст' : 'Картинка'}
                    </button>
                </div>
            </div>
        </div>
    )
}