import { useOutletContext } from 'react-router'

interface CreateStoreContext {
  name: string
  option: {
    id: number
    type: string
    description: string
  } | null
  quantities: { [id: number]: number }
  retail: { [id: number]: number }
  theme: {
    id: number
    hex: string
    description: string
  }
}

function CreateStoreButton() {
  const { name, option, quantities, retail, theme } =
    useOutletContext<CreateStoreContext>()

  const stockPayload = Object.entries(quantities).map(
    ([productId, quantity]) => ({
      productId: Number(productId),
      quantity,
      retailPrice: retail[Number(productId)],
    }),
  )
  //reminder Object.entries turns object to array of value pairs
  //we iterate over each to shape object as productId, quantity, retailPrice
  //example = { productId: 5, quantity: 1, retailPrice: 3.50 }

  const storeProfile = {
    name,
    optionId: option?.id,
    themeId: theme.id,
    stock: stockPayload,
  }
  console.log(storeProfile)

  //new learning: 'payload' - actual data sent or received in a network request

  return <button>{'Create Store'}</button>
}
export default CreateStoreButton

//TO DO
//Buiild onClick in component
//Do you still need StoreProfile type? Maybe for upcoming components?
//Refactor may be possible to remove quantity and retail price from current 'products' table - check code
