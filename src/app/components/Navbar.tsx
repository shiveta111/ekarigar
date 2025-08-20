'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faEnvelope,
    faSearch,
    faChevronDown,
    faChevronRight,
    faBriefcase,
    faShoppingCart,
    faUser,
    faNewspaper,
    faGraduationCap,
    faCode
} from '@fortawesome/free-solid-svg-icons';
import '../styles/Navbar.css';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
        document.body.classList.toggle('menu-open', !menuOpen);
    };

    const closeMenu = () => {
        setMenuOpen(false);
        setMobileDropdownOpen(false);
        document.body.classList.remove('menu-open');
    };

    const handleDropdownToggle = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDropdownOpen(!dropdownOpen);
    };

    const handleMobileDropdownToggle = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setMobileDropdownOpen(!mobileDropdownOpen);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Element;
            if (!target.closest('.dropdown')) {
                setDropdownOpen(false);
            }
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
                        style={{ objectFit: 'contain', height: 'auto' }}
                    />
                </div>

                <nav className="desktopNav">
                    <div className="navLinks">
                        <div className={`dropdown ${dropdownOpen ? 'open' : ''}`}>
                            <button
                                className="dropdown-trigger"
                                onClick={handleDropdownToggle}
                            >
                                Websites We Build
                                <FontAwesomeIcon icon={faChevronDown} className="arrow" />
                            </button>

                            <div className="dropdown-menu" onClick={(e) => e.stopPropagation()}>
                                <ul>
                                    <li><Link href="#"><FontAwesomeIcon icon={faBriefcase} /> Business Websites</Link></li>
                                    <li><Link href="#"><FontAwesomeIcon icon={faShoppingCart} /> E-Commerce Stores</Link></li>
                                    <li><Link href="#"><FontAwesomeIcon icon={faUser} /> Portfolio Websites</Link></li>
                                    <li><Link href="#"><FontAwesomeIcon icon={faNewspaper} /> Blogs & News Portals</Link></li>
                                    <li><Link href="#"><FontAwesomeIcon icon={faGraduationCap} /> Educational Websites</Link></li>
                                    <li><Link href="#"><FontAwesomeIcon icon={faCode} /> Custom Websites</Link></li>
                                </ul>
                            </div>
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
                        <Link href="#" className="letsTalk">Lets Talk 💬</Link>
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

                {/* Mobile Menu */}
                <div className={`mobileMenu ${menuOpen ? 'open' : ''}`}>
                    <button className="closeButton" onClick={closeMenu}>×</button>

                    <nav className="mobileNavLinks">
                        {/* Dropdown item with functional submenu */}
                        <div className={`mobileDropdown ${mobileDropdownOpen ? 'open' : ''}`}>
                            <div
                                className="mobileNavItem hasSubmenu"
                                onClick={handleMobileDropdownToggle}
                            >
                                <span>Websites We Build</span>
                                <FontAwesomeIcon
                                    icon={faChevronRight}
                                    className="mobileChevron"
                                />
                            </div>
                            <div className="mobileSubmenu">
                                <Link href="#" onClick={closeMenu}>
                                    <FontAwesomeIcon icon={faBriefcase} /> Business Websites
                                </Link>
                                <Link href="#" onClick={closeMenu}>
                                    <FontAwesomeIcon icon={faShoppingCart} /> E-Commerce Stores
                                </Link>
                                <Link href="#" onClick={closeMenu}>
                                    <FontAwesomeIcon icon={faUser} /> Portfolio Websites
                                </Link>
                                <Link href="#" onClick={closeMenu}>
                                    <FontAwesomeIcon icon={faNewspaper} /> Blogs & News Portals
                                </Link>
                                <Link href="#" onClick={closeMenu}>
                                    <FontAwesomeIcon icon={faGraduationCap} /> Educational Websites
                                </Link>
                                <Link href="#" onClick={closeMenu}>
                                    <FontAwesomeIcon icon={faCode} /> Custom Websites
                                </Link>
                            </div>
                        </div>

                        {/* Regular menu items - NO CHEVRONS */}
                        <Link href="#" className="mobileNavItem" onClick={closeMenu}>
                            Industries Served
                        </Link>
                        <Link href="#" className="mobileNavItem" onClick={closeMenu}>
                            Global Reach
                        </Link>
                        <Link href="#" className="mobileNavItem" onClick={closeMenu}>
                            Proven Results
                        </Link>
                        <Link href="#" className="mobileNavItem" onClick={closeMenu}>
                            Global Brands
                        </Link>
                    </nav>

                    {/* CTA Button */}
                    <button className="mobileCTA" onClick={closeMenu}>
                        SCHEDULE CONSULTATION
                    </button>

                    {/* Email */}
                    <Link href="mailto:info@ekarigar.com" className="mobileSupport">
                        <FontAwesomeIcon icon={faEnvelope} className="email-icon" />
                        info@ekarigar.com
                    </Link>

                    {/* Professional Social Icons */}
                    <div className="mobileSocials">
                        <Link href="#" aria-label="Facebook" className="social-icon facebook">
                            f
                        </Link>
                        <Link href="#" aria-label="LinkedIn" className="social-icon linkedin">
                            in
                        </Link>
                        <Link href="#" aria-label="Instagram" className="social-icon instagram">
                            ig
                        </Link>
                        <Link href="#" aria-label="YouTube" className="social-icon youtube">
                            yt
                        </Link>
                        <Link href="#" aria-label="Twitter" className="social-icon twitter">
                            tw
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;