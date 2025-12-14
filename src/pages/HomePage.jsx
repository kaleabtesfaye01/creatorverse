import React from "react";
import { useNavigate } from "react-router";
import ShowCreators from "./ShowCreators";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Creator Verse</h1>
      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={() => navigate("/all")}>Show All Creators</button>
        <button onClick={() => navigate("/new")}>Add a Creator</button>
      </div>
    </div>
  );
}
