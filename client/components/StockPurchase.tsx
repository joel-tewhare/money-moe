//pass options state as props to use in function
//useQuery to fetch data via api>route>data request
//use data to map products, fill in budget amount
//each map to include quantity component that lets user choose quantity of the stock to buy, adds price to TOTAL SPENT
//TOTAL SPENT needs to disable when budget limit reached

import { useQuery } from '@tanstack/react-query'
import { getStock } from '../apis/apiClient'
import { useOutletContext } from 'react-router'

interface OptionContext {
  option: number
}

function StockPurchase() {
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
        <h2>You have a budget of [amount]</h2>
        <h3>Purchase the products you would like to have in stock</h3>
        <h2>TOTAL SPENT [amount]</h2>
      </div>
    </>
  )
}

export default StockPurchase
