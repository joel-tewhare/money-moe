import { PosProduct } from '../../models/models'

interface PosProductsProps {
  setCart: React.Dispatch<React.SetStateAction<PosProduct[]>>
  stockState: PosProduct[]
  setStockState: React.Dispatch<React.SetStateAction<PosProduct[]>>
}

function PosProductMenu({
  setCart,
  stockState,
  setStockState,
}: PosProductsProps) {
  return (
    <>
      <div className="pos-container-1">
        <div className="section-row">
          {stockState.map((item: PosProduct) => (
            <button
              disabled={item.quantity <= 0}
              onClick={() => {
                setCart((prev) => {
                  if (prev.find((i) => i.productId === item.productId)) {
                    return prev.map((i) =>
                      i.productId === item.productId
                        ? { ...i, quantity: i.quantity + 1 }
                        : i,
                    )
                  } else {
                    return [...prev, { ...item, quantity: 1 }]
                  }
                })
                setStockState((prev) =>
                  prev.map((selected) =>
                    selected.productId === item.productId
                      ? { ...selected, quantity: selected.quantity - 1 }
                      : selected,
                  ),
                )
              }}
              className="button-pos"
              key={item.productId}
            >
              <img
                className="pos-icon"
                src={`/images/${item.productImage}.png`}
                alt={item.productImage}
              />
              <p>{item.productName}</p>
              <p>{`Qty: ${item.quantity}`}</p>
            </button>
          ))}
        </div>
      </div>
    </>
  )
}

export default PosProductMenu

//new learning: by turning the 'stock' prop into state (and using it as default state), with any click we can then change certain values (quantity)
//When using setStockState to update state, we can change a specific value in one of the product objects by creating a new version of it using map()
// setStockState logic - take the current state (prev) > map and check for a product id that matches the clicked product > if found (?) copy this product object but -1 from the quantity value. If a product is not a match (:) then keep them unchanged

//reminder: disabled can be applied inside button element based on boolean check. This lets us grey the button if quantity is 0 for a product

//setCart logic - if to check if a product exists in current state (prev) > if true then map array, adding +1 to the quantity of matching product and leaving the rest unchanged > if false, create a new array with current state PLUS a new product object and give the product a quantity of 1
