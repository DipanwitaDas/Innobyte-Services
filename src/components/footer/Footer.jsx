import React from "react";
import styles from "./Footer.module.css";

import fbIcon from "../../assets/facebook.png";
import igIcon from "../../assets/instagram.png";
import ytIcon from "../../assets/youtube.png";
import twIcon from "../../assets/twitter.png";

export default function Footer() {
  return (
    <footer id="footer" className={styles.footer}>
      <div className={styles.container}>

        <div className={styles.col}>
          <h2>
            Kingsukh <br /> Guest <br /> House
          </h2>
          <p>
            Discover a world of comfort, luxury, and adventure as you explore
            our curated selection of hotels, making every moment of your getaway
            truly extraordinary.
          </p>
          <button className={styles.btn}>BOOK NOW</button>
        </div>

        <div className={styles.col}>
          <h3>QUICK LINKS</h3>
          <ul>
            <li>Browse Destinations</li>
            <li>Special Offers & Packages</li>
            <li>Room Types & Amenities</li>
            <li>Customer Reviews & Ratings</li>
            <li>Travel Tips & Guides</li>
          </ul>
        </div>

        <div className={styles.col}>
          <h3>OUR SERVICES</h3>
          <ul>
            <li>Concierge Assistance</li>
            <li>Flexible Booking Options</li>
            <li>Airport Transfers</li>
            <li>Wellness & Recreation</li>
          </ul>
        </div>

        <div className={styles.col}>
          <h3>CONTACT US</h3>
          <p>
            Address: Beside Barshal Water Tank, Manpur, Barhanti, West Bengal
            723156
          </p>
          <p>Email: kkghosh0099@gmail.com</p>
          <p>Phone: +91 9007062180</p>

          <div className={styles.socials}>
            <a href="#">
              <img src={fbIcon} alt="Facebook" />
            </a>
            <a href="#">
              <img src={igIcon} alt="Instagram" />
            </a>
            <a href="#">
              <img src={ytIcon} alt="YouTube" />
            </a>
            <a href="#">
              <img src={twIcon} alt="Twitter" />
            </a>
          </div>
        </div>
      </div>

      <div className={styles.copy}>
        <p>Copyright © 2024 Kingsukh Guest House. All rights reserved.</p>
      </div>
    </footer>
  );
}
