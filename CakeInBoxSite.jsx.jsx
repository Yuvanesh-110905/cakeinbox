import React, { useState, useEffect } from "react";

/**
 * CAKE IN BOX — React conversion of cake_web.html
 * Single-file React component. Tailwind utility classes are NOT used here
 * because the original relies on custom CSS variables/design tokens, so
 * that CSS is preserved and injected via a <style> tag scoped to the page.
 */

const WHATSAPP_NUMBER = "9677123573";

const CAKES = [
  {
    id: 1,
    category: "wedding",
    tag: "Wedding",
    title: "Velvet Bloom Tier Cake",
    desc: "A three-tier Madagascar vanilla sponge with white chocolate ganache and fresh organic edible florals.",
    price: "$145.00",
    img: "https://images.unsplash.com/photo-1525257831700-183b9b8bf5c4?auto=format&fit=crop&w=600&q=80",
    alt: "Round white floral four-tiered fondant wedding cake",
  },
  {
    id: 2,
    category: "birthday",
    tag: "Birthday",
    title: "Wild Berry Gold Drip",
    desc: "Fluffy sponge topped with mixed seasonal forest berries, 24k edible gold flakes, and ruby chocolate drip.",
    price: "$58.00",
    img: "https://images.unsplash.com/photo-1595272568891-123402d0fb3b?auto=format&fit=crop&w=600&q=80",
    alt: "Cake topped with fresh berries",
  },
  {
    id: 3,
    category: "signature",
    tag: "Signature",
    title: "Noir Belgian Truffle",
    desc: "Intense 70% Callebaut dark chocolate sponge layered with silky ganache and hazelnut praline crunch.",
    price: "$52.00",
    img: "https://images.unsplash.com/photo-1535911765168-1fafc87dcfa3?auto=format&fit=crop&w=600&q=80",
    alt: "Rich dark chocolate cake",
  },
  {
    id: 4,
    category: "birthday",
    tag: "Birthday",
    title: "Pastel Confetti Dream",
    desc: "Colorful vanilla funfetti cake frosted with swiss meringue buttercream and delicate pastel macarons.",
    price: "$48.00",
    img: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=600&q=80",
    alt: "Layered pastel fondant celebration cake",
  },
  {
    id: 5,
    category: "wedding",
    tag: "Wedding",
    title: "Aura Pearl Fondant Tier",
    desc: "A modern minimalist textured fondant design with fragrant Earl Grey and salted lavender honey filling.",
    price: "$160.00",
    img: "https://images.unsplash.com/photo-1574538860416-baadc5d4ec57?auto=format&fit=crop&w=600&q=80",
    alt: "Minimalist white four-tier fondant cake",
  },
  {
    id: 6,
    category: "signature",
    tag: "Signature",
    title: "San Sebastián Cheesecake",
    desc: "Caramelized exterior with a luscious, melting molten center, prepared using French cream cheese.",
    price: "$45.00",
    img: "https://images.unsplash.com/photo-1695088957420-c3b97d1f1138?auto=format&fit=crop&w=600&q=80",
    alt: "Slice of creamy baked cheesecake with berry compote",
  },
];

const REVIEWS = [
  {
    id: 1,
    text: '"The 3-tier wedding cake exceeded our highest expectations! Not only was the floral styling breathtaking, but the vanilla bean ganache was praised by every single guest."',
    name: "Eleanor Vance",
    role: "Wedding Client",
    avatar:
      "https://images.unsplash.com/photo-1565719086570-e960dca4184e?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: 2,
    text: '"Ordering through WhatsApp was super simple and seamless. I ordered the Belgian Truffle for my husband\'s 30th birthday, and it arrived in immaculate condition!"',
    name: "Marcus Sterling",
    role: "Birthday Order",
    avatar:
      "https://images.unsplash.com/photo-1624224416603-c908080780b1?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: 3,
    text: '"Hands down the best Basque Cheesecake in town. Perfectly soft center, perfectly balanced sweetness. This is now our go-to spot for every celebration."',
    name: "Sophia Chen",
    role: "Regular Customer",
    avatar:
      "https://images.unsplash.com/photo-1565793244233-3d09028aad47?auto=format&fit=crop&w=150&q=80",
  },
];

