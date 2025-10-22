import React from 'react'

export default function JSXExample() {
  const name = 'React'
  const like = true
  return (
    <>
      <h2>JSX</h2>
      <p>Xin chào {name}!</p>
      <p>Bạn {like ? 'thích' : 'không thích'} JSX.</p>
      <p className="hint">JSX = viết “HTML” trong JS và chèn biểu thức bằng {'{}'}.</p>
    </>
  )
}
