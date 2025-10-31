import { Link, useOutletContext } from 'react-router'
import TypeOptions from './TypeOptions'
import moe from '../images/MOE-imageholder.png'

interface NameContext {
  name: string
}

function Type() {
  const { name } = useOutletContext<NameContext>()

  return (
    <>
      <div className="page-container-0">
        <header>
          <div className="container-row">
            <img className="moe-small" src={moe} alt={'moe placeholder'}></img>
            <h1>{`Hi ${name}`}</h1>
          </div>
          <h1>Let&apos;s set up your store!</h1>
        </header>
        <main className="options">
          <h2>What kind of products do you want to sell?</h2>
          <TypeOptions />
        </main>
        <div className="back-next-row">
          <div className="nav-button">
            <Link to={'/type'}>{'< BACK'}</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Type
