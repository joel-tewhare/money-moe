import { useState } from 'react'
import { Outlet } from 'react-router'

function App() {
  const [name, setName] = useState('')
  const [option, setOption] = useState(null)

  return (
    <>
      <Outlet context={{ name, setName, option, setOption }} />
    </>
  )
}

export default App
