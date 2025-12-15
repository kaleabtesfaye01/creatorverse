import React, { useState, useEffect } from "react";
import CreatorCard from "../components/CreatorCard";
import { supabase } from "../client";
import { useNavigate } from "react-router";

export default function ShowCreators() {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchCreators() {
      setLoading(true);
      const { data, error } = await supabase.from("creators").select();
      if (error) console.error("Error fetching creators:", error);
      else setCreators(data || []);
      setLoading(false);
    }

    fetchCreators();
  }, []);

  const countLabel = `${creators.length} creator${
    creators.length !== 1 ? "s" : ""
  } saved`;

  return (
    <main className="container page-stack">
      <section className="library-hero">
        <div className="library-copy">
          <button
            className="link-button"
            type="button"
            onClick={() => navigate(-1)}
          >
            ← Back
          </button>
          <p className="eyebrow subtle">Creator library</p>
          <h1>Voices you champion.</h1>
          <p className="lede">
            The CreatorVerse library keeps a calm inventory of every profile
            you&apos;ve curated. Edit, revisit, or highlight a new channel the
            moment inspiration hits.
          </p>
          <div className="library-actions">
            <button onClick={() => navigate("/new")}>Add a creator</button>
            <button className="ghost" onClick={() => navigate("/")}>
              Go to homepage
            </button>
          </div>
        </div>

        <aside className="library-panel">
          <div>
            <span>Currently tracking</span>
            <p>{countLabel}</p>
          </div>
          <div>
            <span>Sync status</span>
            <p>{loading ? "Updating…" : "Up to date"}</p>
          </div>
        </aside>
      </section>

      {loading ? (
        <article aria-busy="true">Loading creators…</article>
      ) : creators.length > 0 ? (
        <section className="library-grid">
          {creators.map((creator) => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </section>
      ) : (
        <article className="empty-board">
          <h3>No creators yet</h3>
          <p>
            Start your roster with the channels and storytellers you think are
            worth everyone’s time.
          </p>
          <div className="library-actions" style={{ justifyContent: "center" }}>
            <button onClick={() => navigate("/new")}>Add your first creator</button>
            <button className="ghost" onClick={() => navigate("/")}>
              Learn more on the homepage
            </button>
          </div>
        </article>
      )}
    </main>
  );
}
