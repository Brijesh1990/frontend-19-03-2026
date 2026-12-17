import React from 'react'

export default function NavbarApp() {
  return (
   <nav className="nav navbar navbar-expand-lg navbar-dark bg-primary top-0 sticky-top shadow-sm custom-navbar">
  <div className="container">
    {/* logo */}
    <a
      href="index.html"
      className="navbar-brand navbar-brand-pill fs-3 fw-bold text-primary shadow-sm"
    >
      <span className="text-danger">Fl</span>ipkart{" "}
      <span className="text-danger">Ap</span>p
    </a>
    {/* responsive hamburger toggler */}
    <button
      className="navbar-toggler border-white"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
      aria-controls="mainNavbar"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon" />
    </button>
    {/* create a navbar links */}
    <div className="collapse navbar-collapse mt-2 mt-lg-0" id="mainNavbar">
      <ul className="navbar-links navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center gap-1">
        <li className="nav-item">
          <a href="#top" className="nav-link active">
            <span className="bi bi-house me-1" /> Home
          </a>
        </li>
        <li className="nav-item">
          <a href="about.html" className="nav-link">
            about
          </a>
        </li>
        <li className="nav-item">
          <a href="services.html" className="nav-link">
            services
          </a>
        </li>
        <li className="nav-item">
          <a href="feedback.html" className="nav-link">
            feedback
          </a>
        </li>
        <li className="nav-item dropdown">
          <a
            className="nav-link dropdown-toggle"
            data-bs-toggle="dropdown"
            href="#"
            role="button"
            aria-expanded="false"
          >
            Account <span className="bi bi-person" />
          </a>
          <ul className="dropdown-menu dropdown-menu-end bg-primary shadow-lg">
            <li>
              <a className="dropdown-item" href="register.html">
                SingUp ! <span className="bi bi-person ms-1" />
              </a>
            </li>
            <li>
              <a className="dropdown-item" href="login.html">
                Sign In! <span className="bi bi-person ms-1" />
              </a>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  </div>
</nav>

  )
}
