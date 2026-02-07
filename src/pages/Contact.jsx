import "./contact.css";
import contactImg from "../assets/contact.png";

const CONTACTS = [
  { label: "EMAIL", value: "sanmeetsingh2121@gmail.com", href: "mailto:sanmeetsingh2121@gmail.com" },
  { label: "PHONE", value: "+91 9354349259", href: "tel:+919354349259" },
  { label: "LINKEDIN", value: "singh-sanmeet", href: "https://www.linkedin.com/in/singh-sanmeet/" },
  { label: "GITHUB", value: "github.com/SanmeetSingh21", href: "https://github.com/SanmeetSingh21" },
  { label: "INSTAGRAM", value: "sanmeet._.singh", href: "https://www.instagram.com/sanmeet._.singh?igsh=MWVtNjJib3B2NDFzbA%3D%3D&utm_source=qr" }
];

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
  <div className="contact-inner">

      <div className="contact-list">
        {CONTACTS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="contact-row"
          >
            <span className="row-front">{item.label}</span>
            <span className="row-back">{item.value}</span>
          </a>
        ))}
        <img
  src={contactImg}
  alt=""
  className="contact-memoji"
/>

      </div>
      </div>
    </section>
  );
}
