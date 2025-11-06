'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

declare global {
  interface Window {
    bootstrap: any;
  }
}

export default function BootstrapCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Dynamically import Bootstrap JavaScript
    const initCarousel = async () => {
      if (typeof window !== 'undefined' && carouselRef.current) {
        try {
          // Import Bootstrap JS
          const bootstrap = await import('bootstrap');
          
          // Initialize carousel
          const carouselElement = carouselRef.current.querySelector('#carouselExampleDark') as HTMLElement;
          if (carouselElement && bootstrap.Carousel) {
            new bootstrap.Carousel(carouselElement, {
              interval: 5000,
              ride: 'carousel',
              wrap: true,
            });
          }
        } catch (error) {
          console.error('Error initializing Bootstrap carousel:', error);
        }
      }
    };

    initCarousel();
  }, []);

  return (
    <div ref={carouselRef} className="w-full" style={{ height: '500px' }}>
      <div id="carouselExampleDark" className="carousel carousel-dark slide w-full h-full" data-bs-ride="carousel" style={{ height: '500px' }}>
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        <div className="carousel-inner w-full h-full">
          <div className="carousel-item active h-full" data-bs-interval="10000">
            <Image src="/juwaralogo.png" className="d-block w-100 h-full" alt="Juwara Solutions Logo" width={800} height={500} style={{ objectFit: 'cover', width: '100%', height: '500px' }} />
            <div className="carousel-caption d-none d-md-block">
              <h5>Juwara Solutions Logo</h5>
              <p>Your trusted technology partner.</p>
            </div>
          </div>
          <div className="carousel-item h-full" data-bs-interval="2000">
            <Image src="/hero-desktop.png" className="d-block w-100 h-full" alt="Hero Desktop Image" width={800} height={500} style={{ objectFit: 'cover', width: '100%', height: '500px' }} />
            <div className="carousel-caption d-none d-md-block">
              <h5>Hero Desktop Image</h5>
              <p>Innovative solutions for your business needs.</p>
            </div>
          </div>
          <div className="carousel-item h-full">
            <Image src="/2.png" className="d-block w-100 h-full" alt="Project Image" width={800} height={500} style={{ objectFit: 'cover', width: '100%', height: '500px' }} />
            <div className="carousel-caption d-none d-md-block">
              <h5>Project Image</h5>
              <p>Delivering excellence in every project.</p>
            </div>
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}

