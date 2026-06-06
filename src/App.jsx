import "./App.css"
import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"

import Home from "./pages/Home"
import Project from "./pages/Project"
import Experience from "./pages/Experience"
import About from "./pages/About"

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/project" element={<Project />} />

        <Route path="/experience" element={<Experience />} />

        <Route path="/about" element={<About />} />

      </Routes>

    </BrowserRouter>
  )
}

export default App