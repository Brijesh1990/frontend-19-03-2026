import React from 'react'

export default function FooterApp() {
  return (
   <footer
  id="footer"
  className="footer-section bg-primary text-white pt-5 pb-3 mt-5"
>
  <div className="container">
    <div className="row g-4 pb-4 footer-divider">
      {/* Brand & About Info */}
      <div
        className="col-12 col-md-6 col-lg-3"
        data-aos="fade-up"
        data-aos-delay={100}
      >
        <a
          href="#top"
          className="d-inline-block text-decoration-none bg-white rounded-pill px-3 py-1 fs-4 fw-bold text-primary shadow-sm mb-3"
        >
          <span className="text-danger">Fl</span>ipkart{" "}
          <span className="text-danger">Ap</span>p
        </a>
        <p className="small text-white-50 lh-lg mb-3">
          Your one-stop e-commerce destination for trendy men's footwear,
          stylish sneakers, and lifestyle deals with up to 75% off, express
          delivery, and 100% genuine products.
        </p>
        <div className="d-flex gap-2">
          <a href="#" className="footer-social-btn" aria-label="Facebook">
            <span className="bi bi-facebook" />
          </a>
          <a href="#" className="footer-social-btn" aria-label="Instagram">
            <span className="bi bi-instagram" />
          </a>
          <a href="#" className="footer-social-btn" aria-label="Twitter">
            <span className="bi bi-twitter-x" />
          </a>
          <a href="#" className="footer-social-btn" aria-label="YouTube">
            <span className="bi bi-youtube" />
          </a>
        </div>
      </div>
      {/* Quick Links */}
      <div
        className="col-6 col-md-3 col-lg-2"
        data-aos="fade-up"
        data-aos-delay={200}
      >
        <h6 className="footer-heading text-uppercase">Quick Links</h6>
        <ul className="list-unstyled mb-0">
          <li>
            <a href="index.html" className="footer-link">
              <span className="bi bi-chevron-right small me-1" />
              Home
            </a>
          </li>
          <li>
            <a href="about.html" className="footer-link">
              <span className="bi bi-chevron-right small me-1" />
              About Us
            </a>
          </li>
          <li>
            <a href="services.html" className="footer-link">
              <span className="bi bi-chevron-right small me-1" />
              Services
            </a>
          </li>
          <li>
            <a href="#products" className="footer-link">
              <span className="bi bi-chevron-right small me-1" />
              Mens Shoes
            </a>
          </li>
          <li>
            <a href="feedback.html" className="footer-link">
              <span className="bi bi-chevron-right small me-1" />
              Feedback
            </a>
          </li>
        </ul>
      </div>
      {/* Customer Care & Policy */}
      <div
        className="col-6 col-md-3 col-lg-2"
        data-aos="fade-up"
        data-aos-delay={300}
      >
        <h6 className="footer-heading text-uppercase">Customer Care</h6>
        <ul className="list-unstyled mb-0">
          <li>
            <a href="services.html" className="footer-link">
              <span className="bi bi-chevron-right small me-1" />
              Track Order
            </a>
          </li>
          <li>
            <a href="services.html" className="footer-link">
              <span className="bi bi-chevron-right small me-1" />
              7-Day Returns
            </a>
          </li>
          <li>
            <a href="services.html" className="footer-link">
              <span className="bi bi-chevron-right small me-1" />
              Shipping Info
            </a>
          </li>
          <li>
            <a href="register.html" className="footer-link">
              <span className="bi bi-chevron-right small me-1" />
              Create Account
            </a>
          </li>
          <li>
            <a href="login.html" className="footer-link">
              <span className="bi bi-chevron-right small me-1" />
              Sign In
            </a>
          </li>
        </ul>
      </div>
      {/* Registered Office & Contact Info */}
      <div
        className="col-12 col-md-6 col-lg-2"
        data-aos="fade-up"
        data-aos-delay={350}
      >
        <h6 className="footer-heading text-uppercase">Contact Info</h6>
        <ul className="list-unstyled small text-white-50 mb-0">
          <li className="mb-2 d-flex align-items-start gap-2">
            <span className="bi bi-geo-alt-fill text-warning mt-1" />
            <span>
              Flipkart App Towers, Outer Ring Road, Bengaluru 560103, India
            </span>
          </li>
          <li className="mb-2 d-flex align-items-center gap-2">
            <span className="bi bi-telephone-fill text-warning" />
            <span>+91 98765 43210</span>
          </li>
          <li className="mb-2 d-flex align-items-center gap-2">
            <span className="bi bi-envelope-fill text-warning" />
            <span>support@flipkartapp.com</span>
          </li>
          <li className="d-flex align-items-center gap-2">
            <span className="bi bi-clock-fill text-warning" />
            <span>Mon - Sat: 9 AM - 8 PM</span>
          </li>
        </ul>
      </div>
      {/* Newsletter & Payments */}
      <div
        className="col-12 col-md-6 col-lg-3"
        data-aos="fade-up"
        data-aos-delay={400}
      >
        <h6 className="footer-heading text-uppercase">Newsletter</h6>
        <p className="small text-white-50 mb-2">
          Subscribe for exclusive 75% sale alerts &amp; new footwear arrivals.
        </p>
        <form className="mb-3" onsubmit="return false;">
          <div className="input-group input-group-sm">
            <input
              type="email"
              className="form-control border-0"
              placeholder="Enter your email"
              aria-label="Email address"
            />
            <button className="btn btn-warning fw-bold text-dark" type="submit">
              Subscribe
            </button>
          </div>
        </form>
        <div className="small fw-bold mb-2 text-warning">
          <span className="bi bi-shield-check me-1" />
          100% Secure Payments
        </div>
        <div className="d-flex flex-wrap gap-1">
          <span className="payment-badge">
            <span className="bi bi-credit-card me-1" />
            VISA / Card
          </span>
          <span className="payment-badge">
            <span className="bi bi-phone me-1" />
            UPI
          </span>
          <span className="payment-badge">
            <span className="bi bi-cash-coin me-1" />
            COD
          </span>
        </div>
      </div>
    </div>
    {/* Bottom copyright bar */}
    <div className="row align-items-center pt-3 g-2">
      <div className="col-12 col-md-7 text-center text-md-start small text-white-50">
        © 2026 <strong className="text-white">Flipkart App</strong>. All Rights
        Reserved. | Crafted Responsively with Bootstrap 5.1.3 &amp; AOS.
      </div>
      <div className="col-12 col-md-5 text-center text-md-end">
        <a
          href="#top"
          className="btn btn-sm btn-light rounded-pill text-primary fw-bold px-3 shadow-sm"
        >
          <span className="bi bi-arrow-up-circle-fill me-1" />
          Back to Top
        </a>
      </div>
    </div>
  </div>
</footer>

  )
}
