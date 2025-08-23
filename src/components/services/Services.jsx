import { Ri24HoursFill } from "react-icons/ri";
import { ImSpoonKnife } from "react-icons/im";
import { IoMdBook } from "react-icons/io";
import { PiSecurityCameraDuotone } from "react-icons/pi";
import image from "../../assets/palash.webp"
import styles from "./Services.module.css"

function Services() {
  return (
    <>
    <div id="services" className={styles.main}>
        <div className={styles.flower}>
            <div className={styles.image}>
                <img src={image} alt="palash.webp" />
            </div>
            <div className={styles.text}>
                <h4>SERVICES</h4>
                <h1>Strive Only For The <br/> Best.</h1>
                <h2><Ri24HoursFill /> High Class Security</h2>
                <h2><IoMdBook /> 24 Hours Room Service</h2>
                <h2><ImSpoonKnife /> Restaurant</h2>
                <h2><PiSecurityCameraDuotone /> Tourist Guide Support</h2>
            </div>
        </div>
        <div className={styles.review}>
            <div>
                <h1>100+</h1>
                <h4>Bookings Completed</h4>
            </div>
            <div>
                <h1>150+</h1>
                <h4>Happy Customers</h4>
            </div>
        </div>
    </div>
    </>
  )
}

export default Services