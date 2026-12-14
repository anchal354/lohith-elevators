
"use client";

import Link from "next/link";

const whatsapp = "https://wa.me/917331100117";


const services = [
  {
    number: "01",
    title: "Elevator Installation",
    description:
      "Professional elevator installation solutions for residential and commercial buildings, designed around your building requirements.",
    image:
      "https://lirp.cdn-website.com/5a40a4d0/dms3rep/multi/opt/Montacarichi-SEELEV-Reggio-007-1104w.jpg",
  },
  {
    number: "02",
    title: "Elevator Modernization",
    description:
      "Upgrade existing elevator systems with improved performance, updated components and a refreshed experience.",
    image:
      "https://lift.kiev.ua/wp-content/uploads/2022/07/DSC_6947-HDR.jpg",
  },
  {
    number: "03",
    title: "Repair & Maintenance",
    description:
      "Reliable elevator repair and maintenance support to help keep your elevator operating smoothly.",
    image:
      "https://cdn.pixabay.com/photo/2023/10/18/09/00/lift-maintenance-8323334_1280.jpg",
  },
  {
    number: "04",
    title: "Preventive Maintenance",
    description:
      "Planned inspections and maintenance to identify potential issues and support elevator safety and reliability.",
    image:
      "https://www.aufzug24.net/bilder/TKE_Aufzug_Service_Techniker_09-min.jpg",
  },
];