const FILTERS = [
  { key: "all", label: "All Cakes" },
  { key: "wedding", label: "Wedding" },
  { key: "birthday", label: "Birthday" },
  { key: "signature", label: "Signature Desserts" },
];

function waLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export default function CakeInBoxSite() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    customerDetails: "",
    cakeType: "",
    flavor: "",
    decoration: "",
    servings: "",
    eventDate: "",
    deliveryDetails: "",
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const orderMessage = [
      "Hello! I would like to place a cake order.",
      "",
      `Customer Name: ${form.customerName}`,
      `Phone Number: ${form.customerPhone}`,
      `Customer Details: ${form.customerDetails || "Not provided"}`,
      `Cake Type: ${form.cakeType}`,
      `Preferred Flavor: ${form.flavor || "Not specified"}`,
      `Decoration & Design: ${form.decoration || "Not specified"}`,
      `Number of Servings: ${form.servings || "Not specified"}`,
      `Required Date: ${form.eventDate}`,
      `Delivery or Pickup: ${form.deliveryDetails || "Not specified"}`,
    ].join("\n");

    window.open(waLink(orderMessage), "_blank");
  };

  const filteredCakes =
    activeFilter === "all"
      ? CAKES
      : CAKES.filter((c) => c.category === activeFilter);

  return (
    <div className="cib-root">
      <style>{CSS}</style>

      {/* NAVIGATION */}
      <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="container nav-container">
          <a href="#hero" className="logo">
            CAKE IN <span>BOX</span>
          </a>

          <ul className={`nav-links${menuOpen ? " active" : ""}`}>
            <li>
              <a href="#hero" onClick={handleNavClick}>
                Home
              </a>
            </li>
            <li>
              <a href="#menu" onClick={handleNavClick}>
                Our Cakes
              </a>
            </li>
            <li>
              <a href="#order" onClick={handleNavClick}>
                Customer Order
              </a>
            </li>
            <li>
              <a href="#reviews" onClick={handleNavClick}>
                Reviews
              </a>
            </li>
            <li>
              <a href="#contact" onClick={handleNavClick}>
                Contact
              </a>
            </li>
            <li>
              <a
                href={waLink("Hello! I'd like to inquire about ordering a cake.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                style={{ padding: "8px 20px", fontSize: "0.75rem" }}
                onClick={handleNavClick}
              >
                <i className="fab fa-whatsapp" /> Chat Now
              </a>
            </li>
          </ul>

          <div className="mobile-menu-btn" onClick={() => setMenuOpen((v) => !v)}>
            <i className="fas fa-bars" />
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="container hero-grid">
          <div className="hero-text-content">
            <span className="hero-tagline">Artisanal Bakery &amp; Pâtisserie</span>
            <h1 className="hero-title">
              Handcrafted Luxury For Your Special Moments.
            </h1>
            <p className="hero-desc">
              Experience the harmony of French pastry techniques and pure,
              premium ingredients. Customized wedding, birthday, and
              celebration cakes made fresh to order.
            </p>
            <div className="hero-buttons">
              <a href="#menu" className="btn btn-gold">
                Explore Menu
              </a>
              <a
                href={waLink("Hi! I am interested in ordering a cake.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <i className="fab fa-whatsapp" /> Order on WhatsApp
              </a>
            </div>
          </div>

          <div className="hero-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1716535232783-38a9e49eeffa?auto=format&fit=crop&w=800&q=80"
              alt="Signature Chocolate Truffle Cake"
              className="hero-img"
            />
            <div className="hero-badge">
              <i className="fas fa-award" />
              <div>
                <h4>Best-Seller 2026</h4>
                <p>Belgian Chocolate Truffle</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAKES & MENU */}
      <section className="menu-section" id="menu">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Freshly Baked Daily</span>
            <h2 className="section-title">Our Signature Collection</h2>
          </div>

          <div className="filter-buttons">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                className={`filter-btn${activeFilter === f.key ? " active" : ""}`}
                onClick={() => setActiveFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="cake-grid">
            {filteredCakes.map((cake) => (
              <div className="cake-card" key={cake.id}>
                <div className="cake-img-box">
                  <span className="cake-category-tag">{cake.tag}</span>
                  <img src={cake.img} alt={cake.alt} />
                </div>
                <div className="cake-content">
                  <h3 className="cake-title">{cake.title}</h3>
                  <p className="cake-desc">{cake.desc}</p>
                  <div className="cake-footer">
                    <span className="cake-price">{cake.price}</span>
                    <a
                      href={waLink(
                        `Hi! I would like to order the *${cake.title}* (${cake.price}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp btn-order-sm"
                    >
                      <i className="fab fa-whatsapp" /> Order
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER ORDER */}
      <section className="order-section" id="order">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Tell Us Your Vision</span>
            <h2 className="section-title">Place Your Cake Order</h2>
          </div>

          <form className="order-form" onSubmit={handleSubmit}>
            <div className="order-form-grid">
              <div className="form-field">
                <label htmlFor="customerName">Customer Name</label>
                <input
                  type="text"
                  id="customerName"
                  name="customerName"
                  placeholder="Your full name"
                  value={form.customerName}
                  onChange={handleFieldChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="customerPhone">Phone Number</label>
                <input
                  type="tel"
                  id="customerPhone"
                  name="customerPhone"
                  placeholder="Your phone number"
                  value={form.customerPhone}
                  onChange={handleFieldChange}
                  required
                />
              </div>

              <div className="form-field full-width">
                <label htmlFor="customerDetails">Customer Details</label>
                <textarea
                  id="customerDetails"
                  name="customerDetails"
                  placeholder="Tell us about your celebration and any important details"
                  value={form.customerDetails}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="cakeType">Type of Cake</label>
                <select
                  id="cakeType"
                  name="cakeType"
                  value={form.cakeType}
                  onChange={handleFieldChange}
                  required
                >
                  <option value="" disabled>
                    Choose a cake type
                  </option>
                  <option>Birthday Cake</option>
                  <option>Wedding Cake</option>
                  <option>Anniversary Cake</option>
                  <option>Custom Celebration Cake</option>
                  <option>Signature Dessert</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="flavor">Preferred Flavor</label>
                <input
                  type="text"
                  id="flavor"
                  name="flavor"
                  placeholder="For example: chocolate truffle"
                  value={form.flavor}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="form-field full-width">
                <label htmlFor="decoration">Decoration &amp; Design</label>
                <textarea
                  id="decoration"
                  name="decoration"
                  placeholder="Describe the colors, theme, decorations, message, or reference design you want"
                  value={form.decoration}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="servings">Number of Servings</label>
                <input
                  type="number"
                  id="servings"
                  name="servings"
                  min="1"
                  placeholder="For example: 20"
                  value={form.servings}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="eventDate">Required Date</label>
                <input
                  type="date"
                  id="eventDate"
                  name="eventDate"
                  value={form.eventDate}
                  onChange={handleFieldChange}
                  required
                />
              </div>

              <div className="form-field full-width">
                <label htmlFor="deliveryDetails">Delivery or Pickup Details</label>
                <input
                  type="text"
                  id="deliveryDetails"
                  name="deliveryDetails"
                  placeholder="Delivery address or pickup preference"
                  value={form.deliveryDetails}
                  onChange={handleFieldChange}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-whatsapp">
              <i className="fab fa-whatsapp" /> Send Order on WhatsApp
            </button>
          </form>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="reviews-section" id="reviews">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Real Experiences</span>
            <h2 className="section-title">Loved by Our Clients</h2>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map((r) => (
              <div className="review-card" key={r.id}>
                <div className="stars">
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                </div>
                <p className="review-text">{r.text}</p>
                <div className="reviewer">
                  <img src={r.avatar} alt={r.name} className="reviewer-avatar" />
                  <div className="reviewer-info">
                    <h5>{r.name}</h5>
                    <span>{r.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer" id="contact">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="#hero" className="footer-logo">
                L&apos;ÉTOILE <span>CAKES</span>
              </a>
              <p className="footer-desc">
                Artisanal bakery crafting luxury celebration cakes, French
                pastries, and custom creations with natural, premium
                ingredients.
              </p>
              <div className="social-icons">
                <a href="#" className="social-icon" aria-label="Instagram">
                  <i className="fab fa-instagram" />
                </a>
                <a href="#" className="social-icon" aria-label="Facebook">
                  <i className="fab fa-facebook-f" />
                </a>
                <a href="#" className="social-icon" aria-label="Pinterest">
                  <i className="fab fa-pinterest-p" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="footer-heading">Store Address</h4>
              <ul className="footer-info-list">
                <li>
                  <i className="fas fa-map-marker-alt" />
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=12.932788,80.236851"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "inherit" }}
                  >
                    CAKE IN BOX, No 4, 227, Kokilambal nagar, PTC QUARTERS,
                    Thoraipakkam, Chennai, Tamil Nadu 600097
                  </a>
                </li>
                <li>
                  <i className="fas fa-phone-alt" /> 9677123573
                </li>
                <li>
                  <i className="fas fa-envelope" /> orders@letoilecakes.com
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer-heading">Opening Hours</h4>
              <ul className="footer-info-list">
                <li>
                  <i className="far fa-clock" /> Mon – Fri: 09:00 AM – 09:00 PM
                </li>
                <li>
                  <i className="far fa-clock" /> Saturday: 08:30 AM – 10:00 PM
                </li>
                <li>
                  <i className="far fa-clock" /> Sunday: 09:00 AM – 08:00 PM
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer-heading">Direct Order</h4>
              <p className="footer-desc">
                Need a cake delivered today or want to reserve a custom date?
              </p>
              <a
                href={waLink("Hi! I want to place an order.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                style={{ width: "100%" }}
              >
                <i className="fab fa-whatsapp" /> Quick WhatsApp
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              &copy; 2026 L&apos;Étoile Pâtisserie Studio. All rights
              reserved. Designed for cake lovers.
            </p>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={waLink("Hello! I have an inquiry regarding cakes.")}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        title="Chat on WhatsApp"
      >
        <i className="fab fa-whatsapp" />
      </a>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Montserrat:wght@300;400;500;600;700&display=swap');

.cib-root {
  --color-cream: #FCF9F4;
  --color-cream-dark: #F5EFEB;
  --color-gold: #C5A880;
  --color-gold-hover: #b09167;
  --color-dark: #2B2625;
  --color-charcoal: #4A4443;
  --color-light-gray: #EAE5DF;
  --color-whatsapp: #25D366;
  --color-whatsapp-hover: #1ebd5a;
  --font-serif: 'Cormorant Garamond', Georgia, serif;
  --font-sans: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
  --shadow-soft: 0 10px 30px rgba(0, 0, 0, 0.05);
  --shadow-hover: 0 18px 40px rgba(197, 168, 128, 0.2);
  --transition: all 0.35s ease;

  font-family: var(--font-sans);
  background-color: var(--color-cream);
  color: var(--color-dark);
  line-height: 1.6;
  overflow-x: hidden;
}

.cib-root * { box-sizing: border-box; }
.cib-root img { max-width: 100%; height: auto; display: block; }
.cib-root a { text-decoration: none; color: inherit; transition: var(--transition); }

.cib-root .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }

.cib-root .section-header { text-align: center; margin-bottom: 50px; }

.cib-root .section-subtitle {
  font-family: var(--font-sans);
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 3px;
  color: var(--color-gold);
  font-weight: 600;
  display: block;
  margin-bottom: 8px;
}

.cib-root .section-title {
  font-family: var(--font-serif);
  font-size: 2.8rem;
  font-weight: 600;
  color: var(--color-dark);
  position: relative;
  display: inline-block;
}

.cib-root .section-title::after {
  content: '';
  display: block;
  width: 60px;
  height: 2px;
  background-color: var(--color-gold);
  margin: 15px auto 0;
}

.cib-root .btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 32px;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2px;
  border-radius: 50px;
  cursor: pointer;
  transition: var(--transition);
  border: none;
}

.cib-root .btn-gold { background-color: var(--color-gold); color: #fff; }
.cib-root .btn-gold:hover {
  background-color: var(--color-gold-hover);
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(197, 168, 128, 0.4);
}

.cib-root .btn-whatsapp {
  background-color: var(--color-whatsapp);
  color: #ffffff !important;
  box-shadow: 0 4px 15px rgba(37, 211, 102, 0.3);
}
.cib-root .btn-whatsapp:hover {
  background-color: var(--color-whatsapp-hover);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(37, 211, 102, 0.4);
}

.cib-root .navbar {
  position: fixed;
  top: 0; left: 0;
  width: 100%;
  z-index: 1000;
  background-color: rgba(252, 249, 244, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(197, 168, 128, 0.15);
  transition: var(--transition);
}
.cib-root .navbar.scrolled { box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06); padding: 10px 0; }

.cib-root .nav-container { display: flex; justify-content: space-between; align-items: center; height: 80px; }

.cib-root .logo {
  font-family: var(--font-serif);
  font-size: 1.8rem;
  font-weight: 600;
  letter-spacing: 2px;
  color: var(--color-dark);
}
.cib-root .logo span { color: var(--color-gold); }

.cib-root .nav-links { display: flex; gap: 35px; list-style: none; align-items: center; margin: 0; padding: 0; }
.cib-root .nav-links a { font-size: 0.85rem; font-weight: 500; text-transform: uppercase; letter-spacing: 1.5px; color: var(--color-charcoal); }
.cib-root .nav-links a:hover { color: var(--color-gold); }

.cib-root .mobile-menu-btn { display: none; font-size: 1.5rem; cursor: pointer; color: var(--color-dark); }

.cib-root .hero {
  padding: 160px 0 100px;
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #FCF9F4 0%, #F5EFEB 100%);
  position: relative;
}

.cib-root .hero-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 60px; align-items: center; }

.cib-root .hero-tagline {
  font-family: var(--font-sans);
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 3px;
  color: var(--color-gold);
  font-weight: 600;
  margin-bottom: 15px;
  display: block;
}

.cib-root .hero-title {
  font-family: var(--font-serif);
  font-size: 4rem;
  line-height: 1.15;
  font-weight: 600;
  color: var(--color-dark);
  margin-bottom: 24px;
}

.cib-root .hero-desc { font-size: 1.05rem; color: var(--color-charcoal); margin-bottom: 35px; max-width: 520px; }
.cib-root .hero-buttons { display: flex; gap: 20px; flex-wrap: wrap; }
.cib-root .hero-image-wrapper { position: relative; }

.cib-root .hero-img {
  border-radius: 20px;
  box-shadow: var(--shadow-hover);
  width: 100%;
  height: 480px;
  object-fit: cover;
  border: 8px solid #ffffff;
}

.cib-root .hero-badge {
  position: absolute;
  bottom: -20px; left: -20px;
  background: #ffffff;
  padding: 18px 24px;
  border-radius: 12px;
  box-shadow: var(--shadow-soft);
  display: flex;
  align-items: center;
  gap: 15px;
  border-left: 4px solid var(--color-gold);
}
.cib-root .hero-badge i { font-size: 2rem; color: var(--color-gold); }
.cib-root .hero-badge h4 { font-size: 1.1rem; font-family: var(--font-serif); margin-bottom: 2px; }
.cib-root .hero-badge p { font-size: 0.75rem; color: var(--color-charcoal); text-transform: uppercase; letter-spacing: 1px; }

.cib-root .menu-section { padding: 100px 0; background-color: var(--color-cream); }

.cib-root .filter-buttons { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; margin-bottom: 45px; }

.cib-root .filter-btn {
  padding: 10px 24px;
  border-radius: 30px;
  background-color: transparent;
  border: 1px solid var(--color-gold);
  color: var(--color-dark);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  cursor: pointer;
  transition: var(--transition);
}
.cib-root .filter-btn.active, .cib-root .filter-btn:hover { background-color: var(--color-gold); color: #ffffff; }

.cib-root .cake-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 35px; }

.cib-root .cake-card {
  background: #ffffff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--shadow-soft);
  transition: var(--transition);
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(197, 168, 128, 0.15);
}
.cib-root .cake-card:hover { transform: translateY(-8px); box-shadow: var(--shadow-hover); }

.cib-root .cake-img-box { height: 260px; overflow: hidden; position: relative; }
.cib-root .cake-img-box img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease; }
.cib-root .cake-card:hover .cake-img-box img { transform: scale(1.06); }

.cib-root .cake-category-tag {
  position: absolute;
  top: 15px; left: 15px;
  background-color: rgba(255, 255, 255, 0.95);
  color: var(--color-gold);
  padding: 5px 14px;
  border-radius: 20px;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.cib-root .cake-content { padding: 25px; display: flex; flex-direction: column; flex-grow: 1; }
.cib-root .cake-title { font-family: var(--font-serif); font-size: 1.5rem; color: var(--color-dark); margin-bottom: 8px; }
.cib-root .cake-desc { font-size: 0.85rem; color: var(--color-charcoal); margin-bottom: 20px; flex-grow: 1; }

.cib-root .cake-footer {
  display: flex; align-items: center; justify-content: space-between;
  padding-top: 18px; border-top: 1px dashed var(--color-light-gray);
}
.cib-root .cake-price { font-family: var(--font-serif); font-size: 1.4rem; font-weight: 700; color: var(--color-gold); }
.cib-root .btn-order-sm { padding: 10px 18px; font-size: 0.75rem; border-radius: 25px; }

.cib-root .order-section { padding: 100px 0; background-color: var(--color-cream); }

.cib-root .order-form {
  max-width: 920px; margin: 0 auto; padding: 45px;
  background: #ffffff;
  border: 1px solid rgba(197, 168, 128, 0.2);
  border-radius: 16px;
  box-shadow: var(--shadow-soft);
}

.cib-root .order-form-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
.cib-root .form-field { display: flex; flex-direction: column; gap: 8px; }
.cib-root .form-field.full-width { grid-column: 1 / -1; }

.cib-root .form-field label {
  color: var(--color-charcoal);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.cib-root .form-field input,
.cib-root .form-field select,
.cib-root .form-field textarea {
  width: 100%;
  padding: 14px 16px;
  border: 1px solid var(--color-light-gray);
  border-radius: 6px;
  background-color: var(--color-cream);
  color: var(--color-dark);
  font: inherit;
  font-size: 0.85rem;
  outline: none;
  transition: var(--transition);
}

.cib-root .form-field textarea { min-height: 110px; resize: vertical; }

.cib-root .form-field input:focus,
.cib-root .form-field select:focus,
.cib-root .form-field textarea:focus {
  border-color: var(--color-gold);
  box-shadow: 0 0 0 3px rgba(197, 168, 128, 0.15);
}

.cib-root .order-form .btn { margin-top: 30px; }

.cib-root .reviews-section { padding: 100px 0; background-color: var(--color-cream-dark); }
.cib-root .reviews-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; }

.cib-root .review-card {
  background: #ffffff;
  padding: 35px 30px;
  border-radius: 16px;
  box-shadow: var(--shadow-soft);
  position: relative;
}

.cib-root .stars { color: #F5B041; margin-bottom: 15px; font-size: 0.9rem; }
.cib-root .review-text { font-style: italic; color: var(--color-charcoal); font-size: 0.95rem; line-height: 1.7; margin-bottom: 20px; }
.cib-root .reviewer { display: flex; align-items: center; gap: 15px; }
.cib-root .reviewer-avatar { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; }
.cib-root .reviewer-info h5 { font-size: 0.95rem; font-weight: 600; margin: 0; }
.cib-root .reviewer-info span { font-size: 0.75rem; color: var(--color-gold); text-transform: uppercase; letter-spacing: 1px; }

.cib-root .footer { background-color: var(--color-dark); color: #fff; padding: 80px 0 30px; }
.cib-root .footer-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 40px; margin-bottom: 50px; }

.cib-root .footer-logo { font-family: var(--font-serif); font-size: 2rem; font-weight: 600; margin-bottom: 15px; display: inline-block; }
.cib-root .footer-logo span { color: var(--color-gold); }
.cib-root .footer-desc { color: #B5ACA8; font-size: 0.85rem; line-height: 1.7; margin-bottom: 25px; }

.cib-root .footer-heading { font-family: var(--font-serif); font-size: 1.3rem; margin-bottom: 20px; color: #ffffff; position: relative; }
.cib-root .footer-heading::after { content: ''; display: block; width: 30px; height: 1.5px; background-color: var(--color-gold); margin-top: 8px; }

.cib-root .footer-info-list { list-style: none; margin: 0; padding: 0; }
.cib-root .footer-info-list li { margin-bottom: 12px; font-size: 0.85rem; color: #B5ACA8; display: flex; gap: 12px; align-items: flex-start; }
.cib-root .footer-info-list i { color: var(--color-gold); margin-top: 4px; }

.cib-root .social-icons { display: flex; gap: 12px; margin-top: 15px; }
.cib-root .social-icon {
  width: 38px; height: 38px; border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 0.9rem; transition: var(--transition);
}
.cib-root .social-icon:hover { background-color: var(--color-gold); transform: translateY(-3px); }

.cib-root .footer-bottom {
  text-align: center;
  padding-top: 30px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 0.75rem;
  color: #8C8481;
}

.cib-root .floating-whatsapp {
  position: fixed;
  bottom: 30px; right: 30px;
  background-color: var(--color-whatsapp);
  color: #ffffff;
  width: 60px; height: 60px;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 30px;
  box-shadow: 0 8px 25px rgba(37, 211, 102, 0.5);
  z-index: 999;
  transition: var(--transition);
}
.cib-root .floating-whatsapp:hover { transform: scale(1.1); background-color: var(--color-whatsapp-hover); }

@media (max-width: 992px) {
  .cib-root .hero-grid { grid-template-columns: 1fr; text-align: center; gap: 40px; }
  .cib-root .hero-desc { margin: 0 auto 35px; }
  .cib-root .hero-buttons { justify-content: center; }
  .cib-root .hero-img { height: 380px; }
  .cib-root .hero-badge { left: 50%; transform: translateX(-50%); }
  .cib-root .footer-grid { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 768px) {
  .cib-root .hero-title { font-size: 2.8rem; }
  .cib-root .order-form { padding: 28px 20px; }
  .cib-root .order-form-grid { grid-template-columns: 1fr; }
  .cib-root .order-form .btn { width: 100%; }

  .cib-root .nav-links {
    position: absolute;
    top: 80px; left: 0;
    width: 100%;
    background-color: #FCF9F4;
    flex-direction: column;
    gap: 20px;
    padding: 30px 0;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.05);
    display: none;
  }
  .cib-root .nav-links.active { display: flex; }
  .cib-root .mobile-menu-btn { display: block; }
  .cib-root .footer-grid { grid-template-columns: 1fr; }
}
`;
