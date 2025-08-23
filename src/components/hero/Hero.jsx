import React from 'react'
import styles from "./Hero.module.css"

function Hero() {
  return (
    <div id='hero' className={styles.image}>
      <div className={styles.text}>
        <h5>Simple - Unique - Friendly</h5>
        <h1>
          Make Yourself At Home <br/>
          In Our <span>Guest House.</span>
        </h1>
      </div>

      <div className={styles.button}>
        <button>Book Now</button>
      </div>
    </div>
  )
}

export default Hero;
