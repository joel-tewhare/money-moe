import { useOutletContext } from 'react-router'
import moe from '../images/MOE-imageholder.png'

interface NameContext {
  name: string
}

interface StockInfoProps {
  stockName: string
}

function StockInfo({ stockName }: StockInfoProps) {
  const { name } = useOutletContext<NameContext>()
  return (
    <div className="placeholder-section-info">
      <img className="moe" src={moe} alt={'moe'}></img>
      <h3>{`Wow ${name},`}</h3>
      <p>{`You've decided to sell ${stockName} - that's awesome!`}</p>
      <p>
        {
          'The fun part about owning your own store is that you get to choose what you want to have in it.'
        }
      </p>
      <p>
        {
          'To be successful, you need to make some important decisions about your inventory:'
        }
      </p>
      <p>{'Which products do you think customers will enjoy the most?'}</p>
      <p>
        {'Which products do you think are value for money and worth buying?'}
      </p>
      <p>
        {
          'Do you want a range of different products or do you want to sell only a couple of items?'
        }
      </p>
      <p>
        {
          'Think about these questions and choose which of the available products you want to purchase to sell in your shop'
        }
      </p>
      <p>
        {
          'REMEMBER: These prices are what YOU pay to stock your store. Your customers will pay a different price'
        }
      </p>
      <p>{'You can only spend up to your budget limit'}</p>
      <p>
        {
          "I'll be using some special words that are worth knowing when running your own store. I've made these bold so they standout. You can click on these at any time to learn more about what they mean"
        }
      </p>
    </div>
  )
}

export default StockInfo
