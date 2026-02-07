import { useState } from "react";
import "./work.css";

const DATA = {
  web: [
    {
      id: "sng",
      title: "SNG Fleet Solution",
      description:
        "End-to-end website for a logistics company, focused on clarity, lead capture, and operational credibility.",
      mediaType: "image",
      media: "/work/web2.png",
      action: {
        label: "Open Website",
        url: "https://sngfleetsolution.in/",
      },
    },
    {
      id: "smarted",
      title: "SmartEd LMS",
      description:
        "A full-stack learning management system designed for college workflows, role-based access, and scalability.",
      mediaType: "image",
      media: "/work/web1.png",
      action: {
        label: "View Repository",
        url: "https://github.com/SanmeetSingh21/SmartEd",
      },
    },
    {
      id: "python",
      title: "Python Vision System",
      description:
        "Computer-vision project using Python to detect, process, and interpret visual data in real time.",
      mediaType: "video",
      media: "/work/python-demo.mp4",
      thumbnail: "/work/python-thumb.png",
    },
  ],

  design: [
    {
      id: "design1",
      title: "Social Media Creatives",
      description:
        "Platform-tailored visual assets engineered to maintain brand coherence, optimize attention flow, and drive measurable interaction across channels.",
      mediaType: "gallery",
      media: ["/work/design1.png", "/work/design1b.png"],
    },
    {
      id: "design2",
      title: "Posters & Large Format Design",
      description:
        "Large-format visual systems built for distance legibility, compositional balance, and precise print reproduction.",
      mediaType: "gallery",
      media: ["/work/design2.png", "/work/design2b.png"],
    },
    {
      id: "design3",
      title: "Commercial Brand Collaterals",
      description:
        "Print-focused brand assets developed for retail and event environments, emphasizing clarity, hierarchy, and real-world visual impact.",
      mediaType: "gallery",
      media: ["/work/design3.png", "/work/design3b.png"],
    },
  ],

  ppt: [
    {
      id: "ppt1",
      title: "Presentation Narrative Design",
      description:
        "End-to-end slide narratives structured for clear storytelling, controlled information flow, and visual coherence.",
      mediaType: "image",
      media: "/work/ppt1.png",
    },
    {
      id: "ppt2",
      title: "Enterprise Slide Frameworks",
      description:
        "Modular presentation systems engineered for repeatability, brand alignment, and cross-team reuse.",
      mediaType: "image",
      media: "/work/ppt2.png",
    },
  ],
};

export default function Work() {
  const [active, setActive] = useState(DATA.web[0]);
  const [viewer, setViewer] = useState(null);

  const handleImageClick = (item, src) => {
    if (item.action) {
      window.open(item.action.url, "_blank");
      return;
    }

    if (item.mediaType === "video") {
      setViewer({ type: "video", src: item.media });
      return;
    }

    setViewer({ type: "image", src });
  };

  return (
    <section id="work" className="work">
  <div className="work-inner">

      <header className="work-header">
        
        <h2>Projects & Designs</h2>
      </header>

      <div className="work-split">
        {/* INDEX */}
        <aside className="work-index">
          {Object.entries(DATA).map(([group, items]) => (
            <div key={group} className="index-group">
              <h4>{group.toUpperCase()}</h4>
              {items.map((item) => (
                <button
                  key={item.id}
                  className={`index-item ${
                    active.id === item.id ? "active" : ""
                  }`}
                  onClick={() => setActive(item)}
                >
                  {item.title}
                </button>
              ))}
            </div>
          ))}
        </aside>

        {/* CANVAS */}
        <main className="work-canvas">
          <div
            className={`canvas-media ${
              active.mediaType === "video" ? "is-video" : ""
            }`}
          >
            {/* VIDEO */}
            {active.mediaType === "video" && (
              <img
                src={active.thumbnail}
                alt={active.title}
                onClick={() => handleImageClick(active)}
              />
            )}

            {/* SINGLE IMAGE */}
            {active.mediaType === "image" && (
              <img
                src={active.media}
                alt={active.title}
                onClick={() => handleImageClick(active, active.media)}
              />
            )}

            {/* GALLERY */}
            {active.mediaType === "gallery" && (
              <div className="canvas-gallery">
                {active.media.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`${active.title} ${i + 1}`}
                    onClick={() => handleImageClick(active, src)}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="canvas-meta">
            <h3>{active.title}</h3>
            <p>{active.description}</p>

            {active.action && (
              <a
                href={active.action.url}
                target="_blank"
                rel="noreferrer"
                className="canvas-action"
              >
                {active.action.label} →
              </a>
            )}
          </div>
        </main>
      </div>

      {/* VIEWER */}
      {viewer && (
        <div className="viewer" onClick={() => setViewer(null)}>
          {viewer.type === "image" && <img src={viewer.src} alt="" />}
          {viewer.type === "video" && (
            <video src={viewer.src} autoPlay controls />
          )}
        </div>
      )}
      </div>
    </section>
  );
}
