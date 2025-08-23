import React from 'react'
import styles from './About.module.css'
import about from "../../assets/out.jpg"

function About() {
  return (
    <div id="about" className={styles.main}>
        <img src={about} alt="about image" className={styles.image}/>
        <div className={styles.text}>
            <h4>ABOUT US</h4>
            <h1>The Best Holidays Start <br /> Here!</h1>

            <p>Embark on a tranquil journey at our Kingsukh Guest House, enveloped by the scenic allure of Biharinath Hill, Baranti Hill, Susunia Hill, Joychandi Hill, Garhpanchkot, Baranti Dam, Maithon Dam, and the captivating Panchat Dam. Revel in the embrace of comfort, relish delightful meals, and unwind in our verdant garden oasis. Your ideal retreat beckons, promising a harmonious blend of nature's beauty and heartfelt hospitality. Explore the hidden gems of Purulia, creating memories that linger long after your stay.</p>
            <div>
                <p>Address: Beside Barshal Water Tank, Manpur, Barhanti, West Bengal 723156</p>

                <p>Contact us: +91 9007062180</p>
            </div>
            
            <button>Book Now</button>
        </div>
    </div>
  )
}

export default About