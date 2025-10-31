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
  quantities: { [id: number]: number }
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

  //logic flow for totalSpent variable = reduce() iterates over all products in stock array > sum keeps running total of values (starting from 0) > current quantity of each product.id (0 if no quantity) multiplied by it's price

  const totalSpent = data.stock.reduce((sum, product) => {
    return sum + (quantities[Number(product.id)] || 0) * product.costPrice
  }, 0)
  console.log(totalSpent)

  return (
    <>
      <div className="page-container-1">
        <div className="container-row">
          <div className="info-container-0">
            <StockInfo stockName={data.description} />
          </div>
          <div className="info-container-1">
            <h2>{`You have a budget of $${data.budget}`}</h2>
            <h2>{`TOTAL SPENT: $${totalSpent.toFixed(2)}`}</h2>
            <StockProducts totalSpent={totalSpent} stock={data.stock} />
          </div>
        </div>
        <div className="back-next-row">
          <div className="nav-button">
            <Link to={'/type'}>{'< BACK'}</Link>
          </div>
          <div className="nav-button">
            <Link to={'/pricing'}>{'NEXT >'}</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Stock

//new learning: useQuery in parent component can pass pieces of fetched data to child components as props ie stock={data.stock}. See inside component for note on how to use inside child component
