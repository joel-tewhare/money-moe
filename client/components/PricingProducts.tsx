import { useOutletContext } from 'react-router'
import { Stock } from '../../models/models'
import PricingRetail from './PricingRetail'

interface QuantitiesContext {
  quantities: { [id: number]: number }
}

interface PricingProductsProps {
  stock: Stock[]
}

function PricingProducts({ stock }: PricingProductsProps) {
  const { quantities } = useOutletContext<QuantitiesContext>()
  const stockFiltered = stock.filter((res) => res && quantities[res.id] > 0)
  console.log(stockFiltered)
  //variable filters out only products that had quantites assigned in previous step of app

  return (
    <>
      <div className="section-row">
        {stockFiltered.map((item: Stock) => (
          <div key={item.id}>
            <img
              className="stock-icon"
              src={`/images/${item.image}.png`}
              alt={item.image}
            />
            <div className="section-text-0">
              <p>{`${item.productName} (Cost: $${item.costPrice.toFixed(2)})`}</p>
              <p className="quantity-highlight">{`Quantity: ${quantities[item.id]}`}</p>
            </div>
            <p>{'Retail Price:'}</p>
            <PricingRetail id={item.id} price={item.costPrice} />
          </div>
        ))}
      </div>
    </>
  )
}

export default PricingProducts
