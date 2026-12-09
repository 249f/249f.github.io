import React, { useEffect, useState } from 'react';
import './Navbar.css';
import MyLogo from '../../assets/images/MyLogo.png'
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import ContactModal from '../ContactModal/ContactModal';

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const [isContactOpen, setIsContactOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        if (!isMenuOpen) return undefined;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') setIsMenuOpen(false);
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isMenuOpen]);

    const handleNavigate = () => setIsMenuOpen(false);
    const openContact = () => {
        setIsMenuOpen(false);
        setIsContactOpen(true);
    };

    const themeToggle = (
        <div className='theme-toggle' onClick={toggleTheme} role="button" tabIndex={0} aria-label="Toggle theme" onKeyDown={(e) => e.key === 'Enter' && toggleTheme()}>
            <div className='theme-toggle-track'>
                <span className='theme-toggle-icon theme-icon-sun'>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="5" />
                        <line x1="12" y1="1" x2="12" y2="3" />
                        <line x1="12" y1="21" x2="12" y2="23" />
                        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                        <line x1="1" y1="12" x2="3" y2="12" />
                        <line x1="21" y1="12" x2="23" y2="12" />
                        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                    </svg>
                </span>
                <span className='theme-toggle-icon theme-icon-moon'>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                </span>
                <div className={`theme-toggle-thumb ${theme === 'light' ? 'thumb-light' : ''}`} />
            </div>
        </div>
    );

    return (
        <>
            <div className="navbar">
                <div className='logo-holder'>
                    <img src={MyLogo} alt="logo" />
                </div>
                <div className='links-holder'>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/projects">Projects</Link></li>
                        <li><Link to="/certificates">Certificates</Link></li>
                    </ul>
                </div>
                <div className='navbar-right'>
                    {themeToggle}
                    <div className='button-holder'>
                        <button onClick={openContact}>Contact Me</button>
                    </div>
                </div>
                <button
                    className={`mobile-menu-toggle${isMenuOpen ? ' is-open' : ''}`}
                    type="button"
                    onClick={() => setIsMenuOpen((open) => !open)}
                    aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-navigation"
                >
                    <span />
                    <span />
                    <span />
                </button>
            </div>
            <div className={`mobile-drawer-backdrop${isMenuOpen ? ' is-visible' : ''}`} onClick={handleNavigate} aria-hidden="true" />
            <aside id="mobile-navigation" className={`mobile-drawer${isMenuOpen ? ' is-open' : ''}`} aria-hidden={!isMenuOpen}>
                <div className="mobile-drawer-header">
                    <span className="mobile-drawer-label">Navigation</span>
                    <button className="mobile-menu-toggle mobile-drawer-close is-open" type="button" onClick={handleNavigate} aria-label="Close navigation menu">
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
                <nav className="mobile-drawer-links" aria-label="Mobile navigation">
                    <Link to="/" onClick={handleNavigate}><span>01</span>Home</Link>
                    <Link to="/projects" onClick={handleNavigate}><span>02</span>Projects</Link>
                    <Link to="/certificates" onClick={handleNavigate}><span>03</span>Certificates</Link>
                </nav>
                <div className="mobile-drawer-footer">
                    <div className="mobile-drawer-theme">
                        <span>Appearance</span>
                        {themeToggle}
                    </div>
                    <button className="mobile-contact-button" type="button" onClick={openContact}>Contact Me</button>
                </div>
            </aside>
            <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
        </>
    );
};

export default Navbar;