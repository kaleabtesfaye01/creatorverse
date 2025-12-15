import React, { useState, useEffect } from "react";
import CreatorCard from "../components/CreatorCard";
import { supabase } from "../client";
import { useNavigate } from "react-router";

export default function ShowCreators() {
  const [creators, setCreators] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchCreators() {
      const { data, error } = await supabase.from("creators").select();
      if (error) {
        console.error("Error fetching creators:", error);
      } else {
        setCreators(data);
      }
    }

    fetchCreators();
  }, []);

  return (
    <div>
      <button onClick={() => navigate(-1)}>Back</button>
      <h1>Creators</h1>
      <div className="creator-list">
        {creators.length > 0 ? (
          creators.map((creator) => (
            <>
              <CreatorCard key={creator.id} creator={creator} />
              <button onClick={() => navigate(`/view/${creator.id}`)}>
                View
              </button>
            </>
          ))
        ) : (
          <p>No creators found.</p>
        )}
      </div>
    </div>
  );
}
