import React, { useEffect, useState } from 'react'

export default function HooksExample() {
  const [title, setTitle] = useState('Xin chào')

  useEffect(() => {
    document.title = title // side-effect: đổi tiêu đề tab
  }, [title])

  return (
    <>
      <h2>Hooks</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} />
      <p className="hint">useEffect chạy sau render để làm side-effect.</p>
    </>
  )
}
