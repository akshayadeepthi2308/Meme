import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import "../App.css";

function Saved() {
  const [memes, setMemes] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("savedMemes");
    if (saved) {
      setMemes(JSON.parse(saved));
    }
  }, []);

  const deleteMeme = (id) => {
    const updated = memes.filter((m) => m.id !== id);
    setMemes(updated);
    localStorage.setItem("savedMemes", JSON.stringify(updated));
  };

  return (
    <>
      <Navbar />

      <main className="page-container">
        <header className="page-header">
          <h2>Your Masterpieces</h2>
          <p>All the brilliant memes you've saved locally.</p>
        </header>

        {memes.length === 0 ? (
          <div className="empty-state">
            <h3>No memes saved yet!</h3>
            <p>Go to templates to create your first meme.</p>
          </div>
        ) : (
          <div className="grid-layout">
            {memes.map((meme) => (
              <div key={meme.id} className="meme-card">
                <div className="card-img-wrapper">
                  <img src={meme.dataUrl} alt="Saved Meme" />
                </div>

                <div className="card-info">
                  <button
                    className="btn btn-secondary"
                    onClick={() => deleteMeme(meme.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}

export default Saved;