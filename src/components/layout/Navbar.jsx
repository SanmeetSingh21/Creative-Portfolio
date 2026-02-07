import { useRef } from "react"

function Navbar() {
  const navRef = useRef(null)

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (!el || !navRef.current) return

    const navHeight = navRef.current.offsetHeight
    const navTop = 10

    const y =
      el.getBoundingClientRect().top +
      window.pageYOffset -
      (navHeight + navTop + 16)

    window.scrollTo({ top: y, behavior: "smooth" })
  }

  return (
    <>
      {/* MAIN NAVBAR — CENTER */}
      <div
        ref={navRef}
        style={{
          position: "fixed",
          top: "24px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 50,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "62px",
            padding: "18px 72px",
            minWidth: "420px",
            justifyContent: "center",
            borderRadius: "28px",
            background: "rgba(0, 0, 0, 0.48)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.12)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
          }}
        >
          <div style={{ cursor: "pointer" }} onClick={() => scrollTo("home")}>
            Home
          </div>
          <div style={{ cursor: "pointer" }} onClick={() => scrollTo("about")}>
            About
          </div>
          <div style={{ cursor: "pointer" }} onClick={() => scrollTo("work")}>
            Work
          </div>
          <div style={{ cursor: "pointer" }} onClick={() => scrollTo("contact")}>
            Contact
          </div>
        </div>
      </div>

      {/* RESUME CAPSULE — RIGHT */}
      <div
        style={{
          position: "fixed",
          top: "24px",
          right: "32px",
          zIndex: 50,
        }}
      >
        <div
          style={{
            padding: "18px 32px",
            borderRadius: "28px",
            background: "rgba(0, 0, 0, 0.48)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.12)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
          onClick={() => window.open("/resume.pdf", "_blank")}
        >
          Resume
        </div>
      </div>
    </>
  )
}

export default Navbar
