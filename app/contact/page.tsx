
"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "Elevator Installation",
    message: "",
  });

  const whatsappNumber = "917331100117";

  const address =
    "H NO-42-141/2, Road Number 10, Venkateshwara Nagar, Anjaiah Nagar, Jagathgiri Gutta, Hyderabad, Telangana 500072";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = `Hello Lohith Elevators,

I would like to enquire about your services.

Name: ${form.name}
Phone: ${form.phone}
Service: ${form.service}
Message: ${form.message || "Please contact me regarding my requirement."}`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* HERO SECTION */}

      <section className="contact-hero">
        <div className="contact-hero-overlay">
          <div className="container contact-hero-content">
            <div className="breadcrumb">
              HOME <span>/</span> CONTACT
            </div>

            <span className="hero-tag">WE WOULD LOVE TO HEAR FROM YOU</span>

            <h1>
              Let's Build Something
              <br />
              <span>Better Together.</span>
            </h1>

            <p>
              Have an elevator requirement? Our team is ready to help
              you with installation, modernization, repair and
              maintenance solutions.
            </p>

            <a href="#contact-details" className="hero-btn">
              GET IN TOUCH <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}

      <section className="contact-section section" id="contact-details">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">CONTACT LOHITH ELEVATORS</span>
            <h2 className="section-title">Let's Start a Conversation</h2>
            <p className="lead">
              Tell us what you need. We will be happy to assist you.
            </p>
          </div>

          <div className="contact-layout">
            {/* LEFT CONTACT INFORMATION */}

            <div className="contact-information">
              <span className="info-label">GET IN TOUCH</span>
              <h2>We're Here to Help You.</h2>

              <p className="info-description">
                Connect with our team for professional elevator
                installation, modernization, repair and maintenance
                enquiries.
              </p>

              <div className="info-card">
                <div className="info-icon">☎</div>
                <div>
                  <h3>Call Us</h3>
                  <a href="tel:7331100117">+91 73311 00117</a>
                  <a href="tel:7331116034">+91 73311 16034</a>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">✉</div>
                <div>
                  <h3>WhatsApp Us</h3>
                  <p>Connect with our team directly.</p>
                  <a
                    href="https://wa.me/917331100117"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Start a WhatsApp Chat →
                  </a>
                </div>
              </div>

              <div className="info-card">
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

              <div className="contact-note">
                <span>✓</span>
                <p>We're ready to discuss your elevator requirements.</p>
              </div>
            </div>

            {/* RIGHT ENQUIRY FORM */}

            <div className="contact-form-panel">
              <div className="form-heading">
                <span>QUICK ENQUIRY</span>
                <h2>Tell Us About Your Project</h2>
                <p>
                  Fill in your details and our team can connect with you.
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
                    placeholder="Enter your phone number"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    pattern="[0-9+\-\s]{10,15}"
                    title="Please enter a valid phone number"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="service">Service Required *</label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) =>
                      setForm({ ...form, service: e.target.value })
                    }
                    required
                  >
                    <option>Elevator Installation</option>
                    <option>Elevator Modernization</option>
                    <option>Repair & Maintenance</option>
                    <option>Preventive Maintenance</option>
                    <option>Other Enquiry</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Tell us about your elevator requirement..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                  />
                </div>

                <button type="submit" className="submit-btn">
                  Send Enquiry on WhatsApp <span>↗</span>
                </button>

                <p className="form-privacy">
                  Your enquiry will open directly in WhatsApp.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* MAP SECTION */}

      <section className="map-section">
        <div className="container">
          <div className="map-heading">
            <div>
              <span className="eyebrow">FIND US</span>
              <h2>Visit Our Location</h2>
              <p>
                Connect with Lohith Elevators in Hyderabad.
              </p>
            </div>

            <a
              href="https://maps.app.goo.gl/aDndYufoqfqTfqMp7"
              target="_blank"
              rel="noreferrer"
              className="map-btn"
            >
              OPEN GOOGLE MAPS ↗
            </a>
          </div>

          <div className="map-frame">
            <iframe
              title="Lohith Elevators Location"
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

        .contact-hero {
          min-height: 490px;
          color: white;
          background-image: url("/images/DSC00432.jpg");
          background-size: cover;
          background-position: center 45%;
        }

        .contact-hero-overlay {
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

        .contact-hero-content {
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

        .contact-hero h1 {
          color: white;
          font-size: clamp(38px, 5.5vw, 68px);
          line-height: 1.12;
          letter-spacing: -1.5px;
          margin: 20px 0;
        }

        .contact-hero h1 span {
          color: #60a5fa;
        }

        .contact-hero p {
          max-width: 610px;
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

        /* CONTACT LAYOUT */

        .section-heading {
          text-align: center;
          margin-bottom: 50px;
        }

        .contact-layout {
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

        .contact-information h2 {
          color: #10213d;
          font-size: clamp(28px, 3vw, 38px);
          line-height: 1.2;
          margin: 15px 0;
        }

        .info-description {
          color: #667085;
          line-height: 1.9;
          margin-bottom: 28px;
        }

        .info-card {
          display: flex;
          align-items: flex-start;
          gap: 18px;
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

        .info-card h3 {
          color: #10213d;
          font-size: 17px;
          margin: 0 0 9px;
        }

        .info-card p {
          color: #667085;
          line-height: 1.7;
          margin: 0 0 9px;
          font-size: 14px;
        }

        .info-card a {
          display: block;
          color: #2563eb;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          margin: 7px 0;
          overflow-wrap: anywhere;
        }

        .info-card a:hover {
          text-decoration: underline;
        }

        .contact-note {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 25px;
          padding: 16px;
          background: #f0f6ff;
          border-radius: 9px;
        }

        .contact-note span {
          color: #2563eb;
          font-size: 19px;
          font-weight: 800;
        }

        .contact-note p {
          margin: 0;
          color: #344054;
          font-size: 13px;
        }

        /* FORM */

        .contact-form-panel {
          padding: 38px;
          border-radius: 16px;
          background: #f5f8ff;
          border: 1px solid #e4ebf7;
          box-shadow: 0 18px 45px rgba(16, 43, 85, 0.07);
        }

        .form-heading span {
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
          min-height: 110px;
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
          letter-spacing: 0.4px;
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
          margin: 15px 0 0;
        }

        /* MAP */

        .map-section {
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
          .contact-layout {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        @media (max-width: 600px) {
          .contact-hero,
          .contact-hero-overlay {
            min-height: auto;
          }

          .contact-hero-content {
            padding-top: 55px;
            padding-bottom: 60px;
          }

          .contact-hero h1 {
            font-size: 42px;
          }

          .contact-form-panel {
            padding: 25px 20px;
          }

          .map-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .map-heading h2 {
            font-size: 26px;
          }

          .map-section {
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
