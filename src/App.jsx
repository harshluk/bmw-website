import React from 'react';
import HeroSequence from './components/HeroSequence';
import Features from './components/Features';
import ImageGallery from './components/ImageGallery';

function App() {
  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        padding: '1.5rem 5%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 100,
        background: 'linear-gradient(rgba(0,0,0,0.8), transparent)',
        color: '#fff'
      }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '0.1em' }}>
          BMW
        </div>
        <div style={{ display: 'flex', gap: '2rem', fontSize: '0.9rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          <span style={{ cursor: 'pointer', transition: 'color 0.3s' }}>Models</span>
          <span style={{ cursor: 'pointer', transition: 'color 0.3s' }}>Electric</span>
          <span style={{ cursor: 'pointer', transition: 'color 0.3s' }}>Configurator</span>
          <span style={{ cursor: 'pointer', transition: 'color 0.3s' }}>Visit us</span>
        </div>
      </nav>

      <HeroSequence />

      <Features />

      <ImageGallery />

      <section style={{
        minHeight: '40vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0a0a0a',
        padding: '5rem 2rem',
        borderTop: '1px solid #222'
      }}>
        <div style={{ maxWidth: '800px', textAlign: 'center' }}>
          <h2 style={{ marginBottom: '2rem', fontSize: '3rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Engineering Art</h2>
          <p style={{ fontSize: '1.2rem', color: '#888', lineHeight: 1.8 }}>
            Discover the pinnacle of modern automotive engineering.
            A seamless blend of performance, luxury, and aesthetics that defines the future of driving.
          </p>
        </div>
      </section>

      <footer style={{
        backgroundColor: '#000',
        color: '#666',
        padding: '3rem 5%',
        textAlign: 'center',
        fontSize: '0.9rem',
        borderTop: '1px solid #111'
      }}>
        <p>© 2026 BMW AG. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;
