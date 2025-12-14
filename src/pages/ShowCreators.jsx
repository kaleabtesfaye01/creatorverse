import React from "react";
import CreatorCard from "../components/CreatorCard";

export default function ShowCreators() {
  return (
    <div>
      <h1>Content Creators</h1>
      {/* This component will eventually display a list of content creators */}
      <CreatorCard
        name="John Doe"
        URL="https://example.com/johndoe"
        description="A popular content creator"
        imageURL="https://placehold.co/150"
      />
      <CreatorCard
        name="Jane Smith"
        URL="https://example.com/janesmith"
        description="An emerging content creator"
        imageURL="https://placehold.co/150"
      />
      <CreatorCard
        name="Alice Johnson"
        URL="https://example.com/alicejohnson"
        description="A tech content creator"
        imageURL="https://placehold.co/150"
      />
      <CreatorCard
        name="Bob Brown"
        URL="https://example.com/bobbrown"
        description="A lifestyle content creator"
        imageURL="https://placehold.co/150"
      />
    </div>
  );
}
