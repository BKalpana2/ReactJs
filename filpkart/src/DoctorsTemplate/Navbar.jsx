import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-primary px-5">

      <Link to="/" className="navbar-brand fw-bold fs-3">
        Doctor App
      </Link>

      <div className="d-flex gap-3">

        <Link to="/" className="btn btn-light">
          Home
        </Link>

        <Link to="/add-doctor" className="btn btn-warning">
          Add Doctor
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;