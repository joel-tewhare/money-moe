import { useOutletContext } from 'react-router'
import { Stock } from '../../models/models'
import PricingRetail from './PricingRetail'

interface QuantitiesContext {
  quantities: { [id: number]: number }
}

interface StockProductsProps {
  stock: Stock[]
}

function PricingProducts({ stock }: StockProductsProps) {
  const { quantities } = useOutletContext<QuantitiesContext>()
  const stockFiltered = stock.filter((res) => res && quantities[res.id] > 0)
  console.log(stockFiltered)
  //variable filters out only products that had quantites assigned in previous step of app

  return (
    <>
      <div className="placeholder-section-row">
        {stockFiltered.map((item: Stock) => (
          <div key={item.id}>
            <img
              className="placeholder-icon"
              src={`/images/${item.image}.png`}
              alt={item.image}
            />
            <p>{`${item.name} (Cost: $${item.price.toFixed(2)})`}</p>
            <p>{`Quantity: ${quantities[item.id]}`}</p>
            <div className="placeholder-button-row">
              <p>{'Retail Price:'}</p>
              <PricingRetail id={item.id} price={item.price} />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default PricingProducts

//TO DO
//Way to show live markup %?
