import { useState, useEffect } from "react";
import { supabase } from "../client";
import { useParams } from "react-router";
import { useNavigate } from "react-router";

const formatHost = (url) => {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    return host;
  } catch {
    return url;
  }
};

export default function ViewCreator() {
  const { id } = useParams();
  const [creator, setCreator] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleEdit = () => navigate("/edit/" + creator.id);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this creator?"))
      return;

    const { error } = await supabase.from("creators").delete().eq("id", id);

    if (error) {
      console.error("Error deleting creator:", error);
      alert("Failed to delete creator. Please try again.");
      return;
    }

    alert("Creator deleted successfully!");
    navigate("/all");
  };

  useEffect(() => {
    async function fetchCreator() {
      setLoading(true);
      const { data, error } = await supabase
        .from("creators")
        .select()
        .eq("id", id)
        .single();

      if (error) console.error("Error fetching creator:", error);
      else setCreator(data);

      setLoading(false);
    }
    fetchCreator();
  }, [id]);

  const image = creator?.image_url || creator?.imageURL;

  return (
    <main className="container page-stack">
      <header className="detail-header">
        <button onClick={() => navigate(-1)} className="link-button">
          ← Back
        </button>
      </header>

      {loading ? (
        <article aria-busy="true">Loading creator details…</article>
      ) : creator ? (
        <article className="detail">
          <img
            src={
              image ||
              "https://placehold.co/1100x600/e5e5ea/636366?text=Creator+Image"
            }
            alt={creator.name}
            className="detail-image"
          />

          <hgroup>
            <h1 className="page-title">{creator.name}</h1>
            <p className="page-subtitle">{creator.description}</p>
          </hgroup>

          <div className="detail-meta">
            {creator.url && (
              <a
                href={creator.url}
                target="_blank"
                rel="noopener noreferrer"
                className="detail-link"
              >
                {formatHost(creator.url)} ↗
              </a>
            )}
            <span className="status-pill">Creator profile</span>
          </div>

          <div className="btn-row">
            <a
              href={creator.url}
              target="_blank"
              rel="noopener noreferrer"
              role="button"
            >
              Open profile
            </a>

            <button onClick={handleEdit} className="ghost-button">
              Edit details
            </button>

            <button onClick={handleDelete} className="danger">
              Remove creator
            </button>
          </div>
        </article>
      ) : (
        <article className="empty-board">
          <h3>Creator not found</h3>
          <p>
            The creator you&apos;re looking for may have been removed. Head back
            to the library and pick another profile to view.
          </p>
          <div className="library-actions" style={{ justifyContent: "center" }}>
            <button onClick={() => navigate("/all")}>View all creators</button>
            <button className="ghost" onClick={() => navigate("/")}>
              Return home
            </button>
          </div>
        </article>
      )}
    </main>
  );
}
