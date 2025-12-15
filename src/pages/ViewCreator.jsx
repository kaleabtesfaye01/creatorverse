import { useState, useEffect } from "react";
import { supabase } from "../client";
import { useParams } from "react-router";
import { useNavigate } from "react-router";

export default function ViewCreator() {
  const { id } = useParams();
  const [creator, setCreator] = useState(null);
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate("/edit/" + creator.id);
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this creator?")) {
      const { error } = await supabase.from("creators").delete().eq("id", id);

      if (error) {
        console.error("Error deleting creator:", error);
      } else {
        navigate(-1);
      }
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  useEffect(() => {
    async function fetchCreator() {
      const { data, error } = await supabase
        .from("creators")
        .select()
        .eq("id", id)
        .single();
      if (error) {
        console.error("Error fetching creator:", error);
      } else {
        setCreator(data);
      }
    }
    fetchCreator();
  }, [id]);

  return (
    <div>
      <button className="back-btn" onClick={handleBack}>
        Back
      </button>
      {creator ? (
        <div>
          {creator.imageURL ? (
            <img
              src={creator.imageURL}
              alt={creator.name}
              className="creator-image"
            />
          ) : (
            <img
              src="https://placehold.co/250"
              alt="Default"
              className="creator-image"
            />
          )}
          <h1>{creator.name}</h1>
          <p>{creator.description}</p>
          <a href={creator.URL} target="_blank" rel="noopener noreferrer">
            Visit Creator's Page
          </a>
          <button className="creator-edit-btn" onClick={handleEdit}>
            Edit
          </button>
          <button className="creator-delete-btn" onClick={handleDelete}>
            Delete
          </button>
        </div>
      ) : (
        <p>Loading creator details...</p>
      )}
    </div>
  );
}
