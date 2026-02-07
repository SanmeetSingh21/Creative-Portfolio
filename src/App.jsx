import Layout from "./components/layout/Layout"
import Home from "./pages/Home"
import About from "./pages/About"
import Work from "./pages/Work"
import Contact from "./pages/Contact"
import SkillsStrip from "./components/layout/SkillsStrip";


function App() {
  return (
    <Layout>
      <Home />
      <About />
      <SkillsStrip />
      <Work />
      <Contact />
    </Layout>
  )
}

export default App
