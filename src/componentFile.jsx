import { useState, useEffect } from "react";
import "./componentStyle.css";
function DisplayImages({ gifObj, level, setLevel }) {
  const start = (level - 1) * 10;
  const end = start + 9;
  const [imageList, setImageList] = useState([]);
  const [clickedImages, setClickedImages] = useState([]);
  const [score, setScore] = useState(0);
  const [gameStatus, setGameStatus] = useState("playing");

  useEffect(() => {
    if (gifObj) {
      setImageList(gifObj.data.slice(start, end));
    }
  }, [gifObj, start, end]);

  function handleClick(imageId) {
    if (start >= 81) {
      setGameStatus("end");
    }
    if (clickedImages.includes(imageId)) {
      setGameStatus("gameover");
    }
    if (clickedImages.length === 8) {
      setGameStatus("success");
    }
    setClickedImages((prev) => [...prev, imageId]);
    setScore((prev) => prev + 1);

    const shuffled = [...imageList];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    setImageList(shuffled);
  }
  useEffect(() => {
    if (gameStatus === "success") {
      const timer = setTimeout(() => {
        setLevel((prev) => prev + 1);
        setScore(0);
        setClickedImages([]);
        setGameStatus("playing");
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [gameStatus]);
  function restartLevel() {
    setClickedImages([]);
    setScore(0);
    setGameStatus("playing");
  }
  function restartGame() {
    setLevel(1);
    setScore(0);
    setClickedImages([]);
    setGameStatus("playing");
  }

  return (
    <>
      <header>
        <p className="heroName">debbieTheDogLover</p>
        <div>
          <p>
            Best Score: <span>{score}</span>
          </p>
          <p>
            Level: <span>{level}</span>
          </p>
        </div>
      </header>
      <p className="instruction">Try not to click same gif twice!!!</p>
      <main>
        {imageList.map((item) => (
          <div key={item.id} className="card">
            <img
              src={item.images.fixed_height.url}
              alt=""
              onClick={() => handleClick(item.id)}
            />
            <span>{item.title}</span>
          </div>
        ))}
        {gameStatus === "success" && (
          <div className="success">
            <h1 className="levelUp">LEVEL UP</h1>
          </div>
        )}
        {gameStatus === "gameover" && (
          <div className="gameover">
            <h1>Game Over</h1>
            <span>Level: {level}</span>
            <span>Score: {score}</span>
            <button onClick={restartLevel}>Try Again</button>
          </div>
        )}
        {gameStatus === "end" && (
          <div className="end">
            <h1 className="endHeading">You have reach the end of the game</h1>
            <button className="endButton" onClick={restartGame}>
              Restart Level 1
            </button>
          </div>
        )}
      </main>

      <footer>
        A webCraft.dev creation|ackumeyjoseph1@gmail.com|"Powered By GIPHY"
      </footer>
    </>
  );
}

export { DisplayImages };
