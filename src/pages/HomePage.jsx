import React from "react";
import { useNavigate } from "react-router";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <main className="container">
      <section className="home-hero">
        <article className="hero-card">
          <p className="eyebrow subtle">CreatorVerse</p>
          <h1 className="hero-title">Keep the creators you trust within reach.</h1>
          <p className="hero-lede">
            Collect the channels, streams, and storytellers you recommend without
            second guessing. CreatorVerse lets you capture names, links,
            descriptions, and imagery so your list is always ready to share.
          </p>

          <ul className="hero-points">
            <li>Document at least five standout creators.</li>
            <li>Include their primary URL and a short description.</li>
            <li>Drop an optional hero image when you have one.</li>
          </ul>

          <div className="hero-actions">
            <button onClick={() => navigate("/all")}>View creators</button>
            <button onClick={() => navigate("/new")} className="ghost">
              Add a creator
            </button>
          </div>
        </article>
      </section>
    </main>
  );
}
