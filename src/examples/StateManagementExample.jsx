import React, { createContext, useContext, useState } from 'react'

const CountCtx = createContext()

function Provider({ children }) {
  const [count, setCount] = useState(0)
  return (
    <CountCtx.Provider value={{ count, setCount }}>
      {children}
    </CountCtx.Provider>
  )
}
function Show() {
  const { count } = useContext(CountCtx)
  return <p>Count: {count}</p>
}
function Inc() {
  const { setCount } = useContext(CountCtx)
  return <button className="btn" onClick={() => setCount(c => c + 1)}>Tăng</button>
}

export default function StateManagementExample() {
  return (
    <>
      <h2>State Management (Context)</h2>
      <Provider>
        <Show />
        <Inc />
      </Provider>
      <p className="hint">Chia sẻ state giữa các component mà không cần truyền props nhiều tầng.</p>
    </>
  )
}
