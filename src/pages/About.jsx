import { useState } from "react";
import "./About.css";

function About() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("");

    fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then(() => {
        setStatus("Message sent!");
        setForm({ name: "", email: "", message: "" });
      })
      .catch(() => setStatus("Error sending message"));
  };

  return (
    <>
      {/* HERO OVER BACKGROUND IMAGE */}
      <section className="hero-header">
        <div className="hero-header-content">
          <h1>About Me</h1>
          <p>
            Hi! I'm the creator of this travel blog. I love adventure, hiking,
            and exploring new cultures.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="about-container">
        <section className="about-content">
          <h2>My Journey</h2>
          <p>
            My goal is to share my journey along the Thorong La Pass and inspire
            you to embark on your own adventure!
          </p>
          <p>
            Whether you're an experienced trekker or a first-time adventurer,
            I believe the mountains have something special to teach us all. Through
            this blog, I document my experiences, share practical tips, and celebrate
            the incredible landscapes and cultures of the Himalayas.
          </p>
          <p>
            I hope my stories inspire you to push your boundaries, embrace the
            challenges, and discover the profound beauty of high-altitude trekking.
            Let's explore together!
          </p>
        </section>

        {/* Contact form on the About page */}
        <section className="about-contact">
          <h2>Contact Me</h2>
          <form onSubmit={handleSubmit}>
            <input
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <textarea
              placeholder="Your Message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button type="submit">Send</button>
          </form>
          {status && <p>{status}</p>}
        </section>
      </main>
    </>
  );
}

export default About;
