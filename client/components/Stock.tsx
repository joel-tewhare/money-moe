import { Link, useOutletContext } from 'react-router'
import { getStock } from '../apis/apiClient'
import { useQuery } from '@tanstack/react-query'
import StockProducts from './StockProducts'
import { useState } from 'react'
import StockInfo from './StockInfo'

interface OptionContext {
  option: number
}

function Stock() {
  const [quantities, setQuantity] = useState<{ [id: number]: number }>({})
  // this useState type is Typescript's way of saying 'it's an object where keys(id) are numbers, values are numbers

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

  //logic flow for totalSpent variable = reduce() iterates over all products in stock array > sum keeps running total of values (starting from 0) > current quantity of each product.id (0 if no quantity) multiplied by it's price

  const totalSpent = data.stock.reduce((sum, product) => {
    return sum + (quantities[Number(product.id)] || 0) * product.price
  }, 0)
  console.log(totalSpent)

  return (
    <>
      <div>
        <Link to={'/type'}>{'< BACK'}</Link>
      </div>
      <div className="placeholder-container-row">
        <div>
          <StockInfo stockName={data.description} />
        </div>
        <div className="placeholder-container">
          <h2>{`You have a budget of $${data.budget}`}</h2>
          <StockProducts
            totalSpent={totalSpent}
            stock={data.stock}
            quantities={quantities}
            setQuantity={setQuantity}
          />
          <h2>{`TOTAL SPENT: $${totalSpent.toFixed(2)}`}</h2>
        </div>
      </div>
    </>
  )
}

export default Stock

//new learning: useQuery in parent component can pass pieces of fetched data to child components as props ie stock={data.stock}. See inside component for note on how to use inside child component
