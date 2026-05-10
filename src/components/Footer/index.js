import {FaGoogle, FaTwitter, FaInstagram, FaYoutube} from 'react-icons/fa'
import './index.css'

const Footer = () => (
  <footer className="footer">
    <div className="footer-icons" aria-label="Social media links">
      <a className="footer-icon-link" href="https://www.google.com" aria-label="Google">
        <FaGoogle />
      </a>
      <a className="footer-icon-link" href="https://twitter.com" aria-label="Twitter">
        <FaTwitter />
      </a>
      <a className="footer-icon-link" href="https://www.instagram.com" aria-label="Instagram">
        <FaInstagram />
      </a>
      <a className="footer-icon-link" href="https://www.youtube.com" aria-label="YouTube">
        <FaYoutube />
      </a>
    </div>
    <p className="footer-text">Contact Us</p>
  </footer>
)

export default Footer
