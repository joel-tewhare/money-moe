import TypeOptions from './TypeOptions'

function Type() {
  return (
    <>
      <div className="placeholder-container">
        <h1>Hi[name]</h1>
        <h2>Let&apos;s set up your stall!</h2>
        <h3>What kind of products do you want to sell?</h3>
        <TypeOptions />
      </div>
    </>
  )
}

export default Type
