import { useEffect, useState } from "react";
import "./Gallery.css";

function Gallery() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/gallery")
      .then(res => res.json())
      .then(data => setImages(data))
      .catch(err => console.error(err));
  }, []);


  return (
    <>
      {/* HERO OVER BACKGROUND IMAGE */}
      <section className="hero-header">
        <div className="hero-header-content">
          <h1>Photo Gallery</h1>
          <p>
            Explore the breathtaking beauty of the Annapurna Circuit and
            surrounding mountains.
          </p>
        </div>
      </section>

      {/* Main Container with white background */}
      <main className="container">
        {/* Gallery Grid */}
        <section className="gallery-grid">
          {images.map((img, i) => (
            <article key={i} className="gallery-item">
              <img
                src={img.src}
                alt={img.alt || img.title}
                className="gallery-image"
                loading="lazy"
              />
              <div className="gallery-overlay">
                <h3 className="gallery-title">{img.title}</h3>
                <p className="gallery-caption">{img.caption}</p>
              </div>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}

export default Gallery;
