import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  return (
    <div>
      <header>
        <h1>Freshers Fest</h1>
        <nav>
          <a href="#home">Home</a> | <a href="#about">About</a> | <a href="#schedule">Schedule</a> | <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id ="event-details">
        <h2>Event Details</h2>
        <p>purpose : To provide a platform for freshers to showcase their talents and skills.</p>
        <p>theme : Celebrating Diversity and Inclusion</p>
        <p>highlights : Live performances, Workshops, Networking opportunities</p>
        </section>

      <section id ="schedule-items">
        <h2>Schedule Items</h2>
        <p>time : 10:00 AM | Activity : Morning Yoga Session</p>
        <p>time : 12:00 PM | Activity : Art Workshop</p>
      </section>

      <footer>
        <h2>Contact</h2>
        <p>Organizer's name : Alia Sheikh</p>
        <p>Email : alia.sheikh@example.com</p>
      </footer>


      </div>
  );
}

export default App;
