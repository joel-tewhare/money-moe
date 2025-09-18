import { useOutletContext } from 'react-router'
import moe from '../images/MOE-imageholder.png'

interface NameContext {
  name: string
}

function PriceInfo() {
  const { name } = useOutletContext<NameContext>()
  return (
    <div className="placeholder-section-info-2">
      <img className="moe" src={moe} alt={'moe'}></img>
      <h3>{`OK ${name}, time to price your goods`}</h3>
      <p>{'INFO ABOUT RETAIL PRING (margin, markup etc)'}</p>
      <p>{'TBC'}</p>
      <p>{'TBC'}</p>
    </div>
  )
}

export default PriceInfo

//TO DO
//What would info text look like?
//What educational points or financial terms to bring in?
