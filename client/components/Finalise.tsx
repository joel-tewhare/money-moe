import { Link } from 'react-router'
import FinaliseQR from './FinaliseQR'
import FinaliseTheme from './FinaliseTheme'
import moe from '../images/MOE-imageholder.png'
import CreateStoreButton from './CreateStoreButton'

function Finalise() {
  return (
    <>
      <div>
        <Link to={'/pricing'}>{'< BACK'}</Link>
      </div>
      <div className="placeholder-container">
        <img className="moe" src={moe} alt={'moe'}></img>
        <h1>You&apos;re nearly there!</h1>
        <div className="placeholder-container-row">
          <FinaliseTheme />
          <FinaliseQR />
        </div>
        <CreateStoreButton />
      </div>
    </>
  )
}

export default Finalise
