import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import { getStore } from '../apis/apiClient'
import PosProductMenu from './PosProductMenu'
import { useState } from 'react'

function Pos() {
  const [cart, setCart] = useState<string[]>([])
  const { id } = useParams()

  const { data, isPending, error } = useQuery({
    queryKey: ['pos', id],
    queryFn: () => getStore(Number(id)),
  })
  console.log(data)

  if (isPending) {
    return <p>Loading...</p>
  }

  if (error) {
    return <p>{error.message}</p>
  }

  if (!data) {
    return <p>Store not found</p>
  }

  return (
    <>
      <div className="placeholder-container">
        <h1>{`${data.storeName}'s Store`}</h1>
        <PosProductMenu stock={data.stock} cart={cart} setCart={setCart} />
      </div>
    </>
  )
}
export default Pos
