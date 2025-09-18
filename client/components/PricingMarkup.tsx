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
            <p>{item.name}</p>
            <p>
              {`${
                (((retail[item.id] - item.price) / item.price) * 100).toFixed(
                  0,
                ) || 0
              }%`}
            </p>
          </div>
        ))}
      </div>
    </>
  )
}

export default PricingMarkup

//TO DO
//Problem solve NaN showing on load for markup %, the || 0 check doesn't seem to work
