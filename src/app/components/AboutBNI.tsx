'use client';
import React from 'react';
import '../styles/AboutBNI.css';

const AboutBNI = () => {
    return (
        <section className="about-bni-wrapper">
            <div className="about-bni-container">

                {/* Left Section */}
                <div className="about-bni-left">
                    <h2 className="about-bni-heading">
                        Partner with <span className="red">E-Karigar<sup>™</sup></span>, the world&apos;s trusted leader in <span className="red">Website Design</span> and <span className="red">Digital Transformation</span> services
                    </h2>

                    <div className="about-bni-video">
                        <div className="video-container">
                            <iframe
                                src="https://www.youtube.com/embed/JTLWbaIKJuw"
                                title="What is BNI - How BNI Helps Small Businesses Grow"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                    </div>
                </div>

                {/* Right Section */}
                <div className="about-bni-right">
                    <p className="about-bni-paragraph">
                        We help <span className="black">enterprises</span> worldwide build stronger digital presence,
                        transform customer experiences, and achieve measurable business growth
                        through innovative websites, e-commerce platforms, and custom applications.
                    </p>

                    <div className="about-bni-matrix">
                        <div className="matrix-cell top-left">
                            <h3 className="matrix-number">1300+</h3>
                            <p className="matrix-label">Websites Delivered</p>
                        </div>
                        <div className="matrix-cell top-right">
                            <h3 className="matrix-number">25+</h3>
                            <p className="matrix-label">Industries Served</p>
                        </div>
                        <div className="matrix-cell bottom-left">
                            <h3 className="matrix-number">15+</h3>
                            <p className="matrix-label">Countries with Active Clients</p>
                        </div>
                        <div className="matrix-cell bottom-right">
                            <div className="matrix-content">
                                <h3 className="matrix-number red">$500M+</h3>
                                <p className="matrix-label">
                                    Business Impact<br />Generated for Clients
                                </p>
                                <span className="matrix-subtext">FY24–25</span>
                            </div>
                        </div>

                        <div className="matrix-center">
                            <h3 className="matrix-center-number">10+ Years</h3>
                            <p className="matrix-center-label">
                                of Design &amp;<br />Development Excellence
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default AboutBNI;
