"use client";

export default function StorySection() {
  return (
    <section id="story" className="story-section">

      <div className="story-container">

        <p className="story-heading">
          STORY
        </p>

        <div className="story-line"></div>

        <h2 className="story-title">
          London never truly sleeps.
        </h2>

        <p className="story-text">
          Its streets remember every footstep.
          <br />
          Its bridges carry every secret.
          <br /><br />

          Some disappear.
          <br />
          Some return.
          <br /><br />

          And some...
          <br />
          were never meant to be found.
        </p>

        <a href="#chapters" className="story-button">
          Begin Chapter I →
        </a>

      </div>

    </section>
  );
}