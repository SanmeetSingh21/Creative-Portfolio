import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import hero from "../assets/hero.png"

export default function Home() {
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  // Move fully off screen
  const webX = useTransform(scrollYProgress, [0, 1], ["0vw", "120vw"])
  const designerX = useTransform(scrollYProgress, [0, 1], ["0vw", "-120vw"])

  return (
    <section
      ref={ref}
      id="home"
      className="relative bg-black min-h-screen"
    >
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">

        {/* WEB DEVELOPER */}
        <motion.h1
          style={{ x: webX }}
          className="
            absolute top-[22%]
            z-0
            text-white font-extrabold tracking-tight
            text-[clamp(3rem,9vw,9rem)]
            whitespace-nowrap pointer-events-none
          "
        >
          WEB&nbsp;DEVELOPER
        </motion.h1>

        {/* IMAGE + GLOW */}
        <div className="relative z-10 flex items-center justify-center">
          <div
            className="
              absolute
              w-[26rem] h-[26rem]
              rounded-full
              bg-white
              opacity-30
              blur-[140px]
              -z-10
            "
          />
          <img
            src={hero}
            alt=""
            className="
              relative
              w-80
              drop-shadow-[0_0_60px_rgba(255,255,255,0.25)]
            "
          />
        </div>

        {/* DESIGNER */}
        <motion.h1
          style={{ x: designerX }}
          className="
            absolute top-[55%]
            z-20
            text-white font-extrabold tracking-tight
            text-[clamp(3rem,9vw,9rem)]
            whitespace-nowrap pointer-events-none
          "
        >
          DESIGNER
        </motion.h1>

      </div>
    </section>
  )
}
