import React,{useEffect} from 'react'
import AOS from "aos";
import "aos/dist/aos.css";
export default function HeaderApp() {
   useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
   <header id="top" className="site-header">
  {/* top announcement & support strip */}
  <div className="top-utility-bar text-white py-2">
    <div className="container">
      <div className="row align-items-center g-2">
        <div className="col-12 col-md-6 text-center text-md-start">
          <a href="tel:+919876543210" className="me-3">
            <span className="bi bi-telephone-fill text-warning me-1" /> +91
            98765 43210
          </a>
          <a href="mailto:support@flipkartapp.com" className="d-inline-block">
            <span className="bi bi-envelope-fill text-warning me-1" />{" "}
            support@flipkartapp.com
          </a>
        </div>
        <div className="col-12 col-md-6 text-center text-md-end">
          <span className="badge bg-warning text-dark fw-bold me-2">
            75% OFF SALE
          </span>
          <span className="text-white-50">
            <span className="bi bi-truck text-info me-1" /> Free Delivery on
            Orders Above Rs. 999
          </span>
        </div>
      </div>
    </div>
  </div>
  {/* main responsive header with brand, search bar & quick actions */}
  <div
    className="main-header py-3 border-bottom shadow-sm"
    data-aos="fade-down"
    data-aos-duration={700}
  >
    <div className="container">
      <div className="row align-items-center g-3">
        {/* header brand & tagline */}
        <div className="col-12 col-lg-3 text-center text-lg-start">
          <a
            href="#top"
            className="text-decoration-none d-inline-flex align-items-center gap-2"
          >
            <span className="header-brand-icon text-warning shadow-sm">
              <span className="bi bi-bag-heart-fill" />
            </span>
            <span className="text-start">
              <span className="d-block fs-4 fw-bold text-primary lh-1">
                <span className="text-danger">Fl</span>ipkart{" "}
                <span className="text-danger">Ap</span>p
              </span>
              <small className="text-muted fw-bold">
                Explore <span className="text-warning">Plus</span>{" "}
                <span className="bi bi-stars text-warning" />
              </small>
            </span>
          </a>
        </div>
        {/* responsive search bar */}
        <div className="col-12 col-md-8 col-lg-6">
          <form
            className="header-search-form"
            role="search"
            onsubmit="return false;"
          >
            <div className="input-group header-search-group">
              <input
                type="search"
                className="form-control border-0 ps-4 py-2"
                placeholder="Search for Mens shoes, sneakers, brands and more..."
                aria-label="Search products"
              />
              <button
                className="btn btn-primary px-3 px-sm-4 fw-bold"
                type="submit"
              >
                <span className="bi bi-search me-sm-1" />
                <span className="d-none d-sm-inline">Search</span>
              </button>
            </div>
          </form>
        </div>
        {/* header quick action buttons */}
        <div className="col-12 col-md-4 col-lg-3">
          <div className="d-flex justify-content-center justify-content-md-end align-items-center gap-3">
            <a
              href="#products"
              className="btn btn-outline-primary btn-sm rounded-pill px-3 py-2 fw-bold position-relative header-action-btn"
            >
              <span className="bi bi-heart-fill text-danger me-1" />
              Wishlist
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                3
              </span>
            </a>
            <a
              href="#products"
              className="btn btn-warning btn-sm rounded-pill px-3 py-2 fw-bold text-dark position-relative header-action-btn"
            >
              <span className="bi bi-cart-fill me-1" />
              Cart
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark text-white">
                2
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</header>

  )
}
