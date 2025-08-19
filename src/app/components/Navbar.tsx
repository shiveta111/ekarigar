'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faSearch } from '@fortawesome/free-solid-svg-icons';
import '../styles/Navbar.css';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
        document.body.classList.toggle('menu-open', !menuOpen);
    };

    const closeMenu = () => {
        setMenuOpen(false);
        document.body.classList.remove('menu-open');
    };

    const handleDropdownToggle = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDropdownOpen(!dropdownOpen);
    };

    const closeDropdown = () => {
        setDropdownOpen(false);
    };

    useEffect(() => {
        const handleClickOutside = () => {
            setDropdownOpen(false);
        };

        if (dropdownOpen) {
            document.addEventListener('click', handleClickOutside);
        }

        return () => {
            document.removeEventListener('click', handleClickOutside);
            document.body.classList.remove('menu-open');
        };
    }, [dropdownOpen]);

    return (
        <div className="navbarOuter">
            <div className="navbarContainer">

                <div className="logo">
                    <Image
                        src="/assets/ekarigar.png"
                        alt="E-karigar Logo"
                        width={120}
                        height={50}
                        priority
                        style={{
                            objectFit: 'contain',
                            height: 'auto'
                        }}
                    />
                </div>


                <nav className="desktopNav">
                    <div className="navLinks">
                        <div
                            className="dropdown"
                            onMouseEnter={() => setDropdownOpen(true)}
                            onMouseLeave={() => setDropdownOpen(false)}
                        >
                            <button
                                className="dropdown-trigger"
                                onClick={handleDropdownToggle}
                            >
                                Websites We Build
                                <span className={`arrow ${dropdownOpen ? 'rotated' : ''}`}>▼</span>
                            </button>

                            {dropdownOpen && (
                                <div className="dropdown-menu">
                                    <ul>
                                        <li><Link href="#" onClick={closeDropdown}>Business Websites</Link></li>
                                        <li><Link href="#" onClick={closeDropdown}>E-Commerce Stores</Link></li>
                                        <li><Link href="#" onClick={closeDropdown}>Portfolio Websites</Link></li>
                                        <li><Link href="#" onClick={closeDropdown}>Blogs & News Portals</Link></li>
                                        <li><Link href="#" onClick={closeDropdown}>Educational Websites</Link></li>
                                        <li><Link href="#" onClick={closeDropdown}>Custom Websites</Link></li>
                                    </ul>
                                </div>
                            )}
                        </div>

                        <Link href="#" className="nav-link">Industries Served</Link>
                        <Link href="#" className="nav-link">Global Reach</Link>
                        <Link href="#" className="nav-link">Proven Results</Link>
                        <Link href="#" className="nav-link">Global Brands</Link>
                    </div>

                    <div className="rightSection">
                        <div className="email">
                            <FontAwesomeIcon icon={faEnvelope} className="email-icon" />
                            <span>info@ekarigar.com</span>
                        </div>
                        <Link href="#" className="letsTalk">
                            Lets Talk 💬
                        </Link>
                        <button className="consultationButton">Schedule Consultation</button>
                    </div>
                </nav>

                <div className="mobileControls">
                    <FontAwesomeIcon icon={faSearch} className="searchIcon" />
                    <div
                        className={`hamburger ${menuOpen ? 'active' : ''}`}
                        onClick={toggleMenu}
                    >
                        <span />
                        <span />
                        <span />
                    </div>
                </div>


                <div className={`mobileMenu ${menuOpen ? 'open' : ''}`}>
                    <button className="closeButton" onClick={closeMenu}>×</button>

                    <div className="mobileNavLinks">
                        <div className="mobileDropdown">
                            <button
                                className="mobileDropdown-trigger"
                                onClick={handleDropdownToggle}
                            >
                                Websites We Build
                                <span className={`arrow ${dropdownOpen ? 'rotated' : ''}`}>▼</span>
                            </button>

                            {dropdownOpen && (
                                <div className="mobileDropdown-menu">
                                    <ul>
                                        <li><Link href="#" onClick={closeMenu}>Business Websites</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>E-Commerce Stores</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Portfolio Websites</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Blogs & News Portals</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Educational Websites</Link></li>
                                        <li><Link href="#" onClick={closeMenu}>Custom Websites</Link></li>
                                    </ul>
                                </div>
                            )}
                        </div>

                        <Link href="#" onClick={closeMenu}>Industries Served</Link>
                        <Link href="#" onClick={closeMenu}>Global Reach</Link>
                        <Link href="#" onClick={closeMenu}>Proven Results</Link>
                        <Link href="#" onClick={closeMenu}>Global Brands</Link>
                    </div>

                    <div className="mobileRightSection">
                        <div className="email">
                            <FontAwesomeIcon icon={faEnvelope} className="email-icon" />
                            <span>info@ekarigar.com</span>
                        </div>
                        <Link href="#" className="letsTalk" onClick={closeMenu}>
                            Lets Talk 💬
                        </Link>
                        <button className="consultationButton" onClick={closeMenu}>
                            Schedule Consultation
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;