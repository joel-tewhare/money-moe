import { useNavigate, useOutletContext } from 'react-router'
import moe from '../images/MOE-imageholder.png'

interface NameContext {
  name: string
  setName: React.Dispatch<React.SetStateAction<string>>
}

function Home() {
  const { name, setName } = useOutletContext<NameContext>()
  //reminder: a variable is how we set context props rather than as function parameters
  const navigate = useNavigate()

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    setName(value)
  }
  //reminder: handleChange updates name state with every key 'event' (every time a character is typed by the user)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (name !== '') {
      event.preventDefault() //reminder: this prevents a page reload

      // TO DO - add database function here to write new database 'name' entry

      navigate('/type')
    }
  }

  return (
    <>
      <div className="placeholder-container">
        <img className="moe" src={moe} alt={'moe placeholder'}></img>
        <h3>Hi, I&apos;m MOE! [intro sentence]</h3>
        <form onSubmit={handleSubmit}>
          <input
            onChange={handleChange}
            type="text"
            placeholder="Your Name"
            value={name}
          />
          <button disabled={!name.trim()}>{'Open New Store'}</button>
        </form>
      </div>
    </>
  )
}

export default Home

//reminder: disabled function blocks submit unless there's text, .trim doesn;t allow blank spaces to be saved either. The if inside handleSubmit also checks for truthiness of a name state

//new learning: wrapping the input in the form element means it can trigger the handleSubmit automatically if the user presses enter at the end of typing
