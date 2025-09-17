import { Link, useOutletContext } from 'react-router'
import PricingInfo from './PricingInfo'
import PricingProducts from './PricingProducts'
import { getStock } from '../apis/apiClient'
import { useQuery } from '@tanstack/react-query'

interface OptionContext {
  option: number
  quantities: { [id: number]: number }
}

function Pricing() {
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
      <div>
        <Link to={'/type'}>{'< BACK'}</Link>
      </div>
      <div className="placeholder-container-row">
        <div>
          <PricingInfo />
        </div>
        <div className="placeholder-container">
          <h2>{`Name your price`}</h2>
          <PricingProducts stock={data.stock} />
        </div>
      </div>
    </>
  )
}

export default Pricing

//TO DO
//Research alternatives to running useQuery (putting original higher up?)
