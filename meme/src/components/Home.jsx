import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../App.css";

function Home() {
  return (
    <>
      <Navbar />

      <main className="hero">
        <div className="hero-content">
          <div className="badge">🔥 #1 Meme Maker</div>

          <h1 className="hero-title">
            Create <span className="text-primary">Viral Memes</span> Instantly
          </h1>

          <p className="hero-subtitle">
            Unleash your creativity with our premium meme generator.
          </p>

          <div className="hero-actions">
            <Link to="/templates" className="btn btn-primary">
              Start Creating
            </Link>

            <Link to="/saved" className="btn btn-secondary">
              View Saved
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <img src="https://i.imgflip.com/1g8my4.jpg" alt="Meme" />
        </div>
      </main>
    </>
  );
}

export default Home;