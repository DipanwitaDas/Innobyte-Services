import React from 'react'
import Navbar from '../components/navbar/Navbar';
import Hero from '../components/hero/Hero';
import About from '../components/about/About';
import Rooms from '../components/rooms/Rooms';
import Services from '../components/services/Services';
import Gallery from '../components/gallery/Gallery';
import Contact from '../components/contact/Contact';
import Map from '../components/map/Map';
import Footer from '../components/footer/Footer';

function Home()  {
    return (
        <>
            <Navbar />
            <Hero />
            <About />
            <Rooms />
            <Services />
            <Gallery />
            <Contact />
            <Map />
            <Footer />
        </>
        
    )
}

export default Home;