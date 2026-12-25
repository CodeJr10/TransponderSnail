import Logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logoContainer">
        <img src={Logo} alt="logo" className="logo" id="logo" width={50} />{" "}
        <span className="">TransponderSnail</span>
      </div>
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
        <button className="login-button">Login</button>
        <button className="signup-button">
          Sign-up{" "}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-6"
            width="15"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
}
