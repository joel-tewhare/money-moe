import { Link, useOutletContext } from 'react-router'
import PricingInfo from './PricingInfo'
import PricingProducts from './PricingProducts'
import { getStock } from '../apis/apiClient'
import { useQuery } from '@tanstack/react-query'
import PricingMarkup from './PricingMarkup'

interface PricingContext {
  option: {
    id: number
    type: string
    description: string
  } | null
  quantities: { [id: number]: number }
  retail: { [id: number]: number }
}

function Pricing() {
  const { option, retail } = useOutletContext<PricingContext>()

  const { data, isPending, error } = useQuery({
    queryKey: ['stock', option?.id],
    queryFn: () => getStock(option!.id),
    enabled: !!option,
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
      <div className="page-container-1">
        <div className="container-row">
          <div>
            <div className="info-container-2">
              <PricingInfo />
            </div>
            <div className="info-container-3">
              <PricingMarkup stock={data.stock} retail={retail} />
            </div>
          </div>
          <div className="info-container-1">
            <h1>Name Your Price</h1>
            <PricingProducts stock={data.stock} />
          </div>
        </div>
        <div className="back-next-row">
          <div className="nav-button">
            <Link to={'/stock'}>{'< BACK'}</Link>
          </div>
          <div className="nav-button">
            <Link to={'/finalise'}>{'NEXT >'}</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Pricing
