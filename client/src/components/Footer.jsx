import './footer.css'
import {Link} from 'react-router-dom'
import {BsArrowUpCircle} from 'react-icons/bs';
import {AiFillGithub} from 'react-icons/ai';
import {AiOutlineMail} from 'react-icons/ai';

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

const Footer = () => {
    return (
        <>
        <footer>
            <div id='footer-top'>
                <Link className='footer-links back-to-top' onClick={scrollToTop}>
                    <BsArrowUpCircle/>
                    <span>Back to Top</span>
                </Link>
            </div>

            <div id='footer-main'>
                <div id='footer-brand'>
                    <div className='brand-logo'>
                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                            <rect width="32" height="32" rx="8" fill="url(#brand-gradient)"/>
                            <path d="M16 8C14.4 8 13 9.4 13 11C13 12.6 14.4 14 16 14C17.6 14 19 12.6 19 11C19 9.4 17.6 8 16 8Z" fill="white"/>
                            <path d="M22 16H18V14H14V16H10C9.4 16 9 16.4 9 17V23C9 23.6 9.4 24 10 24H22C22.6 24 23 23.6 23 23V17C23 16.4 22.6 16 22 16Z" fill="white"/>
                            <path d="M16 18V22M14 20H18" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round"/>
                            <defs>
                                <linearGradient id="brand-gradient" x1="0" y1="0" x2="32" y2="32">
                                    <stop stopColor="#6366f1"/>
                                    <stop offset="1" stopColor="#8b5cf6"/>
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                    <div className='brand-text'>
                        <h2 className='brand-name'>HealthVault</h2>
                        <p className='brand-tagline'>Your Health, Secured</p>
                    </div>
                </div>

                <div id='footer-links-section'>
                    <h4 className='footer-heading'>Quick Links</h4>
                    <div className='footer-links-list'>
                        <Link to='/about' className='footer-link' onClick={scrollToTop}>About Us</Link>
                        <Link to='/contact' className='footer-link' onClick={scrollToTop}>Contact</Link>
                        <Link to='/privacy' className='footer-link' onClick={scrollToTop}>Privacy Policy</Link>
                    </div>
                </div>

                <div id='footer-social'>
                    <h4 className='footer-heading'>Connect With Us</h4>
                    <div className='social-icons'>
                        <a href='https://github.com/spursycoder/Med-Pal' className='social-icon' aria-label="GitHub">
                            <AiFillGithub/>
                        </a>
                        <a href="mailto:healthvault@gmail.com" className='social-icon' aria-label="Email">
                            <AiOutlineMail/>
                        </a>
                    </div>
                </div>
            </div>

            <div id='footer-bottom'>
                <p className='copyright'>&copy; 2026 HealthVault. All rights reserved.</p>
            </div>
        </footer>
        </>
    );
}

export default Footer;