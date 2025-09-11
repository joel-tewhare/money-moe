//options data should be received via API, mapped to separate divs
//create mock data file (id: number, image: string url path, type: string) that is stored locally
//on click, option state should update, navigate to /stock

import { useNavigate, useOutletContext } from 'react-router'

interface OptionContext {
  setOption: React.Dispatch<React.SetStateAction<number>>
}

function TypeOptions() {
  const { setOption } = useOutletContext<OptionContext>()
  const navigate = useNavigate()

  //TO DO: React query to replace hardcoded OPTIONS with mapped options by id, based on data return from database

  function handleClick() {
    setOption(1)
    navigate('/stock')
  }

  return (
    <>
      <div className="placeholder-container">
        <button className="placeholder-box" onClick={handleClick} key={1}>
          FOOD & DRINK
        </button>
        <button className="placeholder-box">CLOTHES</button>
        <button className="placeholder-box">TOOLS & ELECTRONICS</button>
      </div>
    </>
  )
}

export default TypeOptions
