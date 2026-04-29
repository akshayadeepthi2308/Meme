import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveMeme } from "../utils/storage";

const FONTS = ["Impact", "Georgia", "Courier New", "Trebuchet MS", "Comic Sans MS"];

function Editor() {
  const canvasRef = useRef(null);
  const navigate = useNavigate();

  const [image, setImage] = useState(null);
  const [dragIndex, setDragIndex] = useState(null);
  const [saved, setSaved] = useState(false);

  const [textElements, setTextElements] = useState([
    { text: "TOP TEXT", x: 200, y: 50 },
    { text: "BOTTOM TEXT", x: 200, y: 300 },
  ]);

  const [settings, setSettings] = useState({
    fillColor: "#ffffff",
    strokeColor: "#000000",
    fontSize: 40,
    fontFamily: "Impact",
  });

  useEffect(() => {
    const meme = JSON.parse(sessionStorage.getItem("selectedMeme"));
    if (!meme) { navigate("/templates"); return; }
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.onload = () => setImage(img);
    img.src = meme.url;
  }, []);

  useEffect(() => {
    if (!image) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const width = 460;
    const height = (width / image.width) * image.height;
    canvas.width = width;
    canvas.height = height;
    draw(ctx, width, height);
  }, [image, textElements, settings]);

  const draw = (ctx, width, height) => {
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(image, 0, 0, width, height);
    textElements.forEach((el) => {
      ctx.font = `bold ${settings.fontSize}px ${settings.fontFamily}`;
      ctx.textAlign = "center";
      ctx.lineWidth = Math.max(2, settings.fontSize / 12);
      ctx.strokeStyle = settings.strokeColor;
      ctx.strokeText(el.text.toUpperCase(), el.x, el.y);
      ctx.fillStyle = settings.fillColor;
      ctx.fillText(el.text.toUpperCase(), el.x, el.y);
    });
  };

  const getScaledPos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  const handleMouseDown = (e) => {
    const { x, y } = getScaledPos(e);
    textElements.forEach((el, i) => {
      if (Math.abs(x - el.x) < 130 && Math.abs(y - el.y) < 45) setDragIndex(i);
    });
  };
  const handleMouseMove = (e) => {
    if (dragIndex === null) return;
    const { x, y } = getScaledPos(e);
    const updated = [...textElements];
    updated[dragIndex] = { ...updated[dragIndex], x, y };
    setTextElements(updated);
  };
  const handleMouseUp = () => setDragIndex(null);

  const handleSave = () => {
    const dataUrl = canvasRef.current.toDataURL("image/png");
    saveMeme({ dataUrl, topText: textElements[0].text, bottomText: textElements[1].text });
    setSaved(true);
    setTimeout(() => { setSaved(false); navigate("/saved"); }, 1000);
  };

  const updateText = (i, v) => {
    const u = [...textElements];
    u[i] = { ...u[i], text: v };
    setTextElements(u);
  };

  const sliderPct = `${((settings.fontSize - 16) / 64) * 100}%`;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Outfit:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        html, body, #root {
          height: 100%;
          overflow: hidden;
        }

        :root {
          --bg:       #07101f;
          --nav:      #080f1e;
          --s1:       #0c1628;
          --s2:       #101e35;
          --b1:       rgba(59,130,246,0.12);
          --b2:       rgba(59,130,246,0.24);
          --blue:     #3b82f6;
          --blue-g:   rgba(59,130,246,0.38);
          --blue-s:   rgba(59,130,246,0.1);
          --acc:      #60a5fa;
          --text:     #ddeeff;
          --muted:    rgba(148,185,240,0.5);
        }

        /* ─── ROOT SHELL ─── */
        .shell {
          height: 100vh;
          width: 100vw;
          display: flex;
          flex-direction: column;
          background: var(--bg);
          font-family: 'Outfit', sans-serif;
          color: var(--text);
          overflow: hidden;
          background-image:
            radial-gradient(ellipse 70% 50% at 0% 0%,   rgba(29,78,216,0.14) 0%, transparent 55%),
            radial-gradient(ellipse 55% 60% at 100% 100%, rgba(37,99,235,0.09) 0%, transparent 55%);
        }

        /* ─── NAVBAR ─── */
        .nav {
          flex-shrink: 0;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 36px;
          background: rgba(7,16,31,0.9);
          border-bottom: 1px solid var(--b1);
          backdrop-filter: blur(20px);
          z-index: 100;
        }

        /* Logo – LEFT */
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 9px;
          cursor: pointer;
          user-select: none;
          text-decoration: none;
        }
        .nav-logo-icon {
          font-size: 26px;
          line-height: 1;
          filter: drop-shadow(0 2px 8px rgba(59,130,246,0.55));
        }
        .nav-logo-text {
          font-family: 'Syne', sans-serif;
          font-size: 20px;
          font-weight: 700;
          letter-spacing: -0.3px;
          color: var(--text);
        }
        .nav-logo-text em {
          font-style: normal;
          color: var(--blue);
        }

        /* Templates btn – RIGHT */
        .nav-btn {
          display: flex;
          align-items: center;
          gap: 7px;
          background: var(--s2);
          border: 1px solid var(--b2);
          color: var(--muted);
          font-family: 'Outfit', sans-serif;
          font-size: 13px;
          font-weight: 500;
          padding: 7px 17px;
          border-radius: 9px;
          cursor: pointer;
          transition: all 0.2s;
          letter-spacing: 0.2px;
        }
        .nav-btn:hover {
          color: var(--text);
          border-color: var(--blue);
          background: var(--blue-s);
          box-shadow: 0 0 12px rgba(59,130,246,0.18);
        }
        .nav-btn svg { width: 13px; height: 13px; flex-shrink: 0; }

        /* ─── WORKSPACE (fills remaining height) ─── */
        .workspace {
          flex: 1;
          display: flex;
          overflow: hidden;
          min-height: 0;
        }

        /* ─── CANVAS SIDE ─── */
        .pane-canvas {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 24px 28px;
          overflow: hidden;
          border-right: 1px solid var(--b1);
        }

        .canvas-frame {
          border-radius: 14px;
          overflow: hidden;
          box-shadow:
            0 0 0 1px var(--b2),
            0 20px 60px rgba(0,0,0,0.6),
            0 0 0 5px rgba(59,130,246,0.04);
          transition: box-shadow 0.3s;
          max-width: 100%;
          max-height: calc(100vh - 60px - 80px);
          display: flex;
        }
        .canvas-frame:hover {
          box-shadow:
            0 0 0 1px rgba(59,130,246,0.38),
            0 20px 60px rgba(0,0,0,0.7),
            0 0 55px rgba(59,130,246,0.14);
        }

        canvas {
          display: block;
          max-width: 100%;
          max-height: calc(100vh - 60px - 80px);
          object-fit: contain;
          cursor: grab;
          border-radius: 14px;
        }
        canvas:active { cursor: grabbing; }

        .hint {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 11.5px;
          color: var(--muted);
          letter-spacing: 0.3px;
        }
        .hint-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--blue);
          animation: pulse 2.2s ease-in-out infinite;
          flex-shrink: 0;
        }
        @keyframes pulse {
          0%,100% { opacity: 0.3; transform: scale(0.85); }
          50% { opacity: 1; transform: scale(1.3); box-shadow: 0 0 7px var(--blue); }
        }

        /* ─── CONTROLS SIDE ─── */
        .pane-ctrl {
          width: 300px;
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          overflow-x: hidden;
          padding: 22px 20px;
          gap: 10px;
          scrollbar-width: thin;
          scrollbar-color: var(--b2) transparent;
        }
        .pane-ctrl::-webkit-scrollbar { width: 4px; }
        .pane-ctrl::-webkit-scrollbar-thumb { background: var(--b2); border-radius: 4px; }

        .ctrl-title {
          font-family: 'Syne', sans-serif;
          font-size: 18px;
          font-weight: 700;
          letter-spacing: -0.2px;
          margin-bottom: 2px;
          flex-shrink: 0;
        }

        /* card */
        .card {
          background: var(--s1);
          border: 1px solid var(--b1);
          border-radius: 13px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          transition: border-color 0.2s;
          flex-shrink: 0;
        }
        .card:hover { border-color: var(--b2); }

        .card-tag {
          font-size: 9.5px;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: rgba(96,165,250,0.5);
        }

        /* field */
        .field { display: flex; flex-direction: column; gap: 5px; }
        .lbl {
          font-size: 11px;
          font-weight: 500;
          color: var(--muted);
          letter-spacing: 0.3px;
        }

        .inp {
          background: var(--s2);
          border: 1px solid var(--b1);
          border-radius: 8px;
          color: var(--text);
          font-family: 'Outfit', sans-serif;
          font-size: 13.5px;
          font-weight: 500;
          padding: 9px 12px;
          outline: none;
          transition: all 0.2s;
          width: 100%;
        }
        .inp::placeholder { color: rgba(148,185,240,0.18); }
        .inp:focus {
          border-color: var(--blue);
          background: rgba(59,130,246,0.07);
          box-shadow: 0 0 0 3px rgba(59,130,246,0.13);
        }

        hr.div {
          border: none;
          border-top: 1px solid var(--b1);
        }

        /* color row */
        .clr-row { display: flex; gap: 8px; }
        .clr-cell { flex: 1; display: flex; flex-direction: column; gap: 5px; }
        .clr-btn {
          display: flex;
          align-items: center;
          gap: 7px;
          background: var(--s2);
          border: 1px solid var(--b1);
          border-radius: 8px;
          padding: 8px 10px;
          cursor: pointer;
          position: relative;
          transition: all 0.2s;
          width: 100%;
          overflow: hidden;
        }
        .clr-btn:hover { border-color: var(--blue); background: var(--blue-s); }
        .swatch {
          width: 18px; height: 18px;
          border-radius: 4px;
          border: 1.5px solid rgba(255,255,255,0.14);
          flex-shrink: 0;
        }
        .hex {
          font-size: 10.5px;
          font-family: 'Courier New', monospace;
          color: var(--muted);
          text-transform: uppercase;
        }
        input[type="color"] {
          position: absolute;
          inset: 0;
          opacity: 0;
          cursor: pointer;
          width: 100%;
          height: 100%;
          border: none;
          padding: 0;
        }

        /* select */
        .sel {
          background: var(--s2);
          border: 1px solid var(--b1);
          border-radius: 8px;
          color: var(--text);
          font-family: 'Outfit', sans-serif;
          font-size: 13.5px;
          padding: 9px 32px 9px 12px;
          outline: none;
          cursor: pointer;
          transition: all 0.2s;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' fill='none'%3E%3Cpath d='M1 1l4 4 4-4' stroke='rgba(96,165,250,0.5)' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 11px center;
          width: 100%;
        }
        .sel:focus {
          border-color: var(--blue);
          box-shadow: 0 0 0 3px rgba(59,130,246,0.13);
        }
        .sel option { background: #0c1628; }

        /* slider */
        .sl-row { display: flex; align-items: center; gap: 10px; }
        .sl-val {
          font-size: 12px;
          font-weight: 600;
          color: var(--acc);
          min-width: 36px;
          text-align: right;
          font-variant-numeric: tabular-nums;
        }
        input[type="range"] {
          -webkit-appearance: none;
          flex: 1;
          height: 3px;
          border-radius: 2px;
          outline: none;
          cursor: pointer;
          background: var(--s2);
          background-image: linear-gradient(
            to right,
            var(--blue) 0%,
            var(--acc) var(--p, 50%),
            var(--s2) var(--p, 50%)
          );
        }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 15px; height: 15px;
          border-radius: 50%;
          background: #fff;
          border: 2.5px solid var(--blue);
          box-shadow: 0 0 8px var(--blue-g);
          cursor: pointer;
          transition: transform 0.15s, box-shadow 0.15s;
        }
        input[type="range"]::-webkit-slider-thumb:hover {
          transform: scale(1.25);
          box-shadow: 0 0 14px var(--blue-g);
        }

        /* save */
        .save-btn {
          width: 100%;
          padding: 13px;
          border: none;
          border-radius: 11px;
          font-family: 'Syne', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 1.5px;
          cursor: pointer;
          transition: all 0.25s;
          background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 55%, #3b82f6 100%);
          color: #fff;
          box-shadow: 0 4px 20px rgba(37,99,235,0.45);
          position: relative;
          overflow: hidden;
          flex-shrink: 0;
        }
        .save-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.07) 0%, transparent 70%);
          pointer-events: none;
        }
        .save-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(37,99,235,0.6);
        }
        .save-btn:active { transform: translateY(0); }
        .save-btn.done {
          background: linear-gradient(135deg, #065f46, #059669);
          box-shadow: 0 4px 20px rgba(5,150,105,0.45);
        }
      `}</style>

      <div className="shell">

        {/* ── NAVBAR ── */}
        <nav className="nav">
          {/* Logo LEFT */}
          <div className="nav-logo" onClick={() => navigate("/")}>
            <span className="nav-logo-icon">🎭</span>
            <span className="nav-logo-text">Meme <em>Gen</em></span>
          </div>

          {/* Templates RIGHT */}
          <button className="nav-btn" onClick={() => navigate("/templates")}>
            <svg viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="1" y="1" width="4.5" height="4.5" rx="1.2" stroke="currentColor" strokeWidth="1.4"/>
              <rect x="7.5" y="1" width="4.5" height="4.5" rx="1.2" stroke="currentColor" strokeWidth="1.4"/>
              <rect x="1" y="7.5" width="4.5" height="4.5" rx="1.2" stroke="currentColor" strokeWidth="1.4"/>
              <rect x="7.5" y="7.5" width="4.5" height="4.5" rx="1.2" stroke="currentColor" strokeWidth="1.4"/>
            </svg>
            Templates
          </button>
        </nav>

        {/* ── WORKSPACE ── */}
        <div className="workspace">

          {/* LEFT – Canvas */}
          <div className="pane-canvas">
            <div className="canvas-frame">
              <canvas
                ref={canvasRef}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
              />
            </div>
            <p className="hint">
              <span className="hint-dot" />
              Drag text on the image to reposition
            </p>
          </div>

          {/* RIGHT – Controls */}
          <aside className="pane-ctrl">
            <div className="ctrl-title">Edit Meme</div>

            {/* Text */}
            <div className="card">
              <span className="card-tag">Text Layers</span>

              <div className="field">
                <span className="lbl">Top text</span>
                <input
                  className="inp"
                  value={textElements[0].text}
                  onChange={(e) => updateText(0, e.target.value)}
                  placeholder="TOP TEXT"
                />
              </div>

              <hr className="div" />

              <div className="field">
                <span className="lbl">Bottom text</span>
                <input
                  className="inp"
                  value={textElements[1].text}
                  onChange={(e) => updateText(1, e.target.value)}
                  placeholder="BOTTOM TEXT"
                />
              </div>
            </div>

            {/* Style */}
            <div className="card">
              <span className="card-tag">Typography & Color</span>

              <div className="clr-row">
                <div className="clr-cell">
                  <span className="lbl">Fill color</span>
                  <div className="clr-btn">
                    <div className="swatch" style={{ background: settings.fillColor }} />
                    <span className="hex">{settings.fillColor}</span>
                    <input
                      type="color"
                      value={settings.fillColor}
                      onChange={(e) => setSettings({ ...settings, fillColor: e.target.value })}
                    />
                  </div>
                </div>
                <div className="clr-cell">
                  <span className="lbl">Outline</span>
                  <div className="clr-btn">
                    <div className="swatch" style={{ background: settings.strokeColor }} />
                    <span className="hex">{settings.strokeColor}</span>
                    <input
                      type="color"
                      value={settings.strokeColor}
                      onChange={(e) => setSettings({ ...settings, strokeColor: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <hr className="div" />

              <div className="field">
                <span className="lbl">Font family</span>
                <select
                  className="sel"
                  value={settings.fontFamily}
                  onChange={(e) => setSettings({ ...settings, fontFamily: e.target.value })}
                >
                  {FONTS.map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>

              <div className="field">
                <span className="lbl">Font size</span>
                <div className="sl-row">
                  <input
                    type="range"
                    min="16"
                    max="80"
                    value={settings.fontSize}
                    style={{ "--p": sliderPct }}
                    onChange={(e) => setSettings({ ...settings, fontSize: Number(e.target.value) })}
                  />
                  <span className="sl-val">{settings.fontSize}px</span>
                </div>
              </div>
            </div>

            {/* Save */}
            <button
              className={`save-btn${saved ? " done" : ""}`}
              onClick={handleSave}
            >
              {saved ? "✓  Saved!" : "💾  Save Meme"}
            </button>
          </aside>
        </div>

      </div>
    </>
  );
}

export default Editor;