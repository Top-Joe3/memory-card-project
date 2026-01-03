import { useState, useEffect } from "react";
import "./App.css";
import { DisplayImages } from "./componentFile";

function App() {
  const [data, setData] = useState(null);
  const [level, setLevel] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          "https://api.giphy.com/v1/gifs/search?api_key=dhGLBM8UJlGcCHHZHIIODyD0HFv0aFNf&q=dog&limit=81&offset=0&rating=r&lang=en&bundle=messaging_non_clips"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch GIFs");
        }
        const apiData = await response.json();
        setData(apiData);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return (
    <>
      {loading && <p className="loading">Loading GIFs…</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <DisplayImages gifObj={data} level={level} setLevel={setLevel} />
      )}
    </>
  );
}

export default App;
