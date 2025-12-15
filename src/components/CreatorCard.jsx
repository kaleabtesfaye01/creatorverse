import React from "react";
import { useNavigate } from "react-router";

const truncate = (value = "", limit = 130) =>
  value.length > limit ? `${value.substring(0, limit)}…` : value;

const formatHost = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

export default function CreatorCard({ creator }) {
  const navigate = useNavigate();

  const name = creator?.name ?? "Untitled";
  const url = creator?.url ?? "";
  const description = creator?.description ?? "";
  const image = creator?.image_url || creator?.imageURL || "";
  const host = url ? formatHost(url) : null;

  const visitProfile = () => {
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <article className="creator-card">
      <div className="creator-thumb" onClick={() => navigate("/creator/" + creator.id)}>
        <img
          src={
            image ||
            "https://placehold.co/900x500/f2f2f4/9e9ea7?text=Creator+Preview"
          }
          alt={name}
          loading="lazy"
        />
        <span className="creator-thumb-label">View profile</span>
      </div>

      <div className="creator-content">
        <header className="creator-header">
          <p className="eyebrow subtle">Creator</p>
          <h3>{name}</h3>
          {host && <span className="creator-host">{host}</span>}
        </header>

        <p className="creator-description">{truncate(description)}</p>
      </div>

      <footer className="creator-actions">
        <button className="ghost-button" onClick={() => navigate("/edit/" + creator.id)}>
          Edit
        </button>
        <a
          className="creator-visit"
          href={url || undefined}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={!url}
          onClick={(e) => {
            if (!url) e.preventDefault();
          }}
        >
          Visit profile ↗
        </a>
      </footer>
    </article>
  );
}
