// import React from 'react';
// import './Footer.scss';
// import footer_logo from '../../assets/footer_logo.svg';
// import user_icon from '../../assets/user_icon.svg';
// import AnchorLink from 'react-anchor-link-smooth-scroll';

// const Footer = () => {
//   return (
//     <div className="footer">
//       <div className="footer-top">
//         <div className="footer-top-left">
//           <img src={footer_logo} alt="Footer Logo" />
//           <p>
//             Thank you for visiting my portfolio. I'm always open to new opportunities, collaborations,
//             or just a friendly hello. Let's connect and create something amazing!
//           </p>
//         </div>

//         <div className="footer-top-right">
//           <div className="footer-email-input">
//             <img src={user_icon} alt="User Icon" />
//             <input type="email" placeholder="Enter your email" />
//           </div>
//           <div className="footer-subscribe">Subscribe</div>
//         </div>
//       </div>

//       <hr />

//       <div className="footer-bottom">
//         <p className="footer-bottom-left">
//           &copy; {new Date().getFullYear()} Abhishek Jadhav. All rights reserved.
//         </p>
//         <div className="footer-bottom-right">
//           <p>Terms of Service</p>
//           <p>Privacy Policy</p>
//           <p>
//             <AnchorLink className="anchor-link" offset={50} href="#contact">
//               Connect With Me
//             </AnchorLink>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Footer;



import React from 'react';
import './Footer.scss';
import footer_logo from '../../assets/footer_logo.svg';
import user_icon from '../../assets/user_icon.svg';
import AnchorLink from 'react-anchor-link-smooth-scroll';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-top">
        <div className="footer-top-left">
          <img src={footer_logo} alt="Footer Logo" />
          <p>
            Thank you for visiting my portfolio. I'm always open to new opportunities, collaborations,
            or just a friendly hello. Let's connect and create something amazing!
          </p>
        </div>

        <div className="footer-top-right">
          <div className="footer-email-input">
            <img src={user_icon} alt="User Icon" />
            <input type="email" placeholder="Enter your email" />
          </div>
          <div className="footer-subscribe">Subscribe</div>
        </div>
      </div>

      <hr />

      <div className="footer-bottom">
        <p className="footer-bottom-left">
          &copy; {new Date().getFullYear()} Abhishek Jadhav. All rights reserved.
        </p>

        <div className="footer-bottom-right">
          <p>Terms of Service</p>
          <p>Privacy Policy</p>
          <p>
            <AnchorLink className="anchor-link" offset={50} href="#contact">
              Connect With Me
            </AnchorLink>
          </p>
          <div className="social-icons">
            <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub size={24} />
            </a>
            <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin size={24} />
            </a>
            <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <FaTwitter size={24} />
            </a>
            <a href="https://instagram.com/yourusername" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram size={24} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
