import { useQuery } from '@tanstack/react-query'
import { useOutletContext } from 'react-router'
import { getStock } from '../apis/apiClient'

interface CreateStoreContext {
  name: string
  option: {
    id: number
    type: string
    description: string
  } | null
  quantities: { [id: number]: number }
  retail: { [id: number]: number }
}

function FinalisePreview() {
  const { name, option, quantities, retail } =
    useOutletContext<CreateStoreContext>()

  const { data, isPending, error } = useQuery({
    queryKey: ['stock', option?.id],
    queryFn: () => getStock(option!.id),
    enabled: !!option,
  })
  console.log(data)

  if (isPending) {
    return <p>Loading...</p>
  }

  if (error) {
    return <p>{error.message}</p>
  }

  if (!data) {
    return <p>Stock not found</p>
  }
  //fetching stock data to have product names available

  const productIds = Object.keys(quantities).map((id) => Number(id))
  //new learning: Object.keys creates an array from the object keys, saving them as strings
  const retailPrices = Object.values(retail).map((id) => Number(id))
  console.log(retailPrices)

  const previewStock = productIds.map((id) => ({
    id,
    name: data.stock![id].productName,
    quantity: quantities[id],
    price: retail[id],
  }))
  //reminder: JS needs normal brackets to wrap curly brackets when creating an object as the return

  const totalGoods = previewStock.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0,
  )
  console.log(totalGoods)
  //logic = stock data array > sum total starting at 0 > reduce each product price x the quantity for each to a single total

  return (
    <div>
      <h2>{'Store Preview'}</h2>
      <h3>{`Store Type: ${option?.description}`}</h3>
      <p>{'Your stock:'}</p>
      <ul>
        {previewStock.map((product) => (
          <li
            key={product.id}
          >{`${product.name} x ${product.quantity}, retail: $${product.price.toFixed(2)} each`}</li>
        ))}
      </ul>
      <p>{`Your shop is stocked with $${totalGoods.toFixed(2)} of goods.`}</p>
      <p>{`I can't wait to see how you go with selling them ${name}`}</p>
    </div>
  )
}
export default FinalisePreview
