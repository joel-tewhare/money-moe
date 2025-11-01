import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import { getStore } from '../apis/apiClient'
import PosProductMenu from './PosProductMenu'
import { useEffect, useState } from 'react'
import PosCart from './PosCart'
import { PosProduct } from '../../models/models'
import PosInfo from './PosInfo'

function Pos() {
  const [cart, setCart] = useState<PosProduct[]>([])
  const [stockState, setStockState] = useState<PosProduct[]>([])
  const { id } = useParams()

  const { data, isPending, error } = useQuery({
    queryKey: ['pos', id],
    queryFn: () => getStore(Number(id)),
  })
  console.log(data)

  useEffect(() => {
    if (!data) return
    if (!data.stock) return

    setStockState(data.stock)
  }, [data])

  //new learning: if (!data) and if (!data.stock) is safer guard against 'undefimned' than using if (data?.stock) and communicates intent clearly to not set state until data actually exists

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
      <div className="page-container-1">
        <h1>{`${data.storeName}'s Store`}</h1>
        <div className="pos-row">
          <div>
            <PosProductMenu
              setCart={setCart}
              stockState={stockState}
              setStockState={setStockState}
            />
            <PosInfo />
          </div>
          <PosCart
            cart={cart}
            setCart={setCart}
            setStockState={setStockState}
            storeId={data.storeId}
          />
        </div>
      </div>
    </>
  )
}
export default Pos
