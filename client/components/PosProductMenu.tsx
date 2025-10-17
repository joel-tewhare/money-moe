import { PosProduct } from '../../models/models'

interface PosProductsProps {
  stock: PosProduct[]
  cart: PosProduct[]
  setCart: React.Dispatch<React.SetStateAction<PosProduct[]>>
}

function PosProductMenu({ stock, cart, setCart }: PosProductsProps) {
  return (
    <>
      <div className="placeholder-section-row">
        {stock.map((item: PosProduct) => (
          <button
            onClick={() => {
              setCart([...cart, item])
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
