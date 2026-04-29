// Save meme
export function saveMeme(memeData) {
  const savedMemes = getMemes();

  const newMeme = {
    ...memeData,
    id: "meme_" + Date.now(),
    createdAt: new Date().toISOString(),
  };

  savedMemes.unshift(newMeme);
  localStorage.setItem("savedMemes", JSON.stringify(savedMemes));
}

// Get memes
export function getMemes() {
  const data = localStorage.getItem("savedMemes");
  return data ? JSON.parse(data) : [];
}

// Delete meme
export function deleteMeme(id) {
  const updated = getMemes().filter((m) => m.id !== id);
  localStorage.setItem("savedMemes", JSON.stringify(updated));
}