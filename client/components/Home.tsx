import moe from '../images/MOE-imageholder.png'

function Home() {
  return (
    <>
      <div className="placeholder-container">
        <img className="moe" src={moe} alt={'moe placeholder'}></img>
        <h3>Hi, I&apos;m MOE! [intro sentence]</h3>
      </div>
    </>
  )
}

export default Home
