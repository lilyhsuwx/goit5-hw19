import { useState } from "react";
import Modal from "./components/Modal/Modal";
import Loader from "./components/Loader/Loader";
import Button from "./components/Button/Button";
import Searchbar from "./components/Searchbar/Searchbar";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import "./App.css";

function App() {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    {
      id: 1,
      tags: "Nature, mountains",
      webformatURL: "https://picsum.photos/id/10/600/400",
      largeImageURL: "https://picsum.photos/id/10/1200/800",
    },
    {
      id: 2,
      tags: "Forest",
      webformatURL: "https://picsum.photos/id/15/600/400",
      largeImageURL: "https://picsum.photos/id/15/1200/800",
    },
    {
      id: 3,
      tags: "Sea",
      webformatURL: "https://picsum.photos/id/16/600/400",
      largeImageURL: "https://picsum.photos/id/16/1200/800",
    },
    {
      id: 4,
      tags: "Mountains",
      webformatURL: "https://picsum.photos/id/29/600/400",
      largeImageURL: "https://picsum.photos/id/29/1200/800",
    },
    {
      id: 5,
      tags: "Architecture",
      webformatURL: "https://picsum.photos/id/42/600/400",
      largeImageURL: "https://picsum.photos/id/42/1200/800",
    },
    {
      id: 6,
      tags: "City",
      webformatURL: "https://picsum.photos/id/43/600/400",
      largeImageURL: "https://picsum.photos/id/43/1200/800",
    },
    {
      id: 7,
      tags: "Nature",
      webformatURL: "https://picsum.photos/id/65/600/400",
      largeImageURL: "https://picsum.photos/id/65/1200/800",
    },
    {
      id: 8,
      tags: "Flowers",
      webformatURL: "https://picsum.photos/id/82/600/400",
      largeImageURL: "https://picsum.photos/id/82/1200/800",
    },
    {
      id: 9,
      tags: "Travel",
      webformatURL: "https://picsum.photos/id/103/600/400",
      largeImageURL: "https://picsum.photos/id/103/1200/800",
    },
    {
      id: 10,
      tags: "Animals",
      webformatURL: "https://picsum.photos/id/237/600/400",
      largeImageURL: "https://picsum.photos/id/237/1200/800",
    },
    {
      id: 11,
      tags: "Ocean",
      webformatURL: "https://picsum.photos/id/1011/600/400",
      largeImageURL: "https://picsum.photos/id/1011/1200/800",
    },
    {
      id: 12,
      tags: "Landscape",
      webformatURL: "https://picsum.photos/id/1015/600/400",
      largeImageURL: "https://picsum.photos/id/1015/1200/800",
    },
  ];

  return (
    <>
      <Searchbar />
      <ImageGallery images={images} />
      {/* <Button/>
        <Loader/>
        <Modal/> */}
      {/* <button
        onClick={() =>
          setSelectedImage(
            "https://tse4.mm.bing.net/th/id/OIP.7S3Sq0mhzzrCZdCqgWhUUwHaFF?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
          )
        }
        type="button"
      >
        Open modal
      </button> */}
      {selectedImage && (
        <Modal image={selectedImage} onClose={() => setSelectedImage(null)} />
      )}
    </>
  );
}

export default App;
