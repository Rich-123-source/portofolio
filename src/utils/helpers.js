export const initialsFrom = (text) => {
    if (!text) return ''
    const words = text.split(/\s+/).filter(Boolean)
    const letters = words.slice(0, 2).map((w) => w[0]).join('').toUpperCase()
    return letters || text.slice(0, 2).toUpperCase()
}

export const leadingChars = (text, count = 2) => {
    if (!text) return ''
    return text.trim().slice(0, count).toUpperCase()
}
