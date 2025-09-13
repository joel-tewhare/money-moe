import { useOutletContext } from 'react-router'
import { getStock } from '../apis/apiClient'
import { useQuery } from '@tanstack/react-query'
import StockProducts from './StockProducts'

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
        <h2>{`You have a budget of $${data.budget}`}</h2>
        <StockProducts stock={data.stock} />
      </div>
    </>
  )
}

export default Stock

//new learning: useQuery in parent component can pass pieces of fetched data to child components as props ie stock={data.stock}. See inside component for note on how to use inside child component
