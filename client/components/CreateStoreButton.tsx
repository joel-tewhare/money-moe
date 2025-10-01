import { useNavigate, useOutletContext } from 'react-router'
import useAddStoreProfile from '../hooks/use-add-store'
import { StoreProfile } from '../../models/models'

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

  const storeProfile: StoreProfile = {
    name,
    productOptionId: option!.id,
    themeId: theme.id,
    stock: stockPayload,
  }
  console.log(storeProfile)

  //new learning: 'payload' - actual data sent or received in a network request

  const addStore = useAddStoreProfile()
  const navigate = useNavigate()

  const handleClick = async () => {
    try {
      await addStore.mutateAsync(storeProfile)
      navigate(`/pos`)
    } catch (error) {
      console.log(error)
    }
  }

  if (addStore.isPending) {
    return <p>Creating store...</p>
  }

  if (addStore.isError) {
    return <p>Could not create store</p>
  }

  return <button onClick={handleClick}>Create Store</button>
}
export default CreateStoreButton

//TO DO
//Refactor may be possible to remove quantity and retail price from current 'products' table - check code
//stretch: learn how to add a confirmation from user before triggering mutation
//stretch: confirmation store is created before navigating
