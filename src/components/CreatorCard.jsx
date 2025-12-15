import React from "react";
import { useNavigate } from "react-router";

export default function CreatorCard({ creator }) {
  const { name, url, description, imageURL } = creator;
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate("/edit/" + creator.id);
  };

  return (
    <div className="creator-card">
      {imageURL ? (
        <img src={imageURL} alt={name} className="creator-image" />
      ) : (
        <img
          src="https://placehold.co/150"
          alt="Default"
          className="creator-image"
        />
      )}
      <h2 className="creator-name">{name}</h2>
      <p className="creator-description">{description}</p>
      <a
        href={url}
        className="creator-link"
        target="_blank"
        rel="noopener noreferrer"
      >
        Visit Profile
      </a>
      <button className="creator-edit-btn" onClick={handleEdit}>
        Edit
      </button>
    </div>
  );
}
