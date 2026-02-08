import { useState } from "react";
import "./index.css";

export default function App() {
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  // Read from ENV
  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

  async function generateContent() {
    if (!description) {
      alert("Please enter description");
      return;
    }

    if (!API_KEY) {
      alert("Gemini API key missing in .env file");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const res = await fetch(
         `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${
        API_KEY
        }`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Create Instagram content for:

"${description}"

Give:
1. Catchy Title
2. Caption / Description
3. 15 Trending Hashtags`,
                  },
                ],
              },
            ],
          }),
        }
      );

      const data = await res.json();

      const text =
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No output generated.";

      setResult(text);
    } catch (err) {
      console.error(err);
      alert("Error generating content");
    }

    setLoading(false);
  }

  return (
    <div className="container">
      <h1>Insta Keywords Generator</h1>

      <textarea
        placeholder="Describe your reel or post..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={generateContent}>
        {loading ? "Generating..." : "Generate"}
      </button>

      {result && (
        <div className="output">
          <h2>✨ Result</h2>
          <pre>{result}</pre>
        </div>
      )}
    </div>
  );
}
