import React, { useEffect, useRef } from 'react';
import './ImageGallery.css';

const ImageGallery = () => {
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
            { threshold: 0.2 }
        );

        const elements = containerRef.current.querySelectorAll('.gallery-item');
        elements.forEach((el) => observer.observe(el));

        return () => {
            elements.forEach((el) => observer.unobserve(el));
        };
    }, []);

    return (
        <section className="gallery-section" ref={containerRef}>
            <div className="gallery-header">
                <h2 className="gallery-title">AESTHETICS REDEFINED</h2>
                <p className="gallery-subtitle">Experience the symphony of engineering and design through our premium photorealistic 3D models.</p>
            </div>

            <div className="gallery-container">
                <div className="gallery-item large">
                    <div className="image-wrapper">
                        <img src="/images/car_1.png" alt="Dark Sleek BMW Sports Car" />
                        <div className="overlay">
                            <h3>M SERIES DYNAMICS</h3>
                            <p>Aggressive stance in studio rendering</p>
                        </div>
                    </div>
                </div>

                <div className="gallery-item large">
                    <div className="image-wrapper">
                        <img src="/images/car_2.png" alt="Luxurious BMW at Twilight" />
                        <div className="overlay">
                            <h3>LUXURY EVOLUTION</h3>
                            <p>Scenic cinematic lighting</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ImageGallery;
