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

  const stockPayload = Object.entries(quantities).map(([id, quantity]) => ({
    id: Number(id),
    quantity,
    retailPrice: retail[Number(id)],
  }))
  //reminder Object.entries turns object to array of value pairs
  //we iterate over each to shape object as id, quantity, retailPrice
  //example = { id: 5, quantity: 1, retailPrice: 3.50 }

  //new learning: 'payload' - actual data sent or received in a network request

  const storeProfile: StoreProfile = {
    name,
    productOptionId: option!.id,
    themeId: theme.id,
    stock: stockPayload,
  }

  const addStore = useAddStoreProfile()
  const navigate = useNavigate()

  const handleClick = async () => {
    try {
      const res = await addStore.mutateAsync(storeProfile)
      const storeId = res.storeId
      navigate(`/pos/${storeId}`)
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

  return (
    <button className="action-button-black" onClick={handleClick}>
      Create Store
    </button>
  )
}
export default CreateStoreButton

//TO DO
//stretch: learn how to add a confirmation from user before triggering mutation
//stretch: confirmation store is created before navigating
