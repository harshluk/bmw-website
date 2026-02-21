import React, { useEffect, useRef } from 'react';
import './Features.css';

const Features = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                    }
                });
            },
            { threshold: 0.3 }
        );

        const elements = containerRef.current.querySelectorAll('.animate-on-scroll');
        elements.forEach((el) => observer.observe(el));

        return () => {
            elements.forEach((el) => observer.unobserve(el));
        };
    }, []);

    return (
        <section className="features-section" ref={containerRef}>
            <div className="features-grid">
                <div className="feature-content animate-on-scroll slide-right">
                    <h2 className="feature-title">THE FUTURE OF<br />MOBILITY</h2>
                    <div className="feature-divider"></div>
                    <p className="feature-text">
                        Immerse yourself in our cutting-edge 3D rendering pipeline. We merge technological precision with artistic vision to design the ultimate driving machine. From wireframe to photorealistic rendering, every curve is meticulously crafted.
                    </p>
                    <ul className="feature-list">
                        <li><span>01</span> Next-Gen Aerodynamics</li>
                        <li><span>02</span> Carbon Core Technology</li>
                        <li><span>03</span> AI-Enhanced Design</li>
                    </ul>
                    <button className="hollow-btn">Explore Technology</button>
                </div>
                <div className="feature-image-container animate-on-scroll slide-left">
                    <div className="image-glow"></div>
                    <img src="/images/car_tech.png" alt="3D Tech Render of BMW" className="feature-img" />
                </div>
            </div>
        </section>
    );
};

export default Features;
