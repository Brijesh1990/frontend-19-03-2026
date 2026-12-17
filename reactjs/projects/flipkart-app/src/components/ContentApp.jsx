import React from 'react'

export default function ContentApp() {
  return (
   <section id="products" className="content-section container mt-5">
  <div className="text-center mb-4" data-aos="fade-up" data-aos-duration={700}>
    <span className="badge bg-danger rounded-pill px-3 py-2 mb-2 shadow-sm">
      <span className="bi bi-lightning-charge-fill text-warning me-1" /> LIMITED
      TIME MEGA OFFER
    </span>
    <h1 className="text-center fw-bold section-title">
      Hurry up! 75% discount on selected Items
    </h1>
    <hr className="w-50 border border-1 border-dark mx-auto section-divider" />
  </div>
  {/* products section 1 */}
  <div
    className="card mt-5 border border-0 shadow-sm category-card"
    data-aos="fade-up"
    data-aos-duration={700}
  >
    <div className="card-header bg-primary fs-5 text-white d-flex flex-wrap justify-content-between align-items-center gap-2 py-3 px-4 category-header">
      <span className="fw-bold">
        <span className="bi bi-tags-fill text-warning me-2" />
        Mens shoes Items
      </span>
      <button
        type="button"
        className="btn btn-white btn-sm bg-white text-primary fw-bold rounded-pill px-3 shadow-sm view-more-btn"
      >
        click for more <span className="bi bi-arrow-right ms-1" />
      </button>
    </div>
    <div className="card-body border border-0 p-3 p-md-4 bg-white">
      <div className="row g-3 g-md-4">
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="zoom-in"
          data-aos-delay={100}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/r/u/f/6-es-21-blue-40-duckins-blue-original-imahqmkkufzjgycn.jpeg?q=70"
                className="product-img"
                alt="Mens shoes blue"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-half" />{" "}
                <span className="text-muted">(4.5)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="zoom-in"
          data-aos-delay={200}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/8/h/6/12-sp7291-12-kraasa-blackgrey-original-imahqr2uxx6edyt8.jpeg?q=70"
                className="product-img"
                alt="Mens shoes black grey"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-half" />{" "}
                <span className="text-muted">(4.6)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="zoom-in"
          data-aos-delay={300}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/0/l/n/6-dk-jumbo-2-white-40-duckins-white-original-imahnbkv9murjevz.jpeg?q=70"
                className="product-img"
                alt="Mens shoes white"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star" />{" "}
                <span className="text-muted">(4.3)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="zoom-in"
          data-aos-delay={400}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/a/o/t/6-jummar-6-haddock-white-black-original-imahgub3fw3gyvc3.jpeg?q=70"
                className="product-img"
                alt="Mens shoes white black"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />{" "}
                <span className="text-muted">(4.8)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* products section 2 */}
  <div
    className="card mt-5 border border-0 shadow-sm category-card"
    data-aos="fade-up"
    data-aos-duration={700}
  >
    <div className="card-header bg-primary fs-5 text-white d-flex flex-wrap justify-content-between align-items-center gap-2 py-3 px-4 category-header">
      <span className="fw-bold">
        <span className="bi bi-fire text-warning me-2" />
        Mens shoes Items
      </span>
      <button
        type="button"
        className="btn btn-white btn-sm bg-white text-primary fw-bold rounded-pill px-3 shadow-sm view-more-btn"
      >
        click for more <span className="bi bi-arrow-right ms-1" />
      </button>
    </div>
    <div className="card-body border border-0 p-3 p-md-4 bg-white">
      <div className="row g-3 g-md-4">
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="fade-up"
          data-aos-delay={100}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/r/u/f/6-es-21-blue-40-duckins-blue-original-imahqmkkufzjgycn.jpeg?q=70"
                className="product-img"
                alt="Mens shoes blue"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-half" />{" "}
                <span className="text-muted">(4.5)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="fade-up"
          data-aos-delay={200}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/8/h/6/12-sp7291-12-kraasa-blackgrey-original-imahqr2uxx6edyt8.jpeg?q=70"
                className="product-img"
                alt="Mens shoes black grey"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-half" />{" "}
                <span className="text-muted">(4.6)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="fade-up"
          data-aos-delay={300}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/0/l/n/6-dk-jumbo-2-white-40-duckins-white-original-imahnbkv9murjevz.jpeg?q=70"
                className="product-img"
                alt="Mens shoes white"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star" />{" "}
                <span className="text-muted">(4.3)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="fade-up"
          data-aos-delay={400}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/a/o/t/6-jummar-6-haddock-white-black-original-imahgub3fw3gyvc3.jpeg?q=70"
                className="product-img"
                alt="Mens shoes white black"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />{" "}
                <span className="text-muted">(4.8)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* products section 3 */}
  <div
    className="card mt-5 border border-0 shadow-sm category-card"
    data-aos="fade-up"
    data-aos-duration={700}
  >
    <div className="card-header bg-primary fs-5 text-white d-flex flex-wrap justify-content-between align-items-center gap-2 py-3 px-4 category-header">
      <span className="fw-bold">
        <span className="bi bi-award-fill text-warning me-2" />
        Mens shoes Items
      </span>
      <button
        type="button"
        className="btn btn-white btn-sm bg-white text-primary fw-bold rounded-pill px-3 shadow-sm view-more-btn"
      >
        click for more <span className="bi bi-arrow-right ms-1" />
      </button>
    </div>
    <div className="card-body border border-0 p-3 p-md-4 bg-white">
      <div className="row g-3 g-md-4">
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="flip-left"
          data-aos-delay={100}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/r/u/f/6-es-21-blue-40-duckins-blue-original-imahqmkkufzjgycn.jpeg?q=70"
                className="product-img"
                alt="Mens shoes blue"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-half" />{" "}
                <span className="text-muted">(4.5)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="flip-left"
          data-aos-delay={200}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/8/h/6/12-sp7291-12-kraasa-blackgrey-original-imahqr2uxx6edyt8.jpeg?q=70"
                className="product-img"
                alt="Mens shoes black grey"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-half" />{" "}
                <span className="text-muted">(4.6)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="flip-left"
          data-aos-delay={300}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/0/l/n/6-dk-jumbo-2-white-40-duckins-white-original-imahnbkv9murjevz.jpeg?q=70"
                className="product-img"
                alt="Mens shoes white"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star" />{" "}
                <span className="text-muted">(4.3)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="flip-left"
          data-aos-delay={400}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/a/o/t/6-jummar-6-haddock-white-black-original-imahgub3fw3gyvc3.jpeg?q=70"
                className="product-img"
                alt="Mens shoes white black"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />{" "}
                <span className="text-muted">(4.8)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* products section 4 */}
  <div
    className="card mt-5 border border-0 shadow-sm category-card"
    data-aos="fade-up"
    data-aos-duration={700}
  >
    <div className="card-header bg-primary fs-5 text-white d-flex flex-wrap justify-content-between align-items-center gap-2 py-3 px-4 category-header">
      <span className="fw-bold">
        <span className="bi bi-stars text-warning me-2" />
        Mens shoes Items
      </span>
      <button
        type="button"
        className="btn btn-white btn-sm bg-white text-primary fw-bold rounded-pill px-3 shadow-sm view-more-btn"
      >
        click for more <span className="bi bi-arrow-right ms-1" />
      </button>
    </div>
    <div className="card-body border border-0 p-3 p-md-4 bg-white">
      <div className="row g-3 g-md-4">
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="zoom-in-up"
          data-aos-delay={100}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/r/u/f/6-es-21-blue-40-duckins-blue-original-imahqmkkufzjgycn.jpeg?q=70"
                className="product-img"
                alt="Mens shoes blue"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-half" />{" "}
                <span className="text-muted">(4.5)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="zoom-in-up"
          data-aos-delay={200}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/8/h/6/12-sp7291-12-kraasa-blackgrey-original-imahqr2uxx6edyt8.jpeg?q=70"
                className="product-img"
                alt="Mens shoes black grey"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-half" />{" "}
                <span className="text-muted">(4.6)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="zoom-in-up"
          data-aos-delay={300}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/0/l/n/6-dk-jumbo-2-white-40-duckins-white-original-imahnbkv9murjevz.jpeg?q=70"
                className="product-img"
                alt="Mens shoes white"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star" />{" "}
                <span className="text-muted">(4.3)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="zoom-in-up"
          data-aos-delay={400}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/a/o/t/6-jummar-6-haddock-white-black-original-imahgub3fw3gyvc3.jpeg?q=70"
                className="product-img"
                alt="Mens shoes white black"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />{" "}
                <span className="text-muted">(4.8)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* products section 5 */}
  <div
    className="card mt-5 border border-0 shadow-sm category-card"
    data-aos="fade-up"
    data-aos-duration={700}
  >
    <div className="card-header bg-primary fs-5 text-white d-flex flex-wrap justify-content-between align-items-center gap-2 py-3 px-4 category-header">
      <span className="fw-bold">
        <span className="bi bi-gem text-warning me-2" />
        Mens shoes Items
      </span>
      <button
        type="button"
        className="btn btn-white btn-sm bg-white text-primary fw-bold rounded-pill px-3 shadow-sm view-more-btn"
      >
        click for more <span className="bi bi-arrow-right ms-1" />
      </button>
    </div>
    <div className="card-body border border-0 p-3 p-md-4 bg-white">
      <div className="row g-3 g-md-4">
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="fade-up"
          data-aos-delay={100}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/r/u/f/6-es-21-blue-40-duckins-blue-original-imahqmkkufzjgycn.jpeg?q=70"
                className="product-img"
                alt="Mens shoes blue"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-half" />{" "}
                <span className="text-muted">(4.5)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="fade-up"
          data-aos-delay={200}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/8/h/6/12-sp7291-12-kraasa-blackgrey-original-imahqr2uxx6edyt8.jpeg?q=70"
                className="product-img"
                alt="Mens shoes black grey"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-half" />{" "}
                <span className="text-muted">(4.6)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="fade-up"
          data-aos-delay={300}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/0/l/n/6-dk-jumbo-2-white-40-duckins-white-original-imahnbkv9murjevz.jpeg?q=70"
                className="product-img"
                alt="Mens shoes white"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star" />{" "}
                <span className="text-muted">(4.3)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="fade-up"
          data-aos-delay={400}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/a/o/t/6-jummar-6-haddock-white-black-original-imahgub3fw3gyvc3.jpeg?q=70"
                className="product-img"
                alt="Mens shoes white black"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />{" "}
                <span className="text-muted">(4.8)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* products section 6 */}
  <div
    className="card mt-5 border border-0 shadow-sm category-card"
    data-aos="fade-up"
    data-aos-duration={700}
  >
    <div className="card-header bg-primary fs-5 text-white d-flex flex-wrap justify-content-between align-items-center gap-2 py-3 px-4 category-header">
      <span className="fw-bold">
        <span className="bi bi-bag-check-fill text-warning me-2" />
        Mens shoes Items
      </span>
      <button
        type="button"
        className="btn btn-white btn-sm bg-white text-primary fw-bold rounded-pill px-3 shadow-sm view-more-btn"
      >
        click for more <span className="bi bi-arrow-right ms-1" />
      </button>
    </div>
    <div className="card-body border border-0 p-3 p-md-4 bg-white">
      <div className="row g-3 g-md-4">
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="zoom-in"
          data-aos-delay={100}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/r/u/f/6-es-21-blue-40-duckins-blue-original-imahqmkkufzjgycn.jpeg?q=70"
                className="product-img"
                alt="Mens shoes blue"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-half" />{" "}
                <span className="text-muted">(4.5)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="zoom-in"
          data-aos-delay={200}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/8/h/6/12-sp7291-12-kraasa-blackgrey-original-imahqr2uxx6edyt8.jpeg?q=70"
                className="product-img"
                alt="Mens shoes black grey"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-half" />{" "}
                <span className="text-muted">(4.6)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="zoom-in"
          data-aos-delay={300}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/0/l/n/6-dk-jumbo-2-white-40-duckins-white-original-imahnbkv9murjevz.jpeg?q=70"
                className="product-img"
                alt="Mens shoes white"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star" />{" "}
                <span className="text-muted">(4.3)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-md-6 col-lg-3"
          data-aos="zoom-in"
          data-aos-delay={400}
        >
          <div className="product-card h-100 p-3 shadow-sm bg-white d-flex flex-column justify-content-between position-relative">
            <span className="badge bg-success position-absolute top-0 start-0 m-2 rounded-pill px-2 py-1">
              75% OFF
            </span>
            <button
              type="button"
              className="btn btn-sm btn-light rounded-circle position-absolute top-0 end-0 m-2 wishlist-btn shadow-sm"
              aria-label="Wishlist"
            >
              <span className="bi bi-heart text-danger" />
            </button>
            <div className="product-img-wrap">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/a/o/t/6-jummar-6-haddock-white-black-original-imahgub3fw3gyvc3.jpeg?q=70"
                className="product-img"
                alt="Mens shoes white black"
              />
            </div>
            <div className="pt-3">
              <div className="text-warning small text-center mb-1">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />{" "}
                <span className="text-muted">(4.8)</span>
              </div>
              <p className="fs-4 fw-bold text-center mb-1">Mens shoes</p>
              <p className="fs-5 text-center mb-3">
                <span className="text-primary fw-bold">Rs. 4500-/</span>{" "}
                <small className="text-muted text-decoration-line-through fs-6">
                  Rs. 18000-/
                </small>
              </p>
              <p className="text-center mb-0">
                <button
                  type="button"
                  className="btn btn-md btn-primary w-100 rounded-pill fw-bold shop-btn"
                >
                  Show Now <span className="bi bi-cart ms-1" />
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

  )
}
