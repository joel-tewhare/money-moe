import { PosProduct } from '../../models/models'
import PosCartDelete from './PosCartDelete'
import PosCheckoutButton from './PosCheckoutButton'

interface PosProductsProps {
  cart: PosProduct[]
  setCart: React.Dispatch<React.SetStateAction<PosProduct[]>>
  setStockState: React.Dispatch<React.SetStateAction<PosProduct[]>>
  storeId: number
}

function PosCart({ cart, setCart, setStockState, storeId }: PosProductsProps) {
  const totalSpent = cart.reduce((sum, product) => {
    return sum + product.retailPrice * product.quantity
  }, 0)
  console.log(totalSpent)

  return (
    <>
      <div className="pos-container-0">
        <div className="cart-container">
          <h2>Customer Sale</h2>
          {cart.map((item: PosProduct) => (
            <div className="section-row" key={item.productId}>
              <p>{`${item.quantity} x ${item.productName}`}</p>
              <p>{`$${(item.retailPrice * item.quantity).toFixed(2)}`}</p>
              <PosCartDelete
                item={item}
                setCart={setCart}
                setStockState={setStockState}
              />
            </div>
          ))}
        </div>
        <div className="pos-checkout">
          <p>{`TOTAL: $${totalSpent.toFixed(2)}`}</p>

          <PosCheckoutButton storeId={storeId} cart={cart} setCart={setCart} />
        </div>
      </div>
    </>
  )
}

export default PosCart
