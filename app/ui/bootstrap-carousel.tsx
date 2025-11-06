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
    <div ref={carouselRef} className="w-full">
      <div id="carouselExampleDark" className="carousel carousel-dark slide w-full" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        <div className="carousel-inner w-full">
          <div className="carousel-item active" data-bs-interval="10000">
            <Image src="/juwaralogo.png" className="d-block w-100" alt="Juwara Solutions Logo" width={800} height={500} style={{ objectFit: 'cover', width: '100%', height: '500px' }} />
            <h5 className="text-2xl font-bold text-gray-900 mb-2 text-center mt-4">Juwara Solutions Logo</h5>
            <p className="text-lg text-gray-700 text-center mb-4">Your trusted technology partner.</p>
          </div>
          <div className="carousel-item" data-bs-interval="2000">
            <Image src="/hero-desktop.png" className="d-block w-100" alt="Hero Desktop Image" width={800} height={500} style={{ objectFit: 'cover', width: '100%', height: '500px' }} />
            <h5 className="text-2xl font-bold text-gray-900 mb-2 text-center mt-4">Hero Desktop Image</h5>
            <p className="text-lg text-gray-700 text-center mb-4">Innovative solutions for your business needs.</p>
          </div>
          <div className="carousel-item">
            <Image src="/2.png" className="d-block w-100" alt="Project Image" width={800} height={500} style={{ objectFit: 'cover', width: '100%', height: '500px' }} />
            <h5 className="text-2xl font-bold text-gray-900 mb-2 text-center mt-4">Project Image</h5>
            <p className="text-lg text-gray-700 text-center mb-4">Delivering excellence in every project.</p>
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

