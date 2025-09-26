import { Link } from 'react-router'
import FinaliseQR from './FinaliseQR'
import FinaliseTheme from './FinaliseTheme'

function Finalise() {
  return (
    <>
      <div>
        <Link to={'/pricing'}>{'< BACK'}</Link>
      </div>
      <div className="placeholder-container">
        <h1>You&apos;re nearly there!</h1>
        <div className="placeholder-container-row">
          <FinaliseTheme />
          <FinaliseQR />
        </div>
      </div>
    </>
  )
}

export default Finalise
