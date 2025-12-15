import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router";
import { supabase } from "../client";

export default function EditCreator() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    url: "",
    description: "",
    imageURL: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const fetchCreator = useCallback(async () => {
    if (!id) return;

    try {
      const { data, error } = await supabase
        .from("creators")
        .select()
        .eq("id", id)
        .single();

      if (error) throw error;

      // ensure controlled inputs always have strings
      setFormData({
        name: data?.name ?? "",
        url: data?.url ?? "",
        description: data?.description ?? "",
        imageURL: data?.imageURL ?? "",
      });
    } catch (err) {
      console.error("Error fetching creator:", err);
      setError("Failed to load creator details.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchCreator();
  }, [fetchCreator]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const { error } = await supabase
        .from("creators")
        .update({
          name: formData.name,
          url: formData.url,
          description: formData.description,
          imageURL: formData.imageURL || null,
        })
        .eq("id", id);

      if (error) throw error;

      alert("Creator updated successfully!");
      navigate(-1);
    } catch (err) {
      console.error("Error updating creator:", err);
      setError("Failed to update creator. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const displayName = formData.name || "this creator";
  const descriptionCount = formData.description?.length || 0;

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
          <p className="eyebrow subtle">Edit entry</p>
          <h1>Keep {displayName} current.</h1>
          <p className="lede">
            Make quick adjustments when names, links, or creative direction
            evolve. A clean update keeps your CreatorVerse library as polished
            as an Apple showcase page.
          </p>
          <div className="studio-tags">
            <span>Name</span>
            <span>URL</span>
            <span>Description</span>
            <span>Imagery</span>
          </div>
        </div>

        <div className="studio-meta">
          <div>
            <span>Entry status</span>
            <p>{loading ? "Loading…" : "Live"}</p>
          </div>
          <div>
            <span>Description length</span>
            <p>{descriptionCount} chars</p>
          </div>
          <div>
            <span>Fields tracked</span>
            <p>4 of 4</p>
          </div>
        </div>
      </section>

      {loading ? (
        <article aria-busy="true">Loading creator details…</article>
      ) : (
        <section className="studio-layout">
          <article className="studio-card studio-panel">
            <p className="eyebrow">Update checklist</p>
            <h2 style={{ margin: "0 0 0.5rem" }}>Keep the signal strong</h2>
            <p className="page-subtitle" style={{ margin: 0 }}>
              Confirm each field mirrors the creator&apos;s current work and
              tone.
            </p>

            <ul>
              <li>Ensure the name + URL reflect their latest branding.</li>
              <li>Note new series, collaborations, or milestones.</li>
              <li>
                Sharpen the description so it reads like premium editorial copy.
              </li>
              <li>
                Refresh imagery if their avatar or banner changed recently.
              </li>
            </ul>

            <span className="status-pill warning">Live entry</span>
          </article>

          <article className="studio-card form-card">
            <header style={{ marginBottom: "1.25rem" }}>
              <p className="eyebrow">Creator details</p>
              <h2 style={{ margin: 0 }}>Edit information</h2>
            </header>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <label className="field-block">
                  <span className="field-label">Name</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Creator's name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <small>Displayed publicly across the directory.</small>
                </label>

                <label className="field-block">
                  <span className="field-label">Primary URL</span>
                  <input
                    type="url"
                    name="url"
                    placeholder="https://..."
                    value={formData.url}
                    onChange={handleChange}
                    required
                  />
                  <small>Point visitors to their best work.</small>
                </label>
              </div>

              <label className="field-block">
                <span className="field-label">Description</span>
                <textarea
                  name="description"
                  placeholder="Tell us about this creator..."
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
                <small>
                  Use punchy language highlighting format and niche.
                </small>
              </label>

              <label className="field-block">
                <span className="field-label">Image URL</span>
                <input
                  type="url"
                  name="imageURL"
                  placeholder="https://..."
                  value={formData.imageURL}
                  onChange={handleChange}
                />
                <small>Optional hero shot or avatar.</small>
              </label>

              <div className="form-footer">
                <button type="submit" disabled={saving}>
                  {saving ? "Updating…" : "Save updates"}
                </button>

                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="ghost-button"
                  disabled={saving}
                >
                  Cancel
                </button>
              </div>
            </form>
          </article>
        </section>
      )}
    </main>
  );
}
