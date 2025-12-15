import React, { useState, useEffect } from "react";
import { supabase } from "../client";
import { useParams } from "react-router";

export default function ViewCreator() {
  const { id } = useParams();
  const [creator, setCreator] = useState(null);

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
      {creator ? ( // Render creator details if available
        <div>
          <img src={creator.imageURL} alt={creator.name} />{" "}
          <h1>{creator.name}</h1>
          <p>{creator.description}</p>
          <a href={creator.URL} target="_blank" rel="noopener noreferrer">
            {" "}
            Visit Creator's Page
          </a>
        </div>
      ) : (
        <p>Loading creator details...</p>
      )}
    </div>
  );
}
