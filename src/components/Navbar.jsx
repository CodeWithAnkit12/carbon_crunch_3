import { Link } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* LEFT */}
      <div className="navbar-left">
        <span className="logo">
          <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
            NFTme
          </Link>
        </span>
      </div>

      {/* RIGHT */}
      <div className="navbar-right">
        <ul className="nav-links">
          <li>
            <Link to="/about" style={{ textDecoration: "none", color: "inherit" }}>
              About us
            </Link>
          </li>

          <li>
            <Link
              to="/features"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              Store
            </Link>
          </li>

          <li>
            <Link
              to="/contact"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              Contact
            </Link>
          </li>
          <li>

              Games
          </li>
        </ul>

        <button className="wallet-btn">Connect Wallet</button>
      </div>
    </nav>
  );
}
