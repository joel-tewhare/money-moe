import { Link } from 'react-router'
import FinaliseQR from './FinaliseQR'
import FinaliseTheme from './FinaliseTheme'
import moe from '../images/MOE-imageholder.png'
import CreateStoreButton from './CreateStoreButton'
import FinalisePreview from './FinalisePreview'

function Finalise() {
  return (
    <>
      <div className="page-container-2">
        <div className="container-row">
          <div className="finalise-container">
            <header>
              <img className="moe-small" src={moe} alt={'moe'}></img>
              <h1>You&apos;re nearly there!</h1>
            </header>
            <FinaliseTheme />
            <FinaliseQR />
          </div>
          <div className="preview-container">
            <FinalisePreview />
            <CreateStoreButton />
          </div>
        </div>
        <div>
          <Link to={'/pricing'}>{'< BACK'}</Link>
        </div>
      </div>
    </>
  )
}

export default Finalise
