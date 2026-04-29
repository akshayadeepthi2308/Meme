import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const [dark, setDark] = useState(false);

  // Load saved theme
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setDark(true);
      document.body.classList.add("dark");
    }
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = !dark;
    setDark(newTheme);

    document.body.classList.toggle("dark");

    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          🎭 Meme<span className="text-primary">Gen</span>
        </Link>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/templates">Templates</Link></li>
          <li><Link to="/saved">Saved Memes</Link></li>
        </ul>

        <button onClick={toggleTheme} className="theme-btn">
          {dark ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;