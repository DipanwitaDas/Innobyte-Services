import styles from './Navbar.module.css';

function Navbar() {
    return (
        <nav className={styles.navbar}>
            
            <div className={styles.logo}>
                <a href='/'>Kingsukh <br /> Guest House</a>
            </div>

            
            <ul className={styles.navLinks}>
                <li><a href="/">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#rooms">Rooms</a></li>
                <li><a href="#gallery">Gallery</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>

        
            <div className={styles.cta}>
                <button>Book Now</button>
            </div>
        </nav>
    );
}

export default Navbar;
