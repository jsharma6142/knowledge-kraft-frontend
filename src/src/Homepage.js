import React from 'react';
import logo from './knowledge_kraft_logo.png';

function Homepage() {
  return (
    <div className="app-container">
      <header className="header">
        <img src={logo} alt="Knowledge Kraft Logo" className="logo" />
        <nav>
          <ul className="nav-links">
            <li><a href="#courses">Courses</a></li>
            <li><a href="#tests">Test Series</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#login">Login</a></li>
          </ul>
        </nav>
      </header>

      <section className="hero-section">
        <h1>Welcome to Knowledge Kraft</h1>
        <p>Your trusted partner in IIT-JEE and NEET preparation</p>
        <a href="#courses" className="btn-primary">Explore Courses</a>
      </section>

      <section id="courses" className="courses-section">
        <h2>Our Popular Courses</h2>
        <div className="course-list">
          <div className="course-item">
            <h3>JEE Main & Advanced Preparation</h3>
            <p>Comprehensive study material and test series for JEE aspirants.</p>
          </div>
          <div className="course-item">
            <h3>NEET Preparation</h3>
            <p>Dose of practice with quality video lectures and selective tests.</p>
          </div>
          <div className="course-item">
            <h3>Foundation Classes</h3>
            <p>Start early and build fundamentals from class 8 and onwards.</p>
          </div>
        </div>
      </section>

      <section id="tests" className="tests-section">
        <h2>Upcoming Test Series</h2>
        <ul>
          <li>JEE Main 2025 Mock Test - 15th October</li>
          <li>NEET Phase 2 Test - 20th October</li>
          <li>Foundation Level Monthly Test - 1st November</li>
        </ul>
      </section>

      <footer className="footer">
        <p>&copy; 2025 Knowledge Kraft - All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Homepage;
