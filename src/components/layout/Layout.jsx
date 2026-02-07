import Navbar from "./Navbar"

export default function Layout({ children }) {
  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />
      <main className="relative">
        {children}
      </main>
    </div>
  )
}
