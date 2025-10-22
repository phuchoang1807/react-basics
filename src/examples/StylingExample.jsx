import React from 'react'

export default function StylingExample() {
  const box = { padding: 8, border: '1px dashed #ddd', borderRadius: 10 }
  return (
    <>
      <h2>Styling</h2>
      <p style={box}>Inline style</p>
      <p className="hint">Hoặc dùng class trong <code>styles.css</code>.</p>
    </>
  )
}
