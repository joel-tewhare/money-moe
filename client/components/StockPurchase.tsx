import { useQuery } from '@tanstack/react-query'
import { getStock } from '../apis/apiClient'

function StockPurchase() {
  const { data, isPending, error } = useQuery({
    queryKey: ['stock'],
    queryFn: () => getStock(),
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
        <h2>You have a budget of [amount]</h2>
        <h3>Purchase the products you would like to have in stock</h3>
        <h2>TOTAL SPENT [amount]</h2>
      </div>
    </>
  )
}

export default StockPurchase
