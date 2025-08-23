import React from 'react'
import RoomCards from '../roomCards/RoomCards'
import room1 from "../../assets/room1.jpg"
import room2 from "../../assets/small.jpg"
import styles from './Rooms.module.css'

export default function Rooms() {
  return (
    <section id='rooms' className={styles.main}>
      <div className={styles.heading}>
        <h4>OUR LIVING ROOM</h4>
        <h1>
          The Most Memorable Rest <br /> Time Starts Here.
        </h1>
      </div>

      <div className={styles.cards}>
        <RoomCards 
          title="Cozy Haven Room"
          image={room1}
          price={1000}
          description="Escape to comfort in our Cozy Haven Room, a snug retreat designed for intimate relaxation."
        />
        <RoomCards 
          title="Spacious Serenity Suite"
          image={room2}
          price={1500}
          description="Indulge in luxury and ample space in our Spacious Serenity Suite, where tranquility meets roomy elegance."
        />
      </div>
    </section>
  )
}
