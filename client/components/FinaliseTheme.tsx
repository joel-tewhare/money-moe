import { useQuery } from '@tanstack/react-query'
import { Theme } from '../../models/models'
import { getAllThemes } from '../../store'
import { useOutletContext } from 'react-router'

interface ThemeContext {
  bgTheme: string
  setBgTheme: React.Dispatch<React.SetStateAction<string>>
}

function FinaliseTheme() {
  const { bgTheme, setBgTheme } = useOutletContext<ThemeContext>()

  const { data, isPending, error } = useQuery({
    queryKey: ['theme', bgTheme],
    queryFn: () => getAllThemes(),
  })
  console.log(data)

  if (isPending) {
    return <p>Loading...</p>
  }

  if (error) {
    return <p>{error.message}</p>
  }

  if (!data) {
    return <p>Theme not found</p>
  }

  return (
    <div className="placeholder-section-row">
      {data.map((chosen: Theme) => (
        <button
          key={chosen.id}
          className="placeholder-button-row"
          color={chosen.hex}
          onClick={() => {
            setBgTheme(chosen.hex)
            console.log(chosen.hex)
          }}
        ></button>
      ))}
    </div>
  )
}
export default FinaliseTheme
