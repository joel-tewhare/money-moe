import { useOutletContext } from 'react-router'
import { Stock } from '../../models/models'

interface QuantitiesContext {
  quantities: { [id: number]: number }
}

interface StockProductsProps {
  stock: Stock[]
}

function PricingProducts({ stock }: StockProductsProps) {
  const { quantities } = useOutletContext<QuantitiesContext>()

  return (
    <>
      <div className="placeholder-section-row">
        {stock.map((item: Stock) => (
          <div key={item.id}>
            <img
              className="placeholder-icon"
              src={`/images/${item.image}.png`}
              alt={item.image}
            />
            <p>{item.name}</p>
            <div className="placeholder-button-row">
              <p>{`$${item.price.toFixed(2)}`}</p>
              <p>{`[RETAIL PRICE]`}</p>
              <p>{`Quantity: ${quantities[item.id]}`}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default PricingProducts

//TO DO
//Possibility of mapping only products chosen (those product ids saved in state)
//Form for retail price input
//Way to show live markup %
//How to only allow numbers in forms, not letters?
