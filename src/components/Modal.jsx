import styles from './Modal.module.css'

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
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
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
                        <div className={styles.imagePicker}>
                            {gallery.map((img) => (
                                <button
                                    key={img.id}
                                    className={`${styles.imageOption} ${draftImage?.id === img.id ? styles.imageOptionSelected : ''}`}
                                    onClick={() => setDraftImage(img)}
                                    title={img.label}
                                >
                                    <img src={img.src} alt={img.label} />
                                </button>
                            ))}
                        </div>

                        <label className={styles.uploadBtn}>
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

                <div className={styles.actions}>
                    <div className={styles.btnContainer}>
                        <button
                            className={styles.btnSecondary}
                            onClick={() => setMode(mode === 'image' ? 'text' : 'image')}
                        >
                            {mode === 'image' ? 'Текст' : 'Картинка'}
                        </button>
                        <button className={styles.btnSecondary} onClick={onClear}>
                            Очистить
                        </button>
                    </div>

                    <div className={styles.btnContainer}>
                        <button className={styles.btnClear} onClick={onClose}>
                            Отмена
                        </button>
                        <button className={styles.btnPrimary} onClick={onSave}>
                            Сохранить
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}