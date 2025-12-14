import React, { useState, useEffect } from "react";
import CreatorCard from "../components/CreatorCard";
import { supabase } from "../client";

export default function ShowCreators() {
  const [creators, setCreators] = useState([]);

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
      <h1>Creators</h1>
      <div className="creator-list">
        {creators.length > 0 ? (
          creators.map((creator) => (
            <CreatorCard key={creator.id} creator={creator} />
          ))
        ) : (
          <p>No creators found.</p>
        )}
      </div>
    </div>
  );
}
