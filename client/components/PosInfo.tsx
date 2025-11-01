import moe from '../images/MOE-imageholder.png'
import { useState } from 'react'

function PosInfo() {
  const infoSlides = [
    'Have some fun playing shop keeper with class mates or friends as customers. Sell your available stock',
    'When your finished or sold out of stock, click the CLOSE & CASHUP button to see a summary of your store sales',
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
    <div className="pos-container-2">
      <div className="section-row">
        <div>
          <img className="moe-small" src={moe} alt={'moe'}></img>
          <div className="button-row">
            <button onClick={handlePrev}>{'<'}</button>
            <button onClick={handleNext}>{'>'}</button>
          </div>
        </div>
        <div className="info-container-4">
          <header>
            <h2>{"Let's make some sales!"}</h2>
          </header>
          <main className="section-info-slide-1">
            <p>{infoSlides[currentSlide]}</p>
          </main>
        </div>
      </div>
    </div>
  )
}

export default PosInfo
