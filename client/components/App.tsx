import { useState } from 'react'
import { Outlet } from 'react-router'

function App() {
  const [name, setName] = useState('')

  const [option, setOption] = useState<{
    id: number
    type: string
    description: string
  } | null>(null)

  const [quantities, setQuantity] = useState<{
    [id: number]: {
      id: number
      productName: string
      costPrice: number
      quantity: number
      retailPrice: number
      image: string
    }
  }>({})

  const [retail, setRetail] = useState<{ [id: number]: number }>({})

  const [theme, setTheme] = useState<{
    id: number
    hex: string
    description: string
  }>({ id: 3, hex: '#C8E6C9', description: 'mint green' })

  return (
    <div style={{ backgroundColor: theme.hex }}>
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
          theme,
          setTheme,
        }}
      />
    </div>
  )
}

export default App
