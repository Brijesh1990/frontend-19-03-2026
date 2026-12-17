import React from 'react'
import banner1 from '../assets/customers/images/1.jpg'
import banner2 from '../assets/customers/images/2.webp'
import banner3 from '../assets/customers/images/3.webp'
export default function BannerApp() {
  return (
   <section
  className="banner-section pt-4 pb-2"
  data-aos="fade-up"
  data-aos-duration={800}
>
  <div
    id="carouselExampleCaptions"
    className="carousel slide container px-0 banner-carousel"
    data-bs-ride="carousel"
  >
    <div className="carousel-indicators">
      <button
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide-to={0}
        className="active"
        aria-current="true"
        aria-label="Slide 1"
      />
      <button
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide-to={1}
        aria-label="Slide 2"
      />
      <button
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide-to={2}
        aria-label="Slide 3"
      />
    </div>
    <div className="carousel-inner">
      <div className="carousel-item active">
        <img
          src={banner1}
          className="d-block w-100 banner-img"
          alt="Flipkart Mega Shopping Analytics and Offers"
        />
        <div className="carousel-caption d-none d-md-block">
          <div className="carousel-caption-box">
            <h5 className="fw-bold text-warning mb-1">
              Mega Flash Sale — Up to 75% Off
            </h5>
            <p className="mb-0 small">
              Discover top trending deals and unbeatable seasonal discounts on
              Flipkart App.
            </p>
          </div>
        </div>
      </div>
      <div className="carousel-item">
        <img
          src={banner2}
          className="d-block w-100 banner-img"
          alt="Flipkart App Official Store Banner"
        />
        <div className="carousel-caption d-none d-md-block">
          <div className="carousel-caption-box">
            <h5 className="fw-bold text-warning mb-1">
              Flipkart Plus Shopping Experience
            </h5>
            <p className="mb-0 small">
              Shop authentic footwear, fashion, and lifestyle essentials with
              express shipping.
            </p>
          </div>
        </div>
      </div>
      <div className="carousel-item">
        <img
          src={banner3}
          className="d-block w-100 banner-img"
          alt="Flipkart Lifestyle Electronics and Fashion Collection"
        />
        <div className="carousel-caption d-none d-md-block">
          <div className="carousel-caption-box">
            <h5 className="fw-bold text-warning mb-1">
              All-in-One Lifestyle Collection
            </h5>
            <p className="mb-0 small">
              Curated styles, durable quality, and easy 7-day returns across
              every category.
            </p>
          </div>
        </div>
      </div>
    </div>
    <button
      className="carousel-control-prev"
      type="button"
      data-bs-target="#carouselExampleCaptions"
      data-bs-slide="prev"
    >
      <span className="carousel-control-prev-icon" aria-hidden="true" />
      <span className="visually-hidden">Previous</span>
    </button>
    <button
      className="carousel-control-next"
      type="button"
      data-bs-target="#carouselExampleCaptions"
      data-bs-slide="next"
    >
      <span className="carousel-control-next-icon" aria-hidden="true" />
      <span className="visually-hidden">Next</span>
    </button>
  </div>
</section>

  )
}
