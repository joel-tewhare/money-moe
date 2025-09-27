import { useOutletContext } from 'react-router'
import { Stock } from '../../models/models'

interface QuantitiesContext {
  quantities: { [id: number]: number }
}

interface PricingMarkupProps {
  stock: Stock[]
  retail: { [id: number]: number }
}

function PricingMarkup({ stock, retail }: PricingMarkupProps) {
  const { quantities } = useOutletContext<QuantitiesContext>()
  const stockFiltered = stock.filter((res) => res && quantities[res.id] > 0)
  console.log(stockFiltered)
  //variable filters out only products that had quantites assigned in previous step of app

  return (
    <>
      <div className="placeholder-section-row">
        <h2>{`MARKUP CHECK`}</h2>
        <h3>{`How much markup are you adding to your products?`}</h3>
        {stockFiltered.map((item: Stock) => (
          <div className="placeholder-button-row" key={item.id}>
            <p>{item.productName}</p>
            <p>
              {`${(
                (((retail[item.id] ?? item.costPrice) - item.costPrice) /
                  item.costPrice) *
                100
              ).toFixed(0)}%`}
            </p>
          </div>
        ))}
      </div>
    </>
  )
}

export default PricingMarkup

//new learning: retail[item.id] ?? item.price - this ?? operator is like saying 'give me whats on the left if it's not null or undefined. Otherwise, fall back to what's on the right. It is a way of providing a safe default

//toFixed() functions always return a string rather than a number
