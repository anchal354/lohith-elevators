
"use client";

import { useState } from "react";

export default function GetAQuotePage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "Elevator Installation",
    message: "",
  });

  const whatsappNumber = "917331100117";

  const address =
    "H NO-42-141/2, Road Number 10, Venkateshwara Nagar, Anjaiah Nagar, Jagathgiri Gutta, Hyderabad, Telangana 500072";

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const text = `Hello Lohith Elevators,

I would like to request a quote.

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email || "Not provided"}
Service: ${form.service}
Requirement: ${form.message}`;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <>
      {/* HERO SECTION */}

      <section className="quote-hero">
        <div className="quote-hero-overlay">
          <div className="container quote-hero-content">
            <div className="breadcrumb">
              HOME <span>/</span> GET A QUOTE
            </div>

            <span className="hero-tag">
              LET'S PLAN YOUR NEXT PROJECT
            </span>

            <h1>
              Let's Discuss Your
              <br />
              <span>Elevator Requirements.</span>
            </h1>

            <p>
              Looking for reliable elevator solutions? Tell us about
              your project and our team will help you find the right
              solution.
            </p>

            <a href="#quote-form" className="hero-btn">
              REQUEST A QUOTE <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* QUOTE CONTENT */}

      <section className="section quote-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">REQUEST A CONSULTATION</span>
            <h2 className="section-title">
              Tell Us What You Need
            </h2>
            <p className="lead">
              Share your requirements and connect with Lohith Elevators
              for professional elevator solutions.
            </p>
          </div>

          <div className="quote-layout">
            {/* LEFT INFORMATION */}

            <div className="quote-info">
              <span className="info-label">WHY CONTACT US?</span>

              <h2>
                Let's Find the Right
                <br />
                Solution for You.
              </h2>

              <p className="info-description">
                Whether you need a new elevator, modernization,
                repair or maintenance, our team is ready to discuss
                your requirements.
              </p>

              <div className="quote-info-card">
                <div className="info-icon">☎</div>
                <div>
                  <h3>Call Our Team</h3>
                  <a href="tel:7331100117">+91 73311 00117</a>
                  <a href="tel:7331116034">+91 73311 16034</a>
                </div>
              </div>

              <div className="quote-info-card">
                <div className="info-icon">✉</div>
                <div>
                  <h3>WhatsApp Enquiry</h3>
                  <p>Connect directly with our team.</p>
                  <a
                    href="https://wa.me/917331100117"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Chat on WhatsApp →
                  </a>
                </div>
              </div>

              <div className="quote-info-card">
                <div className="info-icon">⌖</div>
                <div>
                  <h3>Our Office</h3>
                  <p>{address}</p>
                  <a
                    href="https://maps.app.goo.gl/aDndYufoqfqTfqMp7"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>

              <div className="quote-highlight">
                <span>✓</span>
                <div>
                  <strong>Let's Talk About Your Project</strong>
                  <p>
                    Send us your requirements to start the conversation.
                  </p>
                </div>
              </div>
            </div>

            {/* QUOTE FORM */}

            <div className="quote-form-panel" id="quote-form">
              <div className="form-heading">
                <span>GET STARTED</span>
                <h2>Request a Free Quote</h2>
                <p>
                  Complete the form below with your contact details
                  and project requirements.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    id="phone"
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    placeholder="Enter 10-digit mobile number"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        phone: e.target.value.replace(/\D/g, ""),
                      })
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="service">Service Required *</label>
                  <select
                    id="service"
                    required
                    value={form.service}
                    onChange={(e) =>
                      setForm({ ...form, service: e.target.value })
                    }
                  >
                    <option>Elevator Installation</option>
                    <option>Elevator Modernization</option>
                    <option>Repair & Maintenance</option>
                    <option>Preventive Maintenance</option>
                    <option>Other Enquiry</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">
                    Tell Us About Your Requirement *
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Describe your project or elevator requirement..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    required
                  />
                </div>

                <button type="submit" className="submit-btn">
                  Send Quote Request on WhatsApp
                  <span>↗</span>
                </button>

                <p className="form-privacy">
                  Your enquiry will open in WhatsApp. Press Send there
                  to share it with our team.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* MAP SECTION */}

      <section className="quote-map-section">
        <div className="container">
          <div className="map-heading">
            <div>
              <span className="eyebrow">FIND OUR OFFICE</span>
              <h2>Visit Lohith Elevators</h2>
              <p>
                Find our office in Jagathgiri Gutta, Hyderabad.
              </p>
            </div>

            <a
              href="https://maps.app.goo.gl/aDndYufoqfqTfqMp7"
              target="_blank"
              rel="noreferrer"
              className="map-btn"
            >
              GET DIRECTIONS ↗
            </a>
          </div>

          <div className="map-frame">
            <iframe
              title="Lohith Elevators Office Location"
              src="https://www.google.com/maps?q=H%20NO-42-141%2F2%2C%20Road%20Number%2010%2C%20Venkateshwara%20Nagar%2C%20Anjaiah%20Nagar%2C%20Jagathgiri%20Gutta%2C%20Hyderabad%2C%20Telangana%20500072&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <style jsx>{`
        /* HERO */

        .quote-hero {
          min-height: 490px;
          color: white;
          background-image: url("/images/DSC00432.jpg");
          background-size: cover;
          background-position: center 45%;
        }

        .quote-hero-overlay {
          min-height: 490px;
          display: flex;
          align-items: center;
          background: linear-gradient(
            90deg,
            rgba(5, 18, 42, 0.96),
            rgba(8, 28, 65, 0.82) 60%,
            rgba(8, 28, 65, 0.35)
          );
        }

        .quote-hero-content {
          padding-top: 65px;
          padding-bottom: 65px;
        }

        .breadcrumb {
          color: #c6d7f5;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          margin-bottom: 30px;
        }

        .breadcrumb span {
          color: #60a5fa;
          margin: 0 10px;
        }

        .hero-tag {
          color: #93c5fd;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 3px;
        }

        .quote-hero h1 {
          color: white;
          font-size: clamp(38px, 5.5vw, 68px);
          line-height: 1.12;
          letter-spacing: -1.5px;
          margin: 20px 0;
        }

        .quote-hero h1 span {
          color: #60a5fa;
        }

        .quote-hero p {
          max-width: 620px;
          color: #dce7f8;
          font-size: 16px;
          line-height: 1.9;
          margin-bottom: 28px;
        }

        .hero-btn {
          display: inline-flex;
          align-items: center;
          gap: 22px;
          padding: 15px 23px;
          background: #2563eb;
          color: white;
          border-radius: 5px;
          text-decoration: none;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1px;
          transition: 0.3s;
        }

        .hero-btn:hover {
          background: #3b82f6;
          transform: translateY(-3px);
        }

        /* SECTION HEADING */

        .section-heading {
          text-align: center;
          margin-bottom: 50px;
        }

        /* QUOTE LAYOUT */

        .quote-layout {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 55px;
          align-items: start;
        }

        .info-label {
          color: #2563eb;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .quote-info h2 {
          color: #10213d;
          font-size: clamp(28px, 3vw, 38px);
          line-height: 1.25;
          margin: 15px 0;
        }

        .info-description {
          color: #667085;
          line-height: 1.9;
          margin-bottom: 28px;
        }

        .quote-info-card {
          display: flex;
          gap: 18px;
          align-items: flex-start;
          padding: 22px 0;
          border-bottom: 1px solid #e8edf5;
        }

        .info-icon {
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 12px;
          color: #2563eb;
          background: #eaf1ff;
          font-size: 23px;
        }

        .quote-info-card h3 {
          color: #10213d;
          font-size: 17px;
          margin: 0 0 9px;
        }

        .quote-info-card p {
          color: #667085;
          font-size: 14px;
          line-height: 1.7;
          margin: 0 0 9px;
        }

        .quote-info-card a {
          display: block;
          color: #2563eb;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          margin: 7px 0;
          overflow-wrap: anywhere;
        }

        .quote-info-card a:hover {
          text-decoration: underline;
        }

        .quote-highlight {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-top: 25px;
          padding: 18px;
          background: #f0f6ff;
          border-radius: 9px;
        }

        .quote-highlight > span {
          color: #2563eb;
          font-size: 22px;
          font-weight: 800;
        }

        .quote-highlight strong {
          display: block;
          color: #10213d;
          font-size: 13px;
        }

        .quote-highlight p {
          color: #667085;
          font-size: 12px;
          margin: 5px 0 0;
          line-height: 1.6;
        }

        /* FORM PANEL */

        .quote-form-panel {
          padding: 38px;
          border-radius: 16px;
          background: #f5f8ff;
          border: 1px solid #e4ebf7;
          box-shadow: 0 18px 45px rgba(16, 43, 85, 0.07);
          scroll-margin-top: 30px;
        }

        .form-heading > span {
          color: #2563eb;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .form-heading h2 {
          color: #10213d;
          font-size: 27px;
          line-height: 1.3;
          margin: 12px 0;
        }

        .form-heading p {
          color: #667085;
          font-size: 14px;
          line-height: 1.7;
          margin-bottom: 28px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          color: #25344d;
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 9px;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 14px 15px;
          border: 1px solid #d9e1ef;
          border-radius: 7px;
          background: white;
          color: #10213d;
          font-family: inherit;
          font-size: 14px;
          outline: none;
          transition: border 0.2s, box-shadow 0.2s;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }

        .form-group textarea {
          resize: vertical;
          min-height: 120px;
        }

        .submit-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          padding: 16px 20px;
          border: 0;
          border-radius: 7px;
          color: white;
          background: #1d4ed8;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          transition: background 0.3s, transform 0.3s;
        }

        .submit-btn:hover {
          background: #163eaa;
          transform: translateY(-2px);
        }

        .submit-btn span {
          font-size: 18px;
        }

        .form-privacy {
          text-align: center;
          color: #7b8799;
          font-size: 11px;
          line-height: 1.6;
          margin: 15px 0 0;
        }

        /* MAP */

        .quote-map-section {
          padding: 75px 0;
          background: #f5f8fd;
        }

        .map-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 28px;
        }

        .map-heading h2 {
          color: #10213d;
          font-size: 30px;
          margin: 12px 0;
        }

        .map-heading p {
          color: #667085;
          margin: 0;
          line-height: 1.7;
        }

        .map-btn {
          flex-shrink: 0;
          padding: 14px 20px;
          border-radius: 6px;
          background: #1d4ed8;
          color: white;
          text-decoration: none;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1px;
          transition: 0.3s;
        }

        .map-btn:hover {
          background: #163eaa;
        }

        .map-frame {
          overflow: hidden;
          border-radius: 14px;
          border: 1px solid #e0e7f0;
          box-shadow: 0 15px 35px rgba(16, 43, 85, 0.08);
          background: white;
        }

        .map-frame iframe {
          display: block;
        }

        /* RESPONSIVE */

        @media (max-width: 850px) {
          .quote-layout {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        @media (max-width: 600px) {
          .quote-hero,
          .quote-hero-overlay {
            min-height: auto;
          }

          .quote-hero-content {
            padding-top: 55px;
            padding-bottom: 60px;
          }

          .quote-hero h1 {
            font-size: 42px;
          }

          .quote-form-panel {
            padding: 25px 20px;
          }

          .map-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .map-heading h2 {
            font-size: 26px;
          }

          .quote-map-section {
            padding: 55px 0;
          }

          .map-frame iframe {
            height: 320px;
          }
        }
      `}</style>
    </>
  );
}
