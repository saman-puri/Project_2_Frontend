import { useEffect, useState } from "react";
import Card from "../components/Card/Card";
import "./Tips.css";

function Tips() {
  const [tips, setTips] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/tips")
      .then((res) => res.json())
      .then((data) => setTips(data))
      .catch((err) => console.error("Error loading tips:", err));
  }, []);

  return (
    <>
      <section className="hero-header">
        <div className="hero-header-content">
          <h1>Essential Trekking Tips</h1>
          <p>
            Prepare for your trek with these curated tips to ensure both a safe
            and unforgettable adventure.
          </p>
        </div>
      </section>

      <main className="tips-main">
        <div className="tips-container">
          <div className="tips-card-grid">
            {tips.map((tip) => (
              <Card key={tip.id} title={tip.title} text={tip.text} />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}

export default Tips;
