//use props to bring in name state to personalise greeting
//create separate component that displays options
//create back button that returns to home ('/')

import { Link, useOutletContext } from 'react-router'
import TypeOptions from './TypeOptions'

interface NameContext {
  name: string
}

function Type() {
  const { name } = useOutletContext<NameContext>()

  return (
    <>
      <div className="placeholder-container">
        <div>
          <Link to={'/'}>{'< BACK'}</Link>
        </div>
        <h1>{`Hi ${name}`}</h1>
        <h2>Let&apos;s set up your stall!</h2>
        <h3>What kind of products do you want to sell?</h3>
        <TypeOptions />
      </div>
    </>
  )
}

export default Type
