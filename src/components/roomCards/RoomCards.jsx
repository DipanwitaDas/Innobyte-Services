import React from 'react'
import styles from "./RoomCards.module.css"

function RoomCards({ image, title, description, price }) {
  return (
    <div className={styles.main}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={title} className={styles.image} />

        <div className={styles.icons}>
          <span className={styles.icon}>❤️</span>
          <span className={styles.icon}>💧</span>
          <span className={styles.icon}>🛡️</span>
        </div>
      </div>


      <div className={styles.text}>
        <h3>{title}</h3>
        <p>{description}</p>
        <p className={styles.price}>
          Starting from <span>Rs. {price}/night</span>
        </p>
        <button className={styles.button}>BOOK NOW</button>
      </div>
    </div>
  )
}

export default RoomCards
