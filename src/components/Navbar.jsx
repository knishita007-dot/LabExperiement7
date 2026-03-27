import { Link } from "react-router-dom";

const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {
  return (
    <header className="navbar">
      <h2 className="logo">MyStore</h2>

      <nav className="links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <div className="auth">
        <span>
          Status:{" "}
          <strong>{isLoggedIn ? "Logged In" : "Guest"}</strong>
        </span>
        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
          {isLoggedIn ? "Logout" : "Login"}
        </button>
      </div>
    </header>
  );
};

export default Navbar;