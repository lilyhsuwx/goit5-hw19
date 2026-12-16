
// isLoading
// error
// selectedImage

import { Children, createContext, useState } from "react";

export const ImageContext = createContext()

export function ImageProvider() {

const [images, setImages] = useState([])
const [query, setQuery] = useState("")
const [page, setPage] = useState(1) 
const [isLoading, setIsLoading] = useState(false)
const [error, setError] = useState(null)
const [selectedImage, setSelectedImage] = useState(null);

    return(
        <>
            <ImageContext.Provider value={{images, setImages, query, setQuery, page, setPage, isLoading, setIsLoading, error, setError, selectedImage, setSelectedImage}}>
                {Childrenhildren}
                </ImageContext.Provider>
        </>
    )
}