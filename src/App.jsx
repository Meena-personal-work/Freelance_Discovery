// import React from "react";
// import "./styles.css";

// export default function App() {
//   return (
//     <div className="hero-container">
//       <div className="overlay" />
//       <header className="navbar">
//         <div className="logo">Horizon</div>
//         <nav>
//           <a>Destination ▾</a>
//           <a>Explore Extraordinary ▾</a>
//           <a>Offers ▾</a>
//           <a>Support</a>
//           <a>Review & Ratings</a>
//           <a>About Us</a>
//           <a>Blogs</a>
//         </nav>
//         <div className="auth-btns">
//           <button className="signup">Signup</button>
//           <button className="login">Login</button>
//         </div>
//       </header>

//       <div className="center-text">
//         <p className="tagline">One Adventure At A Time</p>
//         <h1 className="discover">DISCOVER</h1>
//       </div>

//       <div className="card-bar">
//         <div className="option active">Packages</div>
//         <div className="option">Hotels</div>
//         <div className="option">Cabs</div>
//         <div className="option">Activities</div>
//         <div className="option">Trains</div>
//         <div className="option">Buses</div>
//         <div className="option">Flights</div>
//         <div className="option">Cruise</div>
//       </div>

//       <div className="search-box">
//         <select><option>Select leaving Location</option></select>
//         <select><option>Select Destination</option></select>
//         <select><option>Solo Travel</option></select>
//         <input placeholder="DD-MM" />
//         <input placeholder="DD-MM" />
//         <select><option>2 Traveler, 1 Room</option></select>
//         <button className="search-btn">Search</button>
//       </div>

//       <div className="flight-add">
//         <input type="checkbox" /><span className="flighttxt">Add a flight</span> 
//       </div>
//     </div>
//   );
// }

import React from "react";
import "./styles.css";
import {
  faBox,
  faHotel,
  faTaxi,
  faMountainSun,
  faTrainSubway,
  faBus,
  faPlane,
  faShip,
  faCalendar,
  faUsers
} from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function App() {
  return (
    <div className="hero-container">
      <header className="navbar">
        <div className="logo">Horizon</div>

        <nav>
          <a>Destination ▾</a>
          <a>Explore Extraordinary ▾</a>
          <a>Offers ▾</a>
          <a>Support</a>
          <a>Review & Ratings</a>
          <a>About Us</a>
          <a>Blogs</a>
        </nav>

        <div className="auth-btns">
          <button className="signup">Signup</button>
          <button className="login">Login</button>
        </div>
      </header>

      <div className="center-text">
        <p className="tagline">One Adventure At A Time</p>
        <h1 className="discover">DISCOVER</h1>
      </div>

      {/* TOP OPTIONS */}
      <div className="card-bar">
        <div className="option active">
          <FontAwesomeIcon icon={faBox} /> &nbsp; Packages
        </div>

        <div className="option">
          <FontAwesomeIcon icon={faHotel} /> &nbsp; Hotels
        </div>

        <div className="option">
          <FontAwesomeIcon icon={faTaxi} /> &nbsp; Cabs
        </div>

        <div className="option">
          <FontAwesomeIcon icon={faMountainSun} /> &nbsp; Activities
        </div>

        <div className="option">
          <FontAwesomeIcon icon={faTrainSubway} /> &nbsp; Trains
        </div>

        <div className="option">
          <FontAwesomeIcon icon={faBus} /> &nbsp; Buses
        </div>

        <div className="option">
          <FontAwesomeIcon icon={faPlane} /> &nbsp; Flights
        </div>

        <div className="option">
          <FontAwesomeIcon icon={faShip} /> &nbsp; Cruise
        </div>
      </div>

      {/* SEARCH BOX */}
      <div className="search-box">
        <div className="input-box">
          <label>Leaving From</label>
          <select><option>Select leaving Location</option></select>
        </div>

        <div className="input-box">
          <label>Destination</label>
          <select><option>Select Destination</option></select>
        </div>

        <div className="input-box">
          <label>Theme</label>
          <select><option>Solo Travel</option></select>
        </div>

        <div className="input-box">
          <label>From</label>
          <div className="icon-input">
            <input placeholder="DD-MM" />
            <FontAwesomeIcon icon={faCalendar} className="input-icon" />
          </div>
        </div>

        <div className="input-box">
          <label>To</label>
          <div className="icon-input">
            <input placeholder="DD-MM" />
            <FontAwesomeIcon icon={faCalendar} className="input-icon" />
          </div>
        </div>

        <div className="input-box">
          <label>Travelers</label>
          <select>
            <option>2 Traveler, 1 Room</option>
          </select>
        </div>

        <button className="search-btn">Search</button>
      </div>

      {/* ADD FLIGHT */}
      <div className="flight-add">
        <input type="checkbox" />
        <span className="flighttxt">Add a flight</span>
      </div>
    </div>
  );
}
