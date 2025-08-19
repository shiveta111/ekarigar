'use client';
import React, { useState, useEffect } from 'react';
import '../styles/HeroSection.css';

const HeroSection = () => {
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const rotatingWords = ['Presence', 'Identity', 'Impact'];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentWordIndex((prevIndex) =>
                (prevIndex + 1) % rotatingWords.length
            );
        }, 1400);

        return () => clearInterval(interval);
    }, [rotatingWords.length]);

    return (
        <section className="bni-hero-wrapper">
            <div className="bni-hero-container">
                <video
                    className="bni-hero-video"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster="/assets/video-poster.jpg"
                >
                    <source src="/assets/BNI Video.mp4" type="video/mp4" />
                    <source src="/assets/BNI Video.webm" type="video/webm" />
                    Your browser does not support the video tag.
                </video>

                <div className="video-overlay"></div>

                <div className="bni-hero-text">
                    <h1>
                        <span className="static-text">Grow Your </span>
                        <span className="rotating-text">
                            {rotatingWords.map((word, index) => (
                                <span
                                    key={word}
                                    className={`rotating-word ${index === currentWordIndex ? 'active' : ''}`}
                                    style={{
                                        animationDelay: `${index * 1.4}s`,
                                    }}
                                >
                                    {word}
                                </span>
                            ))}
                        </span>
                    </h1>
                </div>

                {/* Updated button container with seamless integration */}
                <div className="bni-button-container">
                    <a
                        href="https://www.bni.com/find-a-chapter/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bni-hero-button"
                        aria-label="Schedule a consultation with BNI"
                    >
                        SCHEDULE CONSULTATION
                    </a>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;