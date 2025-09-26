import { Link, useOutletContext } from 'react-router'
import PricingInfo from './PricingInfo'
import PricingProducts from './PricingProducts'
import { getStock } from '../apis/apiClient'
import { useQuery } from '@tanstack/react-query'
import PricingMarkup from './PricingMarkup'

interface PricingContext {
  option: number
  quantities: { [id: number]: number }
  retail: { [id: number]: number }
}

function Pricing() {
  const { option, retail } = useOutletContext<PricingContext>()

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
        <Link to={'/stock'}>{'< BACK'}</Link>
      </div>
      <div>
        <Link to={'/finalise'}>{'Next >'}</Link>
      </div>
      <div className="placeholder-container-row">
        <div>
          <PricingInfo />
          <PricingMarkup stock={data.stock} retail={retail} />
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
//Add button to complete section
//Create fs.write request via api and route functions to create data object with user, product info
//Writes object to a json file (will later update to database)
