import { useOutletContext } from 'react-router'
import StockPurchase from './StockPurchase'
import { getStock } from '../apis/apiClient'
import { useQuery } from '@tanstack/react-query'

interface OptionContext {
  option: number
}

function Stock() {
  const { option } = useOutletContext<OptionContext>()

  const { data, isPending, error } = useQuery({
    queryKey: ['stock', option],
    queryFn: () => getStock(option),
  })
  console.log(data)

  if (isPending) {
    return <p>Loading...</p>
  }

  if (error) {
    return <p>{error.message}</p>
  }

  if (!data) {
    return <p>Stock not found</p>
  }

  return (
    <>
      <div className="placeholder-container">
        <StockPurchase />
      </div>
    </>
  )
}

export default Stock
