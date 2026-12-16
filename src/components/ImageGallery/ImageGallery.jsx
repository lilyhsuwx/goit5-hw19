import "ImageGallery.css"
import ImageGalleryItem from "../ImageGalleryItem/ImageGalleryItem"

function ImageGallery(images) {

    return(
        <>
            <ul className="gallery">
               {images.map((image) => {
                    return (
                        <ImageGalleryItem/>
                    )
               })}
            </ul>
        </>
    )
}

export default ImageGallery