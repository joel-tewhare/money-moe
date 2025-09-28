import { Link, useOutletContext } from 'react-router'
import { getStock } from '../apis/apiClient'
import { useQuery } from '@tanstack/react-query'
import StockProducts from './StockProducts'
import StockInfo from './StockInfo'

interface OptionContext {
  option: {
    id: number
    type: string
    description: string
  } | null
  quantities: {
    [id: number]: {
      id: number
      productName: string
      costPrice: number
      quantity: number
      retailPrice: number
      image: string
    }
  }
}

function Stock() {
  const { option, quantities } = useOutletContext<OptionContext>()

  const { data, isPending, error } = useQuery({
    queryKey: ['stock', option?.id],
    queryFn: () => getStock(option!.id),
    enabled: !!option,
  })
  console.log(data)

  //option? = accept if not null or undefined, otherwise return undefined
  //option! = assert that option is definitely a value and not null or undefined
  //!!option = enabled function check to run useQuery ONLY if option is not null
  //all three help safety of using option

  if (isPending) {
    return <p>Loading...</p>
  }

  if (error) {
    return <p>{error.message}</p>
  }

  if (!data) {
    return <p>Stock not found</p>
  }

  //logic flow for totalSpent variable
  //reduce function to sum total all product quantities * their cost price
  //productQuantity = quantity with safety checks for undefined or null and default to 0
  //productTotal = computes total cost
  //sum + productTotal = running total\
  // 0 = initial starting value for reduce()

  const totalSpent = data.stock.reduce((sum, product) => {
    const productQuantity = quantities[Number(product.id)]?.quantity ?? 0
    const productTotal = productQuantity * product.costPrice
    return sum + productTotal
  }, 0)
  console.log(totalSpent)

  return (
    <>
      <div>
        <Link to={'/type'}>{'< BACK'}</Link>
      </div>
      <div>
        <Link to={'/pricing'}>{'Next >'}</Link>
      </div>
      <div className="placeholder-container-row">
        <div>
          <StockInfo stockName={data.description} />
        </div>
        <div className="placeholder-container">
          <h2>{`You have a budget of $${data.budget}`}</h2>
          <StockProducts totalSpent={totalSpent} stock={data.stock} />
          <h2>{`TOTAL SPENT: $${totalSpent.toFixed(2)}`}</h2>
        </div>
      </div>
    </>
  )
}

export default Stock

//new learning: useQuery in parent component can pass pieces of fetched data to child components as props ie stock={data.stock}. See inside component for note on how to use inside child component
