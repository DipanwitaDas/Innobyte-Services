import { Link } from "react-scroll";
import { useEffect, useState } from "react";
import styles from './Navbar.module.css';

function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const heroHeight = 700;
            setScrolled(window.scrollY > heroHeight - 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLinkClick = () => setMenuOpen(false);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuOpen && !e.target.closest(`.${styles.sidebar}`) && !e.target.closest(`.${styles.hamburger}`)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, [menuOpen]);

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
            <div className={styles.logo}>
                <a href="/">Kingsukh <br /> Guest House</a>
            </div>

            <ul className={styles.navLinks}>
                <li><Link spy={true} activeClass={styles.active} to="about" smooth={true} offset={-80} duration={500}>About</Link></li>
                <li><Link spy={true} activeClass={styles.active} to="services" smooth={true} offset={-80} duration={500}>Services</Link></li>
                <li><Link spy={true} activeClass={styles.active} to="rooms" smooth={true} offset={-80} duration={500}>Rooms</Link></li>
                <li><Link spy={true} activeClass={styles.active} to="gallery" smooth={true} offset={-80} duration={500}>Gallery</Link></li>
                <li><Link spy={true} activeClass={styles.active} to="contact" smooth={true} offset={-80} duration={500}>Contact</Link></li>
            </ul>

            <div className={styles.cta}>
                <button>Book Now</button>
            </div>

            <div className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
                <span></span>
                <span></span>
                <span></span>
            </div>

            <div className={`${styles.sidebar} ${menuOpen ? styles.show : ""}`}>
                <ul>
                    <li><Link onClick={handleLinkClick} spy={true} activeClass={styles.active} to="about" smooth={true} offset={-80} duration={500}>About</Link></li>
                    <li><Link onClick={handleLinkClick} spy={true} activeClass={styles.active} to="services" smooth={true} offset={-80} duration={500}>Services</Link></li>
                    <li><Link onClick={handleLinkClick} spy={true} activeClass={styles.active} to="rooms" smooth={true} offset={-80} duration={500}>Rooms</Link></li>
                    <li><Link onClick={handleLinkClick} spy={true} activeClass={styles.active} to="gallery" smooth={true} offset={-80} duration={500}>Gallery</Link></li>
                    <li><Link onClick={handleLinkClick} spy={true} activeClass={styles.active} to="contact" smooth={true} offset={-80} duration={500}>Contact</Link></li>
                </ul>
            </div>

            {menuOpen && <div className={styles.overlay} />}
        </nav>
    );
}

export default Navbar;
