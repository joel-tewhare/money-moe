import FinaliseQR from './FinaliseQR'
import FinaliseTheme from './FinaliseTheme'

function Finalise() {
  return (
    <>
      <div className="placeholder-container">
        <h1>You&apos;re nearly there!</h1>
        <FinaliseTheme />
        <FinaliseQR />
      </div>
    </>
  )
}

export default Finalise
