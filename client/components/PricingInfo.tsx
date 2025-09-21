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
      <p>
        {
          'The retail price is what customers pay you for goods. Products are priced higher than what you payed to buy them in for your store. That way, if you sell something, you make some extra money or profit.'
        }
      </p>
      <p>
        {
          "You have to think carefully about what price to charge customers. If you set a price too high, you'll make more profit but the product might sell slow because it's too expensive. If you set a price too low, you might lose the opportunity to make a greater profit."
        }
      </p>
      <p>
        {
          'When setting your retail prices, ask yourself - does this price reflect the value of the product? Does this price give me good profit? Would my customer be happy paying this price? Would I be happy paying this price? '
        }
      </p>
      <p>
        {
          'The MARKUP CHECK below shows you what percentage markup you are adding to each of your products based on your selected retail price. '
        }
      </p>
    </div>
  )
}

export default PriceInfo
