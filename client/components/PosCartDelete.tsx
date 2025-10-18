import { PosProduct } from '../../models/models'

interface PosProductsProps {
  item: PosProduct
  setCart: React.Dispatch<React.SetStateAction<PosProduct[]>>
  setStockState: React.Dispatch<React.SetStateAction<PosProduct[]>>
}

function PosCartDelete({ item, setCart, setStockState }: PosProductsProps) {
  const handleClick = () => {
    setCart((prev) => {
      const updatedCart = prev.map((i) =>
        i.productId === item?.productId
          ? { ...i, quantity: i.quantity - 1 }
          : i,
      )

      return updatedCart.filter((i) => i.quantity !== 0)
    })

    setStockState((prev) =>
      prev.map((selected) =>
        selected.productId === item.productId
          ? { ...selected, quantity: selected.quantity + 1 }
          : selected,
      ),
    )
  }

  return (
    <div>
      <button onClick={handleClick}>X</button>
    </div>
  )
}

export default PosCartDelete

//cart logic - with every click of a delete (X) on a product > an updatedCart is created by matching the product id and reducing quantity -1 while keeping the rest of the array the same > the updatedCart is filtered to fully remove any items with a quantity of 0 > setStockState adds +1 back to the quantity on the product menu so it is available to sell again
