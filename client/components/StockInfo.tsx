import { useState } from 'react'
import moe from '../images/MOE-imageholder.png'

interface StockInfoProps {
  stockName: string
}

function StockInfo({ stockName }: StockInfoProps) {
  const infoSlides = [
    "The fun part about owning your own store is that you get to choose what you want to have in it. Here's some important questions to ask yourself before buying stock that you can sell to customers...",
    'Which products do you think customers will enjoy the most?',
    'Which products do you think are value for money and worth buying? Are they cheap so you can buy a lot? Are they more expensive but something you think will make your store special?',
    'Do you want a range of different products or do you want to sell only a couple of items?',
    'Think about these questions and spend your budget to purchase stock for your store. REMEMBER: These prices are what YOU pay to stock your store. Your customers will pay a different price',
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
    <div className="section-info">
      <header>
        <img className="moe-small" src={moe} alt={'moe'}></img>
        <h3>{`You've decided to sell ${stockName} - that's awesome!`}</h3>
      </header>
      <main className="section-info-slide-0">
        <p>{infoSlides[currentSlide]}</p>
      </main>
      <p>{`${currentSlide + 1} / ${infoSlides.length}`}</p>
      <div>
        <button onClick={handlePrev}>{'<'}</button>
        <button onClick={handleNext}>{'>'}</button>
      </div>
    </div>
  )
}

export default StockInfo

//new learning - slides within div
//set content in an array per slide
//using slide state and onClick functions we can render each 'slide' by resetting state with next index in the array
