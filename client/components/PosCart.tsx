import { PosProduct } from '../../models/models'

interface PosProductsProps {
  cart: PosProduct[]
}

function PosCart({ cart }: PosProductsProps) {
  return (
    <>
      <div className="placeholder-section-row">
        {cart.map((item: PosProduct) => (
          <div key={item.productId}>
            <p>{`${item.quantity} x ${item.productName}`}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export default PosCart
