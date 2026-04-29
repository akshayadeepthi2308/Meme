import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../App.css";

function Templates() {
  const [search, setSearch] = useState("");
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then((res) => res.json())
      .then((data) => {
        setTemplates(data.data.memes);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const selectMeme = (meme) => {
    sessionStorage.setItem("selectedMeme", JSON.stringify(meme));
    navigate("/editor");
  };

  return (
    <>
      <Navbar />

      <main className="page-container">
        <header className="page-header">
          <h1>Select a Template</h1>
          <p>Choose from the most popular meme templates on the internet.</p>

          <div className="search-container">
            <input
              type="text"
              placeholder="Search templates..."
              className="input-field"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </header>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid-layout">
            {templates
              .filter((t) =>
                t.name.toLowerCase().includes(search.toLowerCase())
              )
              .map((template) => (
                <div
                  key={template.id}
                  className="meme-card"
                  onClick={() => selectMeme(template)}
                >
                  <div className="card-img-wrapper">
                    <img src={template.url} alt={template.name} />

                    <div className="card-overlay">
                      <button className="btn btn-primary">
                        Edit Meme
                      </button>
                    </div>
                  </div>

                  <div className="card-info">
                    <p>{template.name}</p>
                  </div>
                </div>
              ))}
          </div>
        )}
      </main>
    </>
  );
}

export default Templates;