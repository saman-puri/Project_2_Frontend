import { useEffect, useState } from "react";
import "./Admin.css";

function Admin() {
  const [adminInfo, setAdminInfo] = useState(null);
  const [destinations, setDestinations] = useState([]);
  const [form, setForm] = useState({
    name: "",
    altitude: "",
    region: "",
    difficulty: "",
    description: "",
    image: null,
  });
  const [messages, setMessages] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({
    username: "",
    password: "",
  });

  // Gallery state
  const [gallery, setGallery] = useState([]);
  const [galleryForm, setGalleryForm] = useState({
    src: "",
    title: "",
    caption: "",
  });

  // Tips state
  const [tips, setTips] = useState([]);
  const [tipsForm, setTipsForm] = useState({ title: "", text: "" });

  useEffect(() => {
    fetch("http://localhost:5000/api/admin")
      .then((res) => res.json())
      .then((data) => setAdminInfo(data))
      .catch((err) => console.error(err));

    fetch("http://localhost:5000/api/destinations")
      .then((res) => res.json())
      .then((data) => setDestinations(data))
      .catch((err) => console.error(err));

    fetch("http://localhost:5000/api/contact")
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch((err) => console.error(err));

    // fetch gallery
    fetch("http://localhost:5000/api/gallery")
      .then((res) => res.json())
      .then((data) => setGallery(data))
      .catch((err) => console.error(err));

    // fetch tips
    fetch("http://localhost:5000/api/tips")
      .then((res) => res.json())
      .then((data) => setTips(data))
      .catch((err) => console.error(err));
  }, []);

  if (!adminInfo) {
    return (
      <main className="admin-page">
        <p>Loading admin data...</p>
      </main>
    );
  }

  return (
    <main className="admin-page">
      <h1>Admin Dashboard</h1>
      <p>{adminInfo.message}</p>
      <div className="admin-stats">
        <p>Total gallery images: {adminInfo.stats.totalGalleryImages}</p>
        <p>Total destinations: {destinations.length}</p>
      </div>

      <h2>Admin Login</h2>
      {!isLoggedIn && (
        <form
          onSubmit={(e) => {
            e.preventDefault();

            fetch("http://localhost:5000/api/auth/login", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                username: loginForm.username,
                password: loginForm.password,
              }),
            })
              .then((res) => {
                if (!res.ok) throw new Error("Login failed");
                return res.json();
              })
              .then(() => {
                setIsLoggedIn(true);
              })
              .catch(() => {
                alert("Wrong username or password");
              });
          }}
        >
          <input
            placeholder="Username"
            value={loginForm.username}
            onChange={(e) =>
              setLoginForm({ ...loginForm, username: e.target.value })
            }
          />
          <input
            placeholder="Password"
            type="password"
            value={loginForm.password}
            onChange={(e) =>
              setLoginForm({ ...loginForm, password: e.target.value })
            }
          />
          <button type="submit">Log in</button>
        </form>
      )}

      {isLoggedIn && (
        <div style={{ marginBottom: "1rem" }}>
          <p>You are logged in as admin.</p>
          <button
            onClick={() => {
              setIsLoggedIn(false);
              setLoginForm({ username: "", password: "" });
            }}
          >
            Log out
          </button>
        </div>
      )}

      {isLoggedIn && (
        <>
          {/* DESTINATIONS CRUD */}
          <h2>Add Destination</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData();
              fd.append("name", form.name);
              fd.append("altitude", form.altitude);
              fd.append("region", form.region);
              fd.append("difficulty", form.difficulty);
              fd.append("description", form.description);
              if (form.image) {
                fd.append("image", form.image);
              }

              fetch("http://localhost:5000/api/destinations", {
                method: "POST",
                body: fd,
              })
                .then((res) => res.json())
                .then((newDest) => {
                  setDestinations((prev) => [...prev, newDest]);
                  setForm({
                    name: "",
                    altitude: "",
                    region: "",
                    difficulty: "",
                    description: "",
                    image: null,
                  });
                })
                .catch((err) => console.error(err));
            }}
          >
            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />
            <input
              placeholder="Altitude"
              value={form.altitude}
              onChange={(e) =>
                setForm({ ...form, altitude: e.target.value })
              }
            />
            <input
              placeholder="Region"
              value={form.region}
              onChange={(e) =>
                setForm({ ...form, region: e.target.value })
              }
            />
            <input
              placeholder="Difficulty"
              value={form.difficulty}
              onChange={(e) =>
                setForm({ ...form, difficulty: e.target.value })
              }
            />
            <input
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setForm({ ...form, image: e.target.files[0] })
              }
            />
            <button type="submit">Add</button>
          </form>

          <h2>Destinations (Admin)</h2>
          <ul>
            {destinations.map((d) => (
              <li key={d.id}>
                {d.name} ({d.altitude} m)
                <button
                  onClick={() => {
                    fetch(
                      `http://localhost:5000/api/destinations/${d.id}`,
                      { method: "DELETE" }
                    )
                      .then((res) => res.json())
                      .then(() => {
                        setDestinations((prev) =>
                          prev.filter((dest) => dest.id !== d.id)
                        );
                      })
                      .catch((err) => console.error(err));
                  }}
                  style={{ marginLeft: "0.5rem" }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>

          {/* GALLERY CRUD */}
          <h2>Gallery (Admin)</h2>

          <h3>Add Gallery Image</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetch("http://localhost:5000/api/gallery", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  src: galleryForm.src,
                  title: galleryForm.title,
                  caption: galleryForm.caption,
                }),
              })
                .then((res) => res.json())
                .then((newImg) => {
                  setGallery((prev) => [newImg, ...prev]);
                  setGalleryForm({ src: "", title: "", caption: "" });
                })
                .catch((err) => console.error(err));
            }}
          >
            <input
              placeholder="Image URL"
              value={galleryForm.src}
              onChange={(e) =>
                setGalleryForm({ ...galleryForm, src: e.target.value })
              }
            />
            <input
              placeholder="Title"
              value={galleryForm.title}
              onChange={(e) =>
                setGalleryForm({ ...galleryForm, title: e.target.value })
              }
            />
            <input
              placeholder="Caption"
              value={galleryForm.caption}
              onChange={(e) =>
                setGalleryForm({ ...galleryForm, caption: e.target.value })
              }
            />
            <button type="submit">Add Image</button>
          </form>

          <h3>Gallery Images</h3>
          <ul>
            {gallery.map((img) => (
              <li key={img.id}>
                {img.title} – {img.caption}
                <button
                  onClick={() => {
                    fetch(
                      `http://localhost:5000/api/gallery/${img.id}`,
                      { method: "DELETE" }
                    )
                      .then((res) => res.json())
                      .then(() => {
                        setGallery((prev) =>
                          prev.filter((g) => g.id !== img.id)
                        );
                      })
                      .catch((err) => console.error(err));
                  }}
                  style={{ marginLeft: "0.5rem" }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>

          {/* TIPS CRUD */}
          <h2>Tips (Admin)</h2>

          <h3>Add Tip</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetch("http://localhost:5000/api/tips", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  title: tipsForm.title,
                  text: tipsForm.text,
                }),
              })
                .then((res) => res.json())
                .then((newTip) => {
                  setTips((prev) => [newTip, ...prev]);
                  setTipsForm({ title: "", text: "" });
                })
                .catch((err) => console.error(err));
            }}
          >
            <input
              placeholder="Title"
              value={tipsForm.title}
              onChange={(e) =>
                setTipsForm({ ...tipsForm, title: e.target.value })
              }
            />
            <input
              placeholder="Text"
              value={tipsForm.text}
              onChange={(e) =>
                setTipsForm({ ...tipsForm, text: e.target.value })
              }
            />
            <button type="submit">Add Tip</button>
          </form>

          <h3>Tips List</h3>
          <ul>
            {tips.map((tip) => (
              <li key={tip.id}>
                <strong>{tip.title}</strong>: {tip.text}
                <button
                  onClick={() => {
                    fetch(`http://localhost:5000/api/tips/${tip.id}`, {
                      method: "DELETE",
                    })
                      .then((res) => res.json())
                      .then(() => {
                        setTips((prev) =>
                          prev.filter((t) => t.id !== tip.id)
                        );
                      })
                      .catch((err) => console.error(err));
                  }}
                  style={{ marginLeft: "0.5rem" }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>

          {/* CONTACT MESSAGES */}
          <h2>Contact Messages</h2>
          <ul>
            {messages.map((msg) => (
              <li key={msg.id}>
                <strong>{msg.name}</strong> ({msg.email}): {msg.message}
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}

export default Admin;
