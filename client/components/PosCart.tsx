import { PosProduct } from '../../models/models'

interface PosProductsProps {
  cart: PosProduct[]
}

function PosCart({ cart }: PosProductsProps) {
  const totalSpent = cart.reduce((sum, product) => {
    return sum + product.retailPrice * product.quantity
  }, 0)
  console.log(totalSpent)

  return (
    <>
      <div className="placeholder-section-row">
        {cart.map((item: PosProduct) => (
          <div key={item.productId}>
            <p>{`${item.quantity} x ${item.productName}`}</p>
            <p>{`$${(item.retailPrice * item.quantity).toFixed(2)}`}</p>
          </div>
        ))}
        <div>
          <p>{`$${totalSpent.toFixed(2)}`}</p>
        </div>
      </div>
    </>
  )
}

export default PosCart
