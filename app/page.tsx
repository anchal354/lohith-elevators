
import Link from "next/link";

const whatsappBase = "https://wa.me/917331100117";

const services = [
  {
    number: "01",
    title: "Elevator Installation",
    description:
      "Professional elevator installation solutions for residential and commercial buildings.",
  },
  {
    number: "02",
    title: "Elevator Modernization",
    description:
      "Upgrade existing elevators with modern features, improved performance and comfort.",
  },
  {
    number: "03",
    title: "Repair & Maintenance",
    description:
      "Reliable elevator repair and maintenance to keep your lift running smoothly.",
  },
  {
    number: "04",
    title: "Preventive Maintenance",
    description:
      "Regular inspection and maintenance to support elevator safety and reliability.",
  },
];

const products = [
  {
    number: "01",
    category: "RESIDENTIAL ELEVATOR",
    name: "JETTA",
    description:
      "A stylish home elevator designed to provide smooth, safe and comfortable movement between floors.",
    image:
      "https://brioelevators.com/location-img/new-images/panel-4.jpg",
    alt: "Modern stainless steel residential elevator cabin",
  },
  {
    number: "02",
    category: "ELEVATOR SOLUTION",
    name: "COMFORT",
    description:
      "A warm and comfortable elevator cabin with elegant wood finishes and reliable performance.",
    image:
      "https://thangmaytlo.com/data/uploads/thang-may-gia-dinh-tai-trong-350.jpg",
    alt: "Wood finish residential elevator cabin",
  },
  {
    number: "03",
    category: "HOME ELEVATOR",
    name: "HOME RIDE",
    description:
      "A convenient elevator solution for modern homes, designed for everyday comfort and accessibility.",
    image:
      "https://www.ameriglide-lexington-ky.com/resources/product/1575/productImage/2581.jpg",
    alt: "Residential home elevator interior",
  },
  {
    number: "04",
    category: "MACHINE ROOM LESS",
    name: "VEGAM (MRL)",
    description:
      "A space-efficient elevator cabin designed for buildings looking for modern functionality.",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2023/8/334870256/TV/PQ/OV/1049308/residential-building-elevator-1000x1000.jpg",
    alt: "Modern machine room less elevator cabin",
  },
];

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-tag">
            <span className="hero-dot"></span>
            LOHITH ELEVATORS · HYDERABAD
          </div>

          <h1>
            Moving You
            <br />
            <span>Towards Better.</span>
          </h1>

          <p>
            Smarter elevator solutions for modern spaces. Discover
            professional installation, modernization, repair and
            maintenance services with Lohith Elevators.
          </p>

          <div className="hero-actions">
            <Link href="/services" className="btn">
              Explore Our Services <span>→</span>
            </Link>

            <a
              href={`${whatsappBase}?text=${encodeURIComponent(
                "Hello Lohith Elevators, I would like to know more about your elevator services."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-call"
            >
              WhatsApp Our Team
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section">
        <div className="container about-grid">
          <div className="about-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1758498374967-9f2be23d0efa?auto=format&fit=crop&fm=jpg&q=85&w=1200"
              alt="Modern elevator lobby"
              className="about-image"
            />

            <div className="about-image-label">
              <span>LOHITH</span>
              <small>ELEVATORS</small>
            </div>
          </div>

          <div className="about-content">
            <span className="about-tag">
              ABOUT LOHITH ELEVATORS
            </span>

            <h2>
              Elevating Standards.
              <br />
              <span>Building Trust.</span>
            </h2>

            <p>
              At Lohith Elevators, we believe every journey deserves
              comfort, safety and reliability. We deliver thoughtful
              elevator solutions designed to make everyday movement
              smoother and better.
            </p>

            <p>
              From installation to modernization and maintenance,
              our focus remains on quality workmanship and dependable
              service.
            </p>

            <Link href="/about" className="about-link">
              Discover Our Story <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="premium-services">
        <div className="container">
          <div className="premium-services-heading">
            <div>
              <span className="premium-eyebrow">WHAT WE DO</span>
              <h2>
                Complete Elevator
                <br />
                <span>Solutions.</span>
              </h2>
            </div>

            <p>
              From installation to ongoing maintenance, we deliver
              dependable elevator solutions built around safety,
              performance and comfort.
            </p>
          </div>

          <div className="premium-services-grid">
            {services.map((service, index) => (
              <div
                className="premium-service-card"
                key={service.number}
              >
                <div className="premium-card-top">
                  <span>{service.number}</span>
                  <span className="premium-service-arrow">↗</span>
                </div>

                <div className="premium-service-icon">
                  {["↟", "⌁", "⚙", "✓"][index]}
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <Link
                  href="/services"
                  className="premium-service-link"
                >
                  Explore Service <span>→</span>
                </Link>
              </div>
            ))}
          </div>

          <div className="premium-services-bottom">
            <span>
              ENGINEERED FOR SAFETY. BUILT FOR RELIABILITY.
            </span>
            <Link href="/services">VIEW ALL SERVICES ↗</Link>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="products-section">
        <div className="container">
          <div className="products-heading">
            <span>OUR ELEVATOR RANGE</span>
            <h2>Our Products</h2>
            <p>
              Thoughtfully designed elevator solutions for modern
              homes, offices and commercial spaces.
            </p>
          </div>

          <div className="products-list">
            {products.map((product, index) => (
              <div
                className={`product-card ${
                  index % 2 !== 0 ? "reverse" : ""
                }`}
                key={product.number}
              >
                <div className="product-info">
                  <span className="product-number">
                    {product.number} / {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <p>{product.description}</p>

                  <a
                    href={`${whatsappBase}?text=${encodeURIComponent(
                      `Hello Lohith Elevators, I am interested in the ${product.name} elevator. Please share more details.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="product-link"
                  >
                    Enquire Now <span>↗</span>
                  </a>
                </div>

                <div className="product-image">
                  <img src={product.image} alt={product.alt} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-section">
        <div className="container why-content">
          <span>WHY LOHITH ELEVATORS</span>

          <h2>
            Moving People.
            <br />
            Building Confidence.
          </h2>

          <p>
            We focus on dependable elevator solutions, professional
            workmanship and service that puts customer needs first.
          </p>

          <Link href="/about" className="btn">
            Know More About Us <span>→</span>
          </Link>
        </div>
      </section>

      {/* TRUST + CONTACT SECTION */}
      <section className="trust-contact-section">
        <div className="container trust-contact-content">
          <span className="trust-eyebrow">
            CUSTOMER FIRST · LET'S CONNECT
          </span>

          <h2>
            Your Trust Is Our Biggest Achievement.
            <br />
            <span>Ready to Elevate Your Space?</span>
          </h2>

          <p>
            We believe great service starts with understanding your
            needs and delivering reliable elevator solutions. Talk
            to our team about installation, modernization or
            maintenance.
          </p>

          <div className="trust-contact-actions">
            <a
              href="https://g.page/r/CfoMzlYCsjRfEBM/review"
              target="_blank"
              rel="noopener noreferrer"
              className="trust-review-btn"
            >
              Read Our Google Reviews ↗
            </a>

            <a
              href={`${whatsappBase}?text=${encodeURIComponent(
                "Hello Lohith Elevators, I would like to get a quote for an elevator. Please contact me."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="trust-quote-btn"
            >
              Get a Quote ↗
            </a>

            <a
              href={`${whatsappBase}?text=${encodeURIComponent(
                "Hello Lohith Elevators, I would like to speak with your team."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="trust-phone-btn"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
