import { useEffect, useState } from "react";
import Card from "../components/Card/Card";
import "./destinations.css";

import jomsomImg from "../assets/Jomsom.jpg";
import kagbeniImg from "../assets/Kagbeni,Nepal.jpg";
import muktinathImg from "../assets/The_Muktinath_Temple.jpg";
import thorongImg from "../assets/Thorong_La.jpg";

function Destinations() {
  const [destinations, setDestinations] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/destinations")
      .then((res) => res.json())
      .then((data) => setDestinations(data))
      .catch((err) => {
        console.error(err);
        setError("Failed to load");
      });
  }, []);

  if (error)
    return (
      <>
        <section className="hero-header">
          <div className="hero-header-content">
            <h1>Destinations</h1>
            <p>
              Explore major stops along the Jomsom–Muktinath route, with altitude,
              region, and difficulty to help you plan each trekking day.
            </p>
          </div>
        </section>
        <main className="destinations-container">
          <p>{error}</p>
        </main>
      </>
    );

  if (destinations === null)
    return (
      <>
        <section className="hero-header">
          <div className="hero-header-content">
            <h1>Destinations</h1>
            <p>
              Explore major stops along the Jomsom–Muktinath route, with altitude,
              region, and difficulty to help you plan each trekking day.
            </p>
          </div>
        </section>
        <main className="destinations-container">
          <p>Loading...</p>
        </main>
      </>
    );

  const getFallbackImage = (name) => {
    switch (name) {
      case "Jomsom":
        return jomsomImg;
      case "Kagbeni":
        return kagbeniImg;
      case "Muktinath":
        return muktinathImg;
      case "Thorong La Pass":
        return thorongImg;
      default:
        return jomsomImg;
    }
  };

  const getCardImage = (d) => {
    if (d.image) {
      return `http://localhost:5000${d.image}`;
    }
    return getFallbackImage(d.name);
  };

  return (
    <>
      {/* HERO OVER BACKGROUND IMAGE */}
      <section className="hero-header">
        <div className="hero-header-content">
          <h1>Destinations</h1>
          <p>
            Explore major stops along the Jomsom–Muktinath route, with altitude,
            region, and difficulty to help you plan each trekking day.
          </p>
        </div>
      </section>

      <main className="destinations-container">
        <section className="destinations-intro">
          <h2>Key Destinations on the Annapurna Circuit</h2>
          <p>
            Discover the key villages and landmarks that make this classic trek
            unforgettable.
          </p>
        </section>

        <section className="destinations-grid">
          {destinations.map((d) => (
            <Card
              key={d.id}
              title={d.name}
              subtitle={`${d.region} • ${d.altitude} m • ${d.difficulty}`}
              text={d.description}
              image={getCardImage(d)}
            />
          ))}
        </section>
      </main>
    </>
  );
}

export default Destinations;
