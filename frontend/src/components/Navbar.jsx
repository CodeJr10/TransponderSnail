export default function Navbar() {
  return (
    <nav className="navbar">
      <img src="" alt="logo" className="logo" id="logo" />
      <ul className="nav-links">
        <a href="" className="nav-link">
          Features
        </a>
        <a href="" className="nav-link">
          How it Works
        </a>
        <a href="" className="nav-link">
          Pricing
        </a>
        <a href="" className="nav-link">
          Resources
        </a>
      </ul>
      <div className="auth-buttons">
        <button className="signin-button">Sign-in</button>
        <button className="login-button">Login</button>
      </div>
    </nav>
  );
}
