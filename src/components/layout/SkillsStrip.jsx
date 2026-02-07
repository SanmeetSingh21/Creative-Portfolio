import { useEffect, useRef } from "react";
import "../skillsStrip.css";

const skills = [
  "figma",
  "photoshop",
  "illustrator",
  "powerpoint",
  "html",
  "css",
  "javascript",
  "react",
  "node",
  "python",
  
];

export default function SkillsStrip() {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const viewportWidth = window.innerWidth;

    while (track.scrollWidth < viewportWidth * 2) {
      skills.forEach((skill) => {
        const img = document.createElement("img");
        img.src = `/skills/${skill}.svg`;
        img.className = "skill-logo";
        img.alt = skill;
        track.appendChild(img);
      });
    }

    track.style.setProperty(
      "--scroll-distance",
      `${track.scrollWidth / 2}px`
    );
  }, []);

  return (
    <section className="skills-section">
      <h2 className="skills-heading">
        Tools & technologies I work with
      </h2>

      <div className="skills-strip">
        <div className="skills-track" ref={trackRef}>
          {skills.map((skill, i) => (
            <img
              key={i}
              src={`/skills/${skill}.svg`}
              alt={skill}
              className="skill-logo"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
