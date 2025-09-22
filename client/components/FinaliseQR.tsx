function FinaliseQR() {
  const url = 'http://localhost:5173/coming-soon'
  const encoded = encodeURIComponent(url)
  //new learning: encodeURIComponent() is a function that can turn url into url-encoded format

  return (
    <img
      src={`https://image-charts.com/chart?chs=200x200&cht=qr&chl=${encoded}&choe=UTF-8`}
      alt={'QR Code'}
    ></img>
  )
}

export default FinaliseQR

//TO DO - look into QR generator libraries available with npm or Node as an option
