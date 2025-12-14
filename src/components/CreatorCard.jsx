import React from "react";

export default function CreatorCard({ creator }) {
  const { name, URL, description, imageURL } = creator;
  return (
    <div className="creator-card">
      <img src={imageURL} alt={`${name}'s avatar`} className="creator-image" />
      <h2 className="creator-name">{name}</h2>
      <p className="creator-description">{description}</p>
      <a
        href={URL}
        className="creator-link"
        target="_blank"
        rel="noopener noreferrer"
      >
        Visit Profile
      </a>
    </div>
  );
}
