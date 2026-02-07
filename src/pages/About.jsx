import "./about.css";
import aboutImg from "../assets/about.png";

export default function About() {
  return (
    <section className="about">
  <span id="about" className="about-anchor" />
  <div className="about-container">

        <div className="about-content">
          <h1>About</h1>

          <p className="lead">
            I’m Sanmeet Singh — a designer who creates websites, digital
            creatives, and visual content for brands and individuals.
          </p>

          <p>
            My work spans responsive websites, social media posts, presentation
            decks, and marketing visuals such as flyers and standees. I focus on
            making information clear, visually engaging, and easy to consume
            across different platforms.
          </p>

          <p>
            I care deeply about layout, spacing, and visual hierarchy. Whether
            it’s a website or a presentation slide, the goal is always the
            same — communicate the message clearly and professionally.
          </p>

          <p>
            I work with clients who need reliable design support for web,
            digital media, and presentations, and I adapt designs based on
            audience, platform, and context.
          </p>
        </div>

        <div className="about-visual">
          <img src={aboutImg} alt="Creative workspace illustration" />
        </div>
      </div>
    </section>
  );
}
