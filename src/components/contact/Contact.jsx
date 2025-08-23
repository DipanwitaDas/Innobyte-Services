import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import styles from "./Contact.module.css";

function Contact() {
  return (
    <div id="contact" className={styles.contact}>
      <div className={styles.info}>
        <h2>Contact Info</h2>
        <p><FaMapMarkerAlt /> Beside Barshal Water Tank, <br /> Manpur, Barhanti, <br /> West Bengal 723156</p>
        <p><FaEnvelope /> kkghosh0099@gmail.com</p>
        <p><FaPhone /> +91 9007062180</p>

        <div className={styles.socials}>
          <FaFacebookF />
          <FaInstagram />
          <FaTwitter />
          <FaLinkedinIn />
        </div>
      </div>

      <div className={styles.form}>
        <h2>Send a Message</h2>
        <form>
          <div className={styles.row}>
            <input type="text" placeholder="First Name" />
            <input type="text" placeholder="Last Name" />
          </div>
          <div className={styles.row}>
            <input type="email" placeholder="Email Address" />
            <input type="text" placeholder="Mobile Number" />
          </div>
          <textarea placeholder="Write your message here..."></textarea>
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
