//pass options state as props to use in function
//useQuery to fetch data via api>route>data request
//use data to map products, fill in budget amount
//each map to include quantity component that lets user choose quantity of the stock to buy, adds price to TOTAL SPENT
//TOTAL SPENT needs to disable when budget limit reached

import { Stock } from '../../models/models'

interface StockProductsProps {
  stock: Stock[]
}

function StockProducts({ stock }: StockProductsProps) {
  return (
    <>
      <div className="placeholder-container">
        {stock.map((item: Stock) => (
          <img
            key={item.id}
            src={`/images/${item.image}.png`}
            alt={item.image}
          />
        ))}
      </div>
    </>
  )
}

export default StockProducts
