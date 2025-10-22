import React, { useEffect, useState } from 'react'

function Timer() {
  const [s, setS] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setS(x => x + 1), 1000)
    return () => clearInterval(id) // unmount: dọn dẹp
  }, [])
  return <p>Đã chạy: {s}s</p>
}

export default function LifecycleExample() {
  const [show, setShow] = useState(true)
  return (
    <>
      <h2>Lifecycle (bằng Hooks)</h2>
      <button className="btn" onClick={() => setShow(v => !v)}>{show ? 'Ẩn' : 'Hiện'}</button>
      {show && <Timer />}
      <p className="hint">Mount: setInterval; Unmount: clearInterval.</p>
    </>
  )
}
