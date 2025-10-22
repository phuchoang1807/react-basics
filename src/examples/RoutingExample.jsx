import React from 'react'
import { NavLink, Routes, Route } from 'react-router-dom'

function Home() { return <p>Trang Home</p> }
function About() { return <p>Trang About</p> }

export default function RoutingExample() {
  return (
    <>
      <h2>Routing</h2>
      <div className="nav">
        <NavLink to="" end>Home</NavLink>
        <NavLink to="about">About</NavLink>
      </div>
      <Routes>
        <Route index element={<Home/>} />
        <Route path="about" element={<About/>} />
      </Routes>
      <p className="hint">Di chuyển giữa các trang mà không reload.</p>
    </>
  )
}
