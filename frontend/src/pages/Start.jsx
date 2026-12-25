import React from "react";
import { Link } from "react-router-dom";

const Start = () => (
  <main className="uber-landing">
    <nav className="landing-nav">
      <Link to="/" className="uber-wordmark" aria-label="Uber home">Uber<span>.</span></Link>
      <div className="nav-links"><a href="#experience">The experience</a><a href="#drive">Drive with us</a></div>
      <Link className="nav-login" to="/login">Log in <i className="ri-arrow-right-up-line" /></Link>
    </nav>

    <section className="landing-hero" id="experience">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> YOUR CITY. YOUR WAY.</p>
        <h1>Make room<br />for <span>the day.</span></h1>
        <p className="hero-description">The people, the places, the possibilities. Get there on your own terms.</p>
        <div className="hero-actions">
          <Link to="/login" className="primary-action">Get a ride <i className="ri-arrow-right-up-line" /></Link>
          <Link to="/Captain-Signup" className="text-action">Become a driver <i className="ri-arrow-right-line" /></Link>
        </div>
        <div className="hero-proof"><div className="proof-avatars"><span>J</span><span>M</span><span>A</span></div><p>Good days start<br />with getting there.</p><i className="ri-sparkling-2-line" /></div>
      </div>
      <div className="hero-visual" role="img" aria-label="A car on a sunlit city street">
        <div className="visual-shade" />
        <div className="route-card"><span className="route-icon"><i className="ri-map-pin-2-line" /></span><div><small>YOUR NEXT STOP</small><strong>Somewhere good.</strong></div><i className="ri-arrow-up-right-line route-arrow" /></div>
        <div className="image-caption"><span>01 / 03</span><span>THE CITY IS YOURS <i className="ri-arrow-right-line" /></span></div>
      </div>
      <div className="hero-side-note">A LITTLE MORE LIFE, ON THE WAY <span>↘</span></div>
    </section>

    <section className="landing-bottom" id="drive"><div><span className="bottom-index">01 — GO YOUR WAY</span><p>One tap opens up <span>your whole city.</span></p></div><Link to="/Captain-Login" className="driver-link"><span className="driver-icon"><i className="ri-steering-2-line" /></span><span><small>BE YOUR OWN BOSS</small><strong>Drive with Uber</strong></span><i className="ri-arrow-right-up-line driver-arrow" /></Link></section>
    <span className="landing-orbit orbit-one" /><span className="landing-orbit orbit-two" />
  </main>
);

export default Start;
