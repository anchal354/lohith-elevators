
"use client";

import { useState } from "react";
import Link from "next/link";

const images = {
  hero: "https://images.unsplash.com/photo-1758448721149-aa0ce8e1b2c9?auto=format&fit=crop&w=2000&q=85",
  intro: "https://images.unsplash.com/photo-1757086041879-e8c2aed9cb19?auto=format&fit=crop&w=1200&q=85",
  approach: "https://images.unsplash.com/photo-1758193017781-e3aee6c3e359?auto=format&fit=crop&w=1200&q=85",
};

const values = [
  {
    number: "01",
    title: "Quality First",
    text: "We focus on quality in every stage, from selecting components to installation and ongoing service.",
    icon: "✦",
  },
  {
    number: "02",
    title: "Safety Always",
    text: "Safety remains an essential priority in our approach to elevator solutions and maintenance.",
    icon: "⬡",
  },
  {
    number: "03",
    title: "Customer Trust",
    text: "We believe in clear communication, dependable support and long-term customer relationships.",
    icon: "◇",
  },
  {
    number: "04",
    title: "Continuous Improvement",
    text: "We keep improving our processes and solutions to meet changing customer requirements.",
    icon: "↗",
  },
];

const approach = [
  {
    number: "01",
    title: "Understand",
    text: "We begin by understanding the building, its requirements and the customer's expectations.",
  },
  {
    number: "02",
    title: "Deliver",
    text: "We focus on suitable elevator solutions and careful execution at every stage.",
  },
  {
    number: "03",
    title: "Support",
    text: "We value ongoing support and building lasting relationships with our customers.",
  },
];

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState("mission");

  return (
    <main className="about-page">

      {/* HERO */}
      <section
        className="about-hero"
        style={{ backgroundImage: `linear-gradient(90deg, #071629ed 0%, #102c4dcc 60%, #102c4d70 100%), url("${images.hero}")` }}
      >
        <div className="about-container hero-content">
          <span className="section-label">LOHITH ELEVATORS · ABOUT US</span>

          <h1>
            Elevating Standards.
            <br />
            <span>Building Trust.</span>
          </h1>

          <p>
            Moving people with dependable elevator solutions,
            thoughtful engineering and a commitment to quality.
          </p>

          <div className="hero-actions">
            <Link href="/contact" className="primary-btn">
              Get in Touch ↗
            </Link>

            <a href="#our-story" className="outline-btn">
              Discover Our Story ↓
            </a>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="about-section" id="our-story">
        <div className="about-container intro-grid">
          <div className="intro-image image-frame">
            <img src={images.intro} alt="Modern elevator doors and building interior" />
            <div className="image-caption">
              <span>LOHITH ELEVATORS</span>
              <h3>Moving You Towards Better.</h3>
            </div>
          </div>

          <div className="intro-content">
            <span className="section-label">WHO WE ARE</span>

            <h2>
              Moving People.
              <br />
              <span>Building Confidence.</span>
            </h2>

            <p>
              At Lohith Elevators, we believe that an elevator is
              more than a way to move between floors. It is an
              important part of the comfort, convenience and
              accessibility of a building.
            </p>

            <p>
              We provide elevator solutions with a focus on
              installation, modernization, repair and maintenance.
              Our approach is built around understanding each
              building's requirements and delivering dependable support.
            </p>

            <p>
              Our goal is to make every journey smoother through
              quality-focused work and customer-oriented service.
            </p>

            <Link href="/services" className="text-link">
              Explore Our Services ↗
            </Link>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="approach-section">
        <div className="about-container">
          <div className="center-heading">
            <span className="section-label">OUR APPROACH</span>
            <h2>
              The Principles Behind
              <br />
              <span>Every Elevation.</span>
            </h2>
            <p>
              We bring together thoughtful planning, quality-focused
              execution and reliable customer support.
            </p>
          </div>

          <div className="approach-grid">
            {approach.map((item, index) => (
              <article className="approach-card" key={item.number}>
                <div className="card-number">{item.number}</div>
                <div className="card-icon">{["⌖", "⚙", "↗"][index]}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <div className="card-line" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="about-section purpose-section">
        <div className="about-container purpose-grid">
          <div className="purpose-image image-frame">
            <img src={images.approach} alt="Modern elevator lobby architecture" />
            <div className="purpose-image-overlay">
              <span>OUR PURPOSE</span>
              <h3>Moving Forward Together.</h3>
              <p>Quality · Safety · Trust</p>
            </div>
          </div>

          <div className="purpose-content">
            <span className="section-label">OUR PURPOSE</span>
            <h2>
              What Drives <span>Us.</span>
            </h2>

            <div className="purpose-tabs">
              <button
                type="button"
                className={activeTab === "mission" ? "active" : ""}
                onClick={() => setActiveTab("mission")}
              >
                Our Mission
              </button>

              <button
                type="button"
                className={activeTab === "vision" ? "active" : ""}
                onClick={() => setActiveTab("vision")}
              >
                Our Vision
              </button>
            </div>

            {activeTab === "mission" ? (
              <div className="tab-panel">
                <span className="purpose-symbol">◎</span>
                <h3>Our Mission</h3>
                <p>
                  To deliver dependable elevator solutions through
                  quality-focused work, safety-conscious practices
                  and customer-oriented service.
                </p>
                <div className="purpose-highlight">
                  ✦ Quality, safety and trust guide our approach.
                </div>
              </div>
            ) : (
              <div className="tab-panel">
                <span className="purpose-symbol">◇</span>
                <h3>Our Vision</h3>
                <p>
                  To build lasting trust by continuously improving
                  the way we deliver elevator solutions and support
                  the people who use them.
                </p>
                <div className="purpose-highlight">
                  ✦ Building better experiences, one journey at a time.
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="values-section">
        <div className="about-container">
          <div className="center-heading">
            <span className="section-label">WHAT GUIDES US</span>
            <h2>
              Our Core <span>Values.</span>
            </h2>
            <p>
              The values that shape our work, our decisions and
              our relationships with customers.
            </p>
          </div>

          <div className="values-grid">
            {values.map((value) => (
              <article className="value-card" key={value.number}>
                <div className="value-top">
                  <span>{value.number}</span>
                  <strong>{value.icon}</strong>
                </div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
                <span className="value-arrow">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COMMITMENT */}
      <section className="about-section commitment-section">
        <div className="about-container commitment-grid">
          <div className="commitment-content">
            <span className="section-label">OUR COMMITMENT</span>
            <h2>
              Dependable Solutions.
              <br />
              <span>Reliable Support.</span>
            </h2>
            <p>
              Every building has different needs. We aim to provide
              suitable elevator solutions while keeping quality,
              safety and customer requirements at the centre of our work.
            </p>
            <Link href="/services" className="primary-btn">
              Discover Our Services ↗
            </Link>
          </div>

          <div className="commitment-image image-frame">
            <img src={images.intro} alt="Contemporary elevator installation" />
            <div className="commitment-caption">
              <span>LOHITH ELEVATORS</span>
              <h3>Every Journey Matters.</h3>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="bottom-cta">
        <div className="about-container">
          <span>LET'S BUILD SOMETHING BETTER</span>
          <h2>
            Looking for the Right
            <br />
            Elevator Solution?
          </h2>
          <p>
            Tell us about your building and requirements.
            Our team is ready to connect with you.
          </p>
          <a
            href="https://wa.me/917331100117"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn"
          >
            Chat on WhatsApp ↗
          </a>
        </div>
      </section>

      {/* STYLES */}
      <style>{`
        .about-page {
          width: 100%;
          color: #142941;
          background: #fff;
          overflow: hidden;
        }

        .about-page *,
        .about-page *::before,
        .about-page *::after {
          box-sizing: border-box;
        }

        .about-container {
          width: min(1160px, calc(100% - 48px));
          margin: 0 auto;
        }

        .section-label {
          display: inline-block;
          color: #1684ed;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2.5px;
        }

        .about-page h2 {
          font-size: clamp(32px, 4vw, 46px);
          line-height: 1.2;
          margin: 18px 0 25px;
          letter-spacing: -1px;
        }

        .about-page h2 span,
        .center-heading h2 span {
          color: #4da5ff;
        }

        .about-page p {
          color: #657386;
          line-height: 1.9;
          font-size: 15px;
        }

        /* HERO */

        .about-hero {
          min-height: 540px;
          display: flex;
          align-items: center;
          color: white;
          background-position: center;
          background-size: cover;
          background-repeat: no-repeat;
        }

        .hero-content {
          padding-top: 70px;
          padding-bottom: 70px;
        }

        .hero-content h1 {
          font-size: clamp(42px, 6vw, 72px);
          line-height: 1.1;
          margin: 22px 0;
          font-weight: 800;
          letter-spacing: -1.8px;
        }

        .hero-content h1 span {
          color: #4da5ff;
        }

        .hero-content p {
          max-width: 590px;
          color: #d4dfed;
          font-size: 17px;
          line-height: 1.9;
          margin-bottom: 30px;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }

        .primary-btn,
        .cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: #1684ed;
          color: white;
          text-decoration: none;
          padding: 15px 24px;
          border-radius: 6px;
          font-weight: 750;
          transition: .3s ease;
        }

        .primary-btn:hover,
        .cta-btn:hover {
          background: #0868c4;
          transform: translateY(-4px);
          box-shadow: 0 12px 25px #1684ed40;
        }

        .outline-btn {
          display: inline-flex;
          align-items: center;
          padding: 14px 22px;
          border: 1px solid #ffffff75;
          color: white;
          border-radius: 6px;
          text-decoration: none;
          transition: .3s;
        }

        .outline-btn:hover {
          background: white;
          color: #10243d;
        }

        /* INTRO */

        .about-section {
          padding: 95px 0;
        }

        .intro-grid,
        .purpose-grid,
        .commitment-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: clamp(36px, 5vw, 68px);
          align-items: center;
        }

        .image-frame {
          position: relative;
          width: 100%;
          height: 460px;
          overflow: hidden;
          border-radius: 12px;
          background: #e8edf3;
        }

        .image-frame img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform .7s ease;
        }

        .image-frame:hover img {
          transform: scale(1.05);
        }

        .image-caption,
        .commitment-caption {
          position: absolute;
          bottom: 20px;
          left: 20px;
          right: 20px;
          padding: 20px;
          border-radius: 8px;
          background: #071629e8;
          color: white;
        }

        .image-caption span,
        .commitment-caption span {
          display: block;
          font-size: 10px;
          color: #61b0ff;
          letter-spacing: 2px;
          margin-bottom: 7px;
        }

        .image-caption h3,
        .commitment-caption h3 {
          font-size: 19px;
          margin: 0;
          color: white;
        }

        .intro-content {
          min-width: 0;
          max-width: 560px;
        }

        .intro-content p {
          margin: 0 0 16px;
        }

        .text-link {
          display: inline-flex;
          gap: 10px;
          margin-top: 18px;
          color: #0876d5;
          font-weight: 750;
          text-decoration: none;
        }

        /* APPROACH */

        .approach-section,
        .values-section {
          background: #f4f7fb;
          padding: 95px 0;
        }

        .center-heading {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 55px;
        }

        .center-heading h2 {
          margin: 16px 0;
        }

        .center-heading p {
          margin: 0;
        }

        .approach-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .approach-card {
          min-height: 280px;
          position: relative;
          padding: 32px;
          background: white;
          border: 1px solid #e3eaf2;
          border-radius: 5px 30px 5px 5px;
          transition: .35s ease;
        }

        .approach-card:first-child {
          background: #0b2038;
          color: white;
          border-color: #0b2038;
        }

        .approach-card:first-child p {
          color: #c4d3e4;
        }

        .approach-card:hover,
        .value-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 18px 35px #102b5520;
        }

        .card-number {
          color: #1684ed;
          font-size: 14px;
          font-weight: 800;
        }

        .card-icon {
          width: 55px;
          height: 55px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #eaf4ff;
          color: #1684ed;
          font-size: 25px;
          margin: 25px 0;
        }

        .approach-card h3 {
          font-size: 23px;
          margin: 0 0 12px;
        }

        .approach-card p {
          font-size: 14px;
        }

        .card-line {
          width: 50px;
          height: 3px;
          background: #1684ed;
          margin-top: 20px;
          transition: width .3s;
        }

        .approach-card:hover .card-line {
          width: 100%;
        }

        /* PURPOSE */

        .purpose-image {
          min-height: 460px;
        }

        .purpose-image-overlay {
          position: absolute;
          inset: auto 0 0;
          padding: 35px;
          color: white;
          background: linear-gradient(transparent, #071629ed);
        }

        .purpose-image-overlay span {
          color: #72bdff;
          font-size: 11px;
          letter-spacing: 3px;
          font-weight: 800;
        }

        .purpose-image-overlay h3 {
          font-size: 25px;
          margin: 12px 0;
        }

        .purpose-image-overlay p {
          color: #d0e0f0;
          margin: 0;
          font-size: 13px;
        }

        .purpose-content {
          min-width: 0;
        }

        .purpose-tabs {
          display: flex;
          gap: 32px;
          border-bottom: 1px solid #e2eaf3;
          margin-top: 35px;
        }

        .purpose-tabs button {
          padding: 14px 5px;
          border: 0;
          border-bottom: 3px solid transparent;
          background: transparent;
          color: #657386;
          font-size: 15px;
          font-weight: 750;
          cursor: pointer;
        }

        .purpose-tabs button.active {
          color: #0876d5;
          border-bottom-color: #1684ed;
        }

        .tab-panel {
          min-height: 250px;
          padding-top: 30px;
          animation: fadeIn .3s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .purpose-symbol {
          color: #1684ed;
          font-size: 34px;
        }

        .tab-panel h3 {
          font-size: 25px;
          margin: 15px 0;
        }

        .purpose-highlight {
          background: #eff6ff;
          padding: 18px;
          border-radius: 8px;
          color: #526983;
          font-size: 13px;
          margin-top: 25px;
        }

        /* VALUES */

        .values-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }

        .value-card {
          position: relative;
          min-height: 255px;
          background: white;
          padding: 28px 23px 45px;
          border-radius: 5px 25px 5px 25px;
          border: 1px solid #e5edf5;
          transition: .35s ease;
        }

        .value-card:nth-child(even) {
          margin-top: 30px;
        }

        .value-top {
          display: flex;
          justify-content: space-between;
          margin-bottom: 38px;
        }

        .value-top span,
        .value-top strong {
          color: #1684ed;
          font-size: 20px;
          font-weight: 800;
        }

        .value-card h3 {
          font-size: 18px;
          margin: 0 0 12px;
        }

        .value-card p {
          font-size: 13px;
          line-height: 1.8;
        }

        .value-arrow {
          position: absolute;
          bottom: 15px;
          right: 20px;
          color: #1684ed;
          font-size: 20px;
        }

        /* COMMITMENT */

        .commitment-content p {
          max-width: 520px;
          margin-bottom: 28px;
        }

        .commitment-image {
          height: 420px;
        }

        /* CTA */

        .bottom-cta {
          background:
            radial-gradient(circle at 50% 0%, #174b7d 0, transparent 55%),
            #091b30;
          color: white;
          padding: 90px 0;
          text-align: center;
        }

        .bottom-cta .about-container > span {
          color: #55a9ff;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2.5px;
        }

        .bottom-cta h2 {
          font-size: clamp(32px, 5vw, 50px);
          line-height: 1.2;
          margin: 20px 0;
          color: white;
        }

        .bottom-cta p {
          max-width: 550px;
          margin: 0 auto 28px;
          color: #c5d0df;
        }

        /* TABLET */

        @media (max-width: 900px) {
          .intro-grid,
          .purpose-grid,
          .commitment-grid {
            gap: 35px;
          }

          .values-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .approach-grid {
            grid-template-columns: 1fr 1fr;
          }

          .approach-card:last-child {
            grid-column: span 2;
          }

          .image-frame {
            height: 400px;
          }
        }

        /* MOBILE */

        @media (max-width: 650px) {
          .about-container {
            width: calc(100% - 36px);
          }

          .about-hero {
            min-height: 440px;
          }

          .hero-content h1 {
            font-size: 42px;
          }

          .hero-content p {
            font-size: 15px;
          }

          .hero-actions {
            align-items: flex-start;
            flex-direction: column;
          }

          .about-section,
          .approach-section,
          .values-section {
            padding: 65px 0;
          }

          .intro-grid,
          .purpose-grid,
          .commitment-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 32px;
          }

          .intro-content,
          .purpose-content,
          .commitment-content {
            width: 100%;
            max-width: none;
          }

          .image-frame {
            height: 300px;
          }

          .approach-grid,
          .values-grid {
            grid-template-columns: 1fr;
          }

          .approach-card:last-child {
            grid-column: auto;
          }

          .value-card:nth-child(even) {
            margin-top: 0;
          }

          .approach-card {
            min-height: 240px;
          }

          .value-card {
            min-height: 220px;
          }

          .bottom-cta {
            padding: 65px 0;
          }

          .bottom-cta h2 {
            font-size: 34px;
          }
        }
      `}</style>
    </main>
  );
}
