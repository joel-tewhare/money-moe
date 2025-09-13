interface StockQuantityProps {
  setQuantity: React.Dispatch<
    React.SetStateAction<{
      [id: number]: number
    }>
  >
}

//Create function that updates state any time an event takes place ie mouse is clicked to increase or decrease quantity

function StockQuantity({ setQuantity }: StockQuantityProps) {
  setQuantity

  return <></>
}

export default StockQuantity
