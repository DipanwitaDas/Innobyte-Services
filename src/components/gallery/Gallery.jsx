import styles from "./Gallery.module.css"
import img6 from "../../assets/ayodhya.webp"
import img1 from "../../assets/baranti.webp"
import img2 from "../../assets/flower.jpg"
import img3 from "../../assets/header.jpg"
import img4 from "../../assets/large.jpg"
import img5 from "../../assets/mithonDam.webp"
import img from "../../assets/out.jpg"
import img7 from "../../assets/pahaar.jpg"
import img8 from "../../assets/palash.webp"
import img9 from "../../assets/recep.jpg"
import img10 from "../../assets/room1.jpg"
import img11 from "../../assets/service.jpg"
import img12 from "../../assets/small.jpg"

const images = [img, img1, img10, img3, img4, img5, img6, img7, img8, img9, img2, img11, img12];

function Gallery() {
  return (
    <>
    <div id="gallery" className={styles.main}>
        <h4>GALLERY</h4>
        <div className={styles.gallery}>
        {images.map((src, index) => (
            <img key={index} src={src} alt={`gallery-${index}`} />
        ))}
        </div>
    </div>
    </>
  )
}

export default Gallery