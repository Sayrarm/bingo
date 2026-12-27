import { useState, useEffect } from 'react'
import { loadGallery, saveGallery } from '../localstorage/storage.js'

export function useGallery() {
    const [gallery, setGallery] = useState(() => loadGallery())

    useEffect(() => {
        saveGallery(gallery)
    }, [gallery])

    const addImage = (image) => {
        setGallery((prev) => [...prev, image])
    }

    return { gallery, addImage }
}