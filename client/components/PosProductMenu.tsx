import { PosProduct } from '../../models/models'

interface PosProductsProps {
  stock: PosProduct[]
  cart: string[]
  setCart: React.Dispatch<React.SetStateAction<string[]>>
}

function PosProductMenu({ stock, cart, setCart }: PosProductsProps) {
  return (
    <>
      <div className="placeholder-section-row">
        {stock.map((item: PosProduct) => (
          <button
            onClick={() => {
              setCart([...cart, item.productName])
            }}
            className="placeholder-button"
            key={item.productId}
          >
            <img
              className="placeholder-icon"
              src={`/images/${item.productImage}.png`}
              alt={item.productImage}
            />
            <p>{item.productName}</p>
          </button>
        ))}
      </div>
    </>
  )
}

export default PosProductMenu