export default function ServicesPage() {
  return (
    <main className="service-page">
      {/* HERO */}
      <section className="service-hero">
        <div className="service-hero-content">
          <span>LOHITH ELEVATORS · OUR SERVICES</span>

          <h1>
            Complete Elevator
            <br />
            <em>Solutions.</em>
          </h1>

          <p>
            Reliable elevator solutions designed to keep every journey
            smooth, comfortable and dependable.
          </p>

          <Link href="/get-a-quote" className="service-main-btn">
            Discuss Your Project ↗
          </Link>
        </div>
      </section>

      {/* INTRO */}
      <section className="service-intro">
        <span>WHAT WE OFFER</span>
        <h2>Solutions for Every Elevation.</h2>
        <p>
          From new installations to ongoing care, explore our elevator
          services.
        </p>
      </section>

      {/* SERVICES */}
      <section className="service-list">
        {services.map((service, index) => (
          <article
            className={`service-feature ${
              index % 2 !== 0 ? "reverse" : ""
            }`}
            key={service.number}
          >
            <div className="service-photo">
              <img
                src={service.image}
                alt={service.title}
                loading="lazy"
              />

              <span className="service-photo-number">
                {service.number}
              </span>
            </div>

            <div className="service-details">
              <span className="service-small-label">
                OUR EXPERTISE · {service.number}
              </span>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <a
                href={`${whatsapp}?text=${encodeURIComponent(
                  `Hello Lohith Elevators, I am interested in ${service.title}. Please share more details.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="service-enquire"
              >
                Enquire Now ↗
              </a>
            </div>
          </article>
        ))}
      </section>

      {/* BOTTOM CTA */}
      <section className="service-final-cta">
        <span>LET'S MOVE FORWARD</span>

        <h2>Have an Elevator Project in Mind?</h2>

        <p>
          Connect with our team and discuss the right solution for your
          building.
        </p>

        <a
          href={`${whatsapp}?text=${encodeURIComponent(
            "Hello Lohith Elevators, I would like to discuss an elevator project."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Talk to Our Team ↗
        </a>
      </section>

      <style jsx>{`
        .service-page {
          background: #fff;
          color: #10243d;
        }

        /* HERO */
        .service-hero {
          min-height: 450px;
          display: flex;
          align-items: center;
          padding: 75px 8%;
          color: white;
          background:
            linear-gradient(
              90deg,
              #071629 0%,
              #102c4de8 65%,
              #102c4d99 100%
            ),
            url("https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1800&q=85")
              center/cover;
        }

        .service-hero-content {
          max-width: 760px;
        }

        .service-hero-content > span,
        .service-intro > span,
        .service-final-cta > span {
          color: #55a9ff;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 3px;
        }

        .service-hero h1 {
          font-size: clamp(42px, 6vw, 70px);
          line-height: 1.1;
          margin: 22px 0;
        }

        .service-hero h1 em {
          color: #55a9ff;
          font-style: normal;
        }

        .service-hero p {
          max-width: 570px;
          color: #d1dbea;
          font-size: 17px;
          line-height: 1.8;
          margin-bottom: 30px;
        }

        .service-main-btn,
        .service-final-cta a {
          display: inline-block;
          padding: 15px 25px;
          background: #1684ed;
          color: white;
          text-decoration: none;
          border-radius: 7px;
          font-weight: 600;
          transition: 0.3s;
        }

        .service-main-btn:hover,
        .service-final-cta a:hover {
          background: #0868c4;
          transform: translateY(-3px);
        }

        /* INTRO */
        .service-intro {
          text-align: center;
          padding: 85px 20px 45px;
        }

        .service-intro h2 {
          font-size: clamp(30px, 4vw, 44px);
          margin: 15px 0;
        }

        .service-intro p {
          color: #657386;
          line-height: 1.8;
        }

        /* SERVICE CARDS */
        .service-list {
          max-width: 1180px;
          margin: auto;
          padding: 20px 25px 90px;
          display: flex;
          flex-direction: column;
          gap: 28px;
        }

        .service-feature {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          background: #f4f7fb;
          border-radius: 20px;
          overflow: hidden;
          min-height: 320px;
          transition: 0.3s ease;
        }

        .service-feature:hover {
          box-shadow: 0 18px 40px #102b5518;
          transform: translateY(-4px);
        }

        .service-feature.reverse .service-photo {
          order: 2;
        }

        .service-feature.reverse .service-details {
          order: 1;
        }

        /* IMAGES */
        .service-photo {
          height: 100%;
          min-height: 320px;
          position: relative;
          overflow: hidden;
          background: #e5ebf2;
        }

        .service-photo img {
          width: 100%;
          height: 100%;
          min-height: 320px;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }

        .service-feature:hover .service-photo img {
          transform: scale(1.05);
        }

        .service-photo-number {
          position: absolute;
          bottom: 18px;
          left: 20px;
          background: #071629d9;
          color: white;
          padding: 10px 16px;
          border-radius: 6px;
          font-weight: 700;
        }

        /* TEXT */
        .service-details {
          padding: 45px;
        }

        .service-small-label {
          color: #1684ed;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .service-details h3 {
          font-size: clamp(25px, 3vw, 34px);
          margin: 18px 0;
        }

        .service-details p {
          color: #657386;
          line-height: 1.9;
          font-size: 15px;
        }

        .service-enquire {
          display: inline-block;
          margin-top: 22px;
          color: #0876d5;
          font-weight: 700;
          text-decoration: none;
        }

        .service-enquire:hover {
          color: #071629;
        }

        /* BOTTOM CTA */
        .service-final-cta {
          text-align: center;
          padding: 85px 20px;
          background: #091b30;
          color: white;
        }

        .service-final-cta h2 {
          font-size: clamp(28px, 4vw, 42px);
          margin: 18px 0;
        }

        .service-final-cta p {
          color: #c5d0df;
          margin-bottom: 28px;
          line-height: 1.8;
        }

        /* MOBILE */
        @media (max-width: 768px) {
          .service-hero {
            min-height: 400px;
            padding: 60px 7%;
          }

          .service-intro {
            padding: 65px 20px 30px;
          }

          .service-list {
            padding: 15px 18px 65px;
            gap: 22px;
          }

          .service-feature {
            grid-template-columns: 1fr;
          }

          .service-feature.reverse .service-photo,
          .service-feature.reverse .service-details {
            order: initial;
          }

          .service-photo,
          .service-photo img {
            min-height: 240px;
            height: 240px;
          }

          .service-details {
            padding: 28px 25px;
          }

          .service-final-cta {
            padding: 65px 7%;
          }
        }
      `}</style>
    </main>
  );
}
