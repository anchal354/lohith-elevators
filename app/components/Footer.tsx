
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="corporate-footer">
      <div className="footer-main container">

        {/* Company */}
        <div className="footer-company">
          <Link href="/" className="footer-brand-logo">
            <img src="/logo.png" alt="Lohith Elevators" />
          </Link>

          <p>
            Lohith Elevators provides reliable elevator solutions
            with a focus on safety, quality and dependable service.
            From installation to modernization, repair and
            maintenance, we help buildings move better.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>
          <Link href="/services">Our Services</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/contact">Contact Us</Link>
          <Link href="/get-a-quote">Get a Quote</Link>
        </div>

        {/* Services */}
        <div className="footer-column">
          <h3>Our Services</h3>
          <Link href="/services">Elevator Installation</Link>
          <Link href="/services">Elevator Modernization</Link>
          <Link href="/services">Repair & Maintenance</Link>
          <Link href="/services">Preventive Maintenance</Link>
        </div>

        {/* Office Info */}
        <div className="footer-column footer-office">
          <h3>Office Info</h3>

          <div className="footer-info-item">
            <span className="footer-info-icon">⌖</span>
            <p>
              <strong>Office Address:</strong>
<br />
H NO-42-141/2, Rd Number 10,
Venkateshwara Nagar, Anjaiah Nagar,
Jagathgiri Gutta, Hyderabad,
Telangana 500072.
            </p>
          </div>

          <div className="footer-info-item">
            <span className="footer-info-icon">◷</span>
            <p>
              <strong>Business Hours:</strong>
              <br />
              Monday – Sunday
              <br />
              <strong>Open 24 Hours</strong>
            </p>
          </div>
        </div>

        {/* Contact Details */}
        <div className="footer-column footer-contact">
          <h3>Contact Details</h3>

          <a href="tel:+917331100117">
            ☎ +91-7331100117
          </a>

          <a href="tel:+917331116034">
            ☎ +91-7331116034
          </a>

          <a
            href="https://maps.app.goo.gl/aDndYufoqfqTfqMp7"
            target="_blank"
            rel="noopener noreferrer"
          >
            📍 View Location ↗
          </a>

          <a
            href="https://g.page/r/CfoMzlYCsjRfEBM/review"
            target="_blank"
            rel="noopener noreferrer"
          >
            ★ Write a Google Review ↗
          </a>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>
            © 2026 Lohith Elevators. All rights reserved.
          </span>

          <span>
            Designed for better vertical mobility.
          </span>
        </div>
      </div>
    </footer>
  );
}
