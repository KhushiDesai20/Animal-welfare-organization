// Footer.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Footer.css'; // Optional: Import a CSS file for styling

const Footer = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    console.log("Button clicked!");
    navigate('/another-page');
  };

  return (
    <footer className="footer">
      <div className="footer-section">
        <h3>AWO</h3>
        <p>Together we can make this world a better place for our nonhuman companions, one day at a time, one animal at a time!.</p>
        <button onClick={handleClick} className="footer-button">Donate Now</button>
      </div>
      <div className="footer-section">
        <h3>DONORS</h3>
        <p>One Day Meal Programme</p>
        <p>Donate in honor</p>
        <p>Sponsor a dog</p>
      </div>
      <div className="footer-section">
        <h3>Contact</h3>
        <p>Email: info@yourcompany.com</p>
        <p>Phone: (123) 456-7890</p>
      </div>
      <div className="footer-section">
        <h3>Follow Us</h3>
        <div className="contact-info">
        <p>
          <div className="sociall">
          <img src="/images/fb.png" alt="Company Logo" className="fb" />
          <a href="/facebook">Facebook</a> 
          </div>
          <div className="socialll">
          <img src="/images/contact.jpg" alt="Company Logo" className="tele" />
          <a href="/Contact Us"> Contact Us</a>  
          </div>
          <div className="social">
          <img src="/images/instagram.jpg" alt="Company Logo" className="ig" />
          <a href="/instagram"> Instagram</a>
          </div>
        </p>
      </div>
      </div>
    </footer>
  );
};

export default Footer;
