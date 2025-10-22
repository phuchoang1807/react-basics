import React from 'react'

function Greet({ name }) {
  return <p>Chào {name} 👋</p>
}

export default function PropsExample() {
  return (
    <>
      <h2>Props</h2>
      <Greet name="Lan" />
      <Greet name="Minh" />
      <p className="hint">Props = tham số truyền vào component.</p>
    </>
  )
}
