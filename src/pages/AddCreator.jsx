import { useState } from "react";
import { useNavigate } from "react-router";
import { supabase } from "../client";

export default function AddCreator() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    url: "",
    description: "",
    imageURL: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error: insertError } = await supabase.from("creators").insert([
        {
          name: formData.name,
          url: formData.url,
          description: formData.description,
          imageURL: formData.imageURL || null,
        },
      ]);

      if (insertError) throw insertError;

      alert("Creator added successfully!");
      navigate(-1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container page-stack">
      <section className="studio-hero">
        <div className="studio-hero-copy">
          <button
            onClick={() => navigate(-1)}
            className="link-button"
            type="button"
          >
            ← Back
          </button>
          <p className="eyebrow subtle">New entry</p>
          <h1>Catalog a creator you stand behind.</h1>
          <p className="lede">
            CreatorVerse keeps a minimalist log of the channels you swear by.
            Add the essentials now so you can reference or recommend them later
            without digging through notes.
          </p>
          <div className="studio-tags">
            <span>Name</span>
            <span>Primary link</span>
            <span>Description</span>
            <span>Optional image</span>
          </div>
        </div>

        <div className="studio-meta">
          <div>
            <span>Fields required</span>
            <p>3 of 4</p>
          </div>
          <div>
            <span>Est. time</span>
            <p>&lt; 2 min</p>
          </div>
        </div>
      </section>

      <section className="studio-layout">
        <article className="studio-card studio-panel">
          <p className="eyebrow">What to gather</p>
          <h2 style={{ margin: "0 0 0.5rem" }}>Stay focused on clarity</h2>
          <p className="page-subtitle" style={{ margin: 0 }}>
            Think of this like an Apple Notes sheet dedicated to a single
            creator. Keep the tone editorial and helpful.
          </p>

          <ul>
            <li>
              <strong>Name:</strong> Use their recognized channel name or stage
              alias.
            </li>
            <li>
              <strong>Primary URL:</strong> Send people to their best
              hub—YouTube, Twitch, Substack, etc.
            </li>
            <li>
              <strong>Description:</strong> Mention format, niche, and why they
              matter.
            </li>
            <li>
              <strong>Image:</strong> Optional cover, avatar, or banner art.
            </li>
          </ul>

          <span className="status-pill">Mission: share at least five</span>
        </article>

        <article className="studio-card form-card">
          <header style={{ marginBottom: "1.25rem" }}>
            <p className="eyebrow">Creator details</p>
            <h2 style={{ margin: 0 }}>Add the essentials</h2>
          </header>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <label className="field-block">
                <span className="field-label">Name</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Sofia Alvarado"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <small>Public-facing name for this creator.</small>
              </label>

              <label className="field-block">
                <span className="field-label">Primary URL</span>
                <input
                  type="url"
                  name="url"
                  placeholder="https://creator.xyz"
                  value={formData.url}
                  onChange={handleChange}
                  required
                />
                <small>Link to YouTube, Twitch, TikTok, etc.</small>
              </label>
            </div>

            <label className="field-block">
              <span className="field-label">Description</span>
              <textarea
                name="description"
                placeholder="Who is this creator and what should we know?"
                value={formData.description}
                onChange={handleChange}
                required
              />
              <small>
                Recommended 2–3 sentences about format, topics, or impact.
              </small>
            </label>

            <label className="field-block">
              <span className="field-label">Image URL</span>
              <input
                type="url"
                name="imageURL"
                placeholder="https://images.app/creator-cover"
                value={formData.imageURL}
                onChange={handleChange}
              />
              <small>Optional hero shot, avatar, or banner.</small>
            </label>

            <div className="form-footer">
              <button type="submit" disabled={loading}>
                {loading ? "Adding…" : "Save creator"}
              </button>

              <button
                type="button"
                onClick={() => navigate(-1)}
                className="ghost-button"
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </form>
        </article>
      </section>
    </main>
  );
}
