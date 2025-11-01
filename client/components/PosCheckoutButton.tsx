import { Checkout, PosProduct } from '../../models/models'
import useAddSale from '../hooks/use-add-sale'

interface CartProps {
  cart: PosProduct[]
  setCart: React.Dispatch<React.SetStateAction<PosProduct[]>>
  storeId: number
}

function PosCheckoutButton({ cart, setCart, storeId }: CartProps) {
  const checkoutPayload: Checkout = {
    storeId,
    cart,
  }

  const addSale = useAddSale()

  const handleClick = async () => {
    try {
      await addSale.mutateAsync(checkoutPayload)
      setCart([])
    } catch (error) {
      console.log(error)
    }
  }

  if (addSale.isPending) {
    return <p>Checking out...</p>
  }

  if (addSale.isError) {
    return <p>Could not checkout sale</p>
  }

  return (
    <button className="action-button-black" onClick={handleClick}>
      CHECKOUT SALE
    </button>
  )
}

export default PosCheckoutButton
