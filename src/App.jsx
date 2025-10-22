import React from 'react'
import { NavLink, Routes, Route } from 'react-router-dom'

import JSXExample from './examples/JSXExample'
import ComponentsExample from './examples/ComponentsExample'
import PropsExample from './examples/PropsExample'
import StateExample from './examples/StateExample'
import HooksExample from './examples/HooksExample'
import LifecycleExample from './examples/LifecycleExample'
import RoutingExample from './examples/RoutingExample'
import StateManagementExample from './examples/StateManagementExample'
import StylingExample from './examples/StylingExample'

export default function App() {
  return (
    <div className="container">
      <h1>React Basics – Nhập môn</h1>
      <div className="nav">
        <NavLink to="/">JSX</NavLink>
        <NavLink to="/components">Components</NavLink>
        <NavLink to="/props">Props</NavLink>
        <NavLink to="/state">State</NavLink>
        <NavLink to="/hooks">Hooks</NavLink>
        <NavLink to="/lifecycle">Lifecycle</NavLink>
        <NavLink to="/routing/*">Routing</NavLink>
        <NavLink to="/state-mgmt">State Mgmt</NavLink>
        <NavLink to="/styling">Styling</NavLink>
      </div>

      <div className="card">
        <Routes>
          <Route path="/" element={<JSXExample/>} />
          <Route path="/components" element={<ComponentsExample/>} />
          <Route path="/props" element={<PropsExample/>} />
          <Route path="/state" element={<StateExample/>} />
          <Route path="/hooks" element={<HooksExample/>} />
          <Route path="/lifecycle" element={<LifecycleExample/>} />
          <Route path="/routing/*" element={<RoutingExample/>} />
          <Route path="/state-mgmt" element={<StateManagementExample/>} />
          <Route path="/styling" element={<StylingExample/>} />
        </Routes>
      </div>
    </div>
  )
}
