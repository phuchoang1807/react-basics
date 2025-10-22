import React from 'react'

function Hello() {
  return <p>Mình là một Component đơn giản.</p>
}

export default function ComponentsExample() {
  return (
    <>
      <h2>Components</h2>
      <Hello />
      <p className="hint">Component = khối UI có thể tái sử dụng.</p>
    </>
  )
}
