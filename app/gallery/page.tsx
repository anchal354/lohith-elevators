
"use client";

import Image from "next/image";
import { useState } from "react";

const galleryImages = [
  { src: "/images/DSC00375.jpg", alt: "Lohith Elevators showroom", title: "Our Showroom" },
  { src: "/images/DSC00386.jpg", alt: "Lohith Elevators team member", title: "Our Team" },
  { src: "/images/DSC00389.jpg", alt: "Lohith Elevators team member", title: "Our Team" },
  { src: "/images/DSC00399.jpg", alt: "Lohith Elevators team", title: "Our Team" },
  { src: "/images/DSC00403.jpg", alt: "Lohith Elevators technicians", title: "Our Technicians" },
  { src: "/images/DSC00407.jpg", alt: "Lohith Elevators team outside showroom", title: "Our Team" },
  { src: "/images/DSC00415.jpg", alt: "Elevator installation", title: "Elevator Installation" },
  { src: "/images/DSC00420.jpg", alt: "Elevator interior", title: "Elevator Interiors" },
  { src: "/images/DSC00427.jpg", alt: "Elevator machinery", title: "Elevator Components" },
  { src: "/images/DSC00432.jpg", alt: "Modern elevator", title: "Elevator Projects" },
  { src: "/images/DSC00439.jpg", alt: "Elevator installation", title: "Elevator Installation" },
  { src: "/images/DSC00444.jpg", alt: "Elevator installation", title: "Elevator Projects" },
  { src: "/images/DSC00447.jpg", alt: "Elevator interior", title: "Elevator Interiors" },
  { src: "/images/DSC00452.jpg", alt: "Elevator motor equipment", title: "Elevator Machinery" },
  { src: "/images/DSC00457.jpg", alt: "Elevator installation", title: "Elevator Projects" },
  { src: "/images/DSC00460.jpg", alt: "Elevator doors", title: "Elevator Doors" },
  { src: "/images/DSC00464.jpg", alt: "Elevator ceiling detail", title: "Elevator Design" },
  { src: "/images/DSC00468.jpg", alt: "Elevator motor", title: "Elevator Machinery" },
  { src: "/images/DSC00474.jpg", alt: "Elevator shaft", title: "Installation Work" },
  { src: "/images/DSC00482.jpg", alt: "Elevator interior", title: "Elevator Interiors" },
  { src: "/images/DSC00486.jpg", alt: "Elevator motor component", title: "Elevator Components" },
  { src: "/images/DSC00487.jpg", alt: "Elevator control panel", title: "Control Systems" },
  { src: "/images/DSC00490.jpg", alt: "Building elevator project", title: "Our Projects" },
  { src: "/images/DSC00494.jpg", alt: "Building exterior", title: "Building Projects" },
  { src: "/images/DSC00498.jpg", alt: "Elevator installation", title: "Elevator Installation" },
  { src: "/images/DSC00502.jpg", alt: "Elevator installation", title: "Elevator Projects" },
  { src: "/images/DSC00506.jpg", alt: "Elevator control system", title: "Control Systems" },
  { src: "/images/DSC00514.jpg", alt: "Elevator motor equipment", title: "Elevator Machinery" },
  { src: "/images/DSC00518.jpg", alt: "Elevator control panel", title: "Control Systems" },
  { src: "/images/DSC00520.jpg", alt: "Elevator technicians at work", title: "Our Technicians" },
  { src: "/images/DSC00525.jpg", alt: "Lohith Elevators technicians", title: "Our Team" },
  { src: "/images/DSC00528.jpg", alt: "Elevator technician working", title: "Maintenance Work" },
  { src: "/images/DSC00529.jpg", alt: "Elevator service technicians", title: "Service & Maintenance" },
  { src: "/images/DSC00532.jpg", alt: "Elevator shaft installation", title: "Installation Work" },
  { src: "/images/DSC00533.jpg", alt: "Elevator technician at work", title: "Service Work" },
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<
    (typeof galleryImages)[number] | null
  >(null);

  return (
    <>
      {/* PREMIUM GALLERY HERO */}
      <section className="gallery-hero">
        <div className="gallery-hero-overlay">
          <div className="container gallery-hero-content">
            <div className="gallery-hero-left">
              <div className="gallery-breadcrumb">
                HOME <span>/</span> GALLERY
              </div>

              <span className="gallery-tag">
                OUR WORK • OUR PRIDE
              </span>

              <h1>
                Crafting Vertical
                <br />
                <span>Experiences.</span>
              </h1>

              <p>
                Explore our journey through real projects, expert
                installation work and the people behind Lohith Elevators.
              </p>

              <a href="#gallery-projects" className="gallery-explore">
                EXPLORE OUR WORK <span>↗</span>
              </a>
            </div>

            <div className="gallery-hero-right">
              <div className="gallery-count">
                <strong>35</strong>
                <span>
                  ORIGINAL PROJECT
                  <br />
                  PHOTOGRAPHS
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY PHOTOS */}
      <section className="section" id="gallery-projects">
        <div className="container">
          <div className="gallery-heading">
            <span className="eyebrow">PROJECT SHOWCASE</span>
            <h2 className="section-title">A Look at Our Work</h2>
            <p className="lead">
              Explore our original project photographs, installation work
              and the team behind Lohith Elevators.
            </p>
          </div>

          <div className="gallery-grid">
            {galleryImages.map((item, index) => (
              <button
                className="gallery-card"
                key={item.src}
                type="button"
                onClick={() => setSelectedImage(item)}
                aria-label={`View ${item.title}`}
              >
                <div className="image-wrap">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 520px) 100vw, (max-width: 800px) 50vw, 33vw"
                    unoptimized
                  />

                  <span className="image-zoom">↗</span>
                </div>

                <div className="gallery-caption">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE PREVIEW */}
      {selectedImage && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <button
            className="lightbox-close"
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
          >
            ×
          </button>

          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="lightbox-image">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                sizes="90vw"
                unoptimized
              />
            </div>

            <h3>{selectedImage.title}</h3>
          </div>
        </div>
      )}

      {/* PAGE STYLES */}
      <style jsx>{`
        /* HERO SECTION */

        .gallery-hero {
          position: relative;
          min-height: 520px;
          color: white;
          background-image: url("/images/DSC00432.jpg");
          background-size: cover;
          background-position: center 45%;
          overflow: hidden;
        }

        .gallery-hero-overlay {
          min-height: 520px;
          display: flex;
          align-items: center;
          background: linear-gradient(
            90deg,
            rgba(5, 18, 42, 0.96) 0%,
            rgba(8, 28, 65, 0.88) 52%,
            rgba(8, 28, 65, 0.35) 100%
          );
        }

        .gallery-hero-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 35px;
          padding-top: 65px;
          padding-bottom: 65px;
        }

        .gallery-breadcrumb {
          color: #c6d7f5;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          margin-bottom: 32px;
        }

        .gallery-breadcrumb span {
          color: #60a5fa;
          margin: 0 10px;
        }

        .gallery-tag {
          display: inline-block;
          color: #93c5fd;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 3px;
          margin-bottom: 18px;
        }

        .gallery-hero h1 {
          font-size: clamp(42px, 6vw, 72px);
          line-height: 1.08;
          font-weight: 800;
          letter-spacing: -2px;
          margin: 0 0 24px;
          color: white;
        }

        .gallery-hero h1 span {
          color: #60a5fa;
        }

        .gallery-hero-left p {
          color: #d8e4f7;
          max-width: 570px;
          line-height: 1.9;
          font-size: 16px;
          margin-bottom: 30px;
        }

        .gallery-explore {
          display: inline-flex;
          align-items: center;
          gap: 22px;
          padding: 15px 23px;
          color: white;
          background: #2563eb;
          border-radius: 5px;
          text-decoration: none;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1px;
          transition: background 0.3s, transform 0.3s;
        }

        .gallery-explore:hover {
          background: #3b82f6;
          transform: translateY(-3px);
        }

        .gallery-explore span {
          font-size: 19px;
        }

        .gallery-hero-right {
          flex-shrink: 0;
          padding: 30px;
          border-left: 2px solid #60a5fa;
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(8px);
        }

        .gallery-count strong {
          display: block;
          font-size: 65px;
          line-height: 1;
          color: white;
        }

        .gallery-count span {
          display: block;
          color: #bfdbfe;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          line-height: 1.8;
          margin-top: 12px;
        }

        /* GALLERY HEADING */

        .gallery-heading {
          text-align: center;
          margin-bottom: 38px;
        }

        /* GALLERY GRID */

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }

        .gallery-card {
          display: block;
          width: 100%;
          padding: 0;
          overflow: hidden;
          text-align: left;
          border-radius: 14px;
          border: 1px solid #e7ecf4;
          background: white;
          cursor: pointer;
          transition: transform 0.25s, box-shadow 0.25s;
        }

        .gallery-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 35px #102b5520;
        }

        .image-wrap {
          position: relative;
          height: 250px;
          overflow: hidden;
          background: #edf1f7;
        }

        .image-wrap :global(img) {
          object-fit: cover;
          transition: transform 0.4s;
        }

        .gallery-card:hover .image-wrap :global(img) {
          transform: scale(1.06);
        }

        .image-zoom {
          position: absolute;
          right: 14px;
          bottom: 14px;
          display: grid;
          place-items: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          color: white;
          background: #1d4ed8;
          font-size: 20px;
          opacity: 0;
          transition: opacity 0.25s;
        }

        .gallery-card:hover .image-zoom {
          opacity: 1;
        }

        .gallery-caption {
          padding: 18px;
        }

        .gallery-caption span {
          color: #1d4ed8;
          font-size: 12px;
          font-weight: 800;
        }

        .gallery-caption h3 {
          margin: 8px 0 0;
          color: #10213d;
          font-size: 18px;
        }

        /* IMAGE LIGHTBOX */

        .gallery-lightbox {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 30px;
          background: rgba(4, 12, 28, 0.94);
        }

        .lightbox-content {
          width: min(900px, 100%);
          text-align: center;
        }

        .lightbox-image {
          position: relative;
          width: 100%;
          height: min(72vh, 650px);
        }

        .lightbox-image :global(img) {
          object-fit: contain;
        }

        .lightbox-content h3 {
          margin-top: 16px;
          color: white;
          font-size: 20px;
        }

        .lightbox-close {
          position: absolute;
          top: 18px;
          right: 28px;
          border: 0;
          background: transparent;
          color: white;
          font-size: 42px;
          cursor: pointer;
        }

        /* TABLET */

        @media (max-width: 800px) {
          .gallery-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        /* MOBILE */

        @media (max-width: 700px) {
          .gallery-hero,
          .gallery-hero-overlay {
            min-height: auto;
          }

          .gallery-hero-content {
            flex-direction: column;
            align-items: flex-start;
            padding-top: 55px;
            padding-bottom: 55px;
          }

          .gallery-hero h1 {
            font-size: 44px;
          }

          .gallery-hero-right {
            padding: 15px 22px;
          }

          .gallery-count strong {
            font-size: 45px;
          }
        }

        @media (max-width: 520px) {
          .gallery-grid {
            grid-template-columns: 1fr;
          }

          .image-wrap {
            height: 240px;
          }

          .gallery-lightbox {
            padding: 15px;
          }
        }
      `}</style>
    </>
  );
}
