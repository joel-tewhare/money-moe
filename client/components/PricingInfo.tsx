import { useOutletContext } from 'react-router'
import moe from '../images/MOE-imageholder.png'
import { useState } from 'react'

interface NameContext {
  name: string
}

function PriceInfo() {
  const { name } = useOutletContext<NameContext>()

  const infoSlides = [
    'The retail price is what customers pay you for goods. These prices are higher than what you paid. That way, if you sell something, you make some extra money or profit.',
    'Think carefully - set a price high, you can make more profit but the product might seem too expensive. Set a price too low, you might lose the chance to make a good profit.',
    'Set your retail prices for all of your products. TIP: ask yourself - would my customer be happy paying this price? Would I be happy paying this price?',
    "There is a MARKUP CALCULATOR below. The markup shows the % you're increasing the price by above the cost. The higher the % the more potential profit you can make",
  ]

  const [currentSlide, setCurrentSlide] = useState(0)

  const handleNext = () => {
    if (currentSlide < infoSlides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    }
  }

  const handlePrev = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  return (
    <div className="section-info-small">
      <header>
        <img className="moe-small" src={moe} alt={'moe'}></img>
        <h3>{`OK ${name}, time to price your goods`}</h3>
      </header>
      <main className="section-info-slide-1">
        <p>{infoSlides[currentSlide]}</p>
      </main>
      <div className="button-row">
        <p>{`${currentSlide + 1} / ${infoSlides.length}`}</p>
        <button onClick={handlePrev}>{'<'}</button>
        <button onClick={handleNext}>{'>'}</button>
      </div>
    </div>
  )
}

export default PriceInfo
