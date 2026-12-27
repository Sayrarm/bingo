export function fontSizeFor(text) {
    const len = text.length
    if (len <= 12) return '1.5rem'
    if (len <= 24) return '1rem'
    if (len <= 40) return '0.8rem'
    if (len <= 60) return '0.7rem'
    return '0.65rem'
}