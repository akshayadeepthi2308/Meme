import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import Templates from "./components/Templates";
import Saved from "./components/Saved";
import Editor from "./components/Editor";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Templates */}
        <Route path="/templates" element={<Templates />} />

        {/* Saved Memes */}
        <Route path="/saved" element={<Saved />} />

        {/* Optional: 404 Page */}
        <Route path="*" element={<h1>Page Not Found</h1>} />

        <Route path="/editor" element={<Editor />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;