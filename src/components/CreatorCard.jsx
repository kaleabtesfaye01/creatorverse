import React from "react";
import { useNavigate } from "react-router";

export default function CreatorCard({ creator }) {
  const { name, URL, description, imageURL } = creator;
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate("/edit/" + creator.id);
  };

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
      <button className="creator-edit-btn" onClick={handleEdit}>
        Edit
      </button>
    </div>
  );
}
