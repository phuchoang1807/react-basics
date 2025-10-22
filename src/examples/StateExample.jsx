import React, { useState } from 'react'

export default function StateExample() {
  const [n, setN] = useState(0)
  return (
    <>
      <h2>State</h2>
      <p>Giá trị: {n}</p>
      <button className="btn" onClick={() => setN(n + 1)}>Tăng</button>{' '}
      <button className="btn" onClick={() => setN(0)}>Reset</button>
      <p className="hint">State thay đổi → UI render lại.</p>
    </>
  )
}
