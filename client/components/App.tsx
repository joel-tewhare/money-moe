import { useState } from 'react'
import { Outlet } from 'react-router'

function App() {
  const [name, setName] = useState('')
  const [option, setOption] = useState(null)
  const [quantities, setQuantity] = useState<{ [id: number]: number }>({})
  // this useState type is Typescript's way of saying 'it's an object where keys(id) are numbers, values are numbers
  const [retail, setRetail] = useState<{ [id: number]: number }>({})

  return (
    <>
      <Outlet
        context={{
          name,
          setName,
          option,
          setOption,
          quantities,
          setQuantity,
          retail,
          setRetail,
        }}
      />
    </>
  )
}

export default App
