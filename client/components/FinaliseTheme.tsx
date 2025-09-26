import { useQuery } from '@tanstack/react-query'
import { Theme } from '../../models/models'
import { useOutletContext } from 'react-router'
import { getThemes } from '../apis/apiClient'

interface ThemeContext {
  setBgTheme: React.Dispatch<React.SetStateAction<string>>
}

function FinaliseTheme() {
  const { setBgTheme } = useOutletContext<ThemeContext>()

  const { data, isPending, error } = useQuery({
    queryKey: ['theme'],
    queryFn: () => getThemes(),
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
      <h3>{'Choose a different colour for your store (optional):'}</h3>
      {data.map((theme: Theme) => (
        <button
          key={theme.id}
          title={theme.description}
          className="placeholder-button-theme"
          style={{ backgroundColor: theme.hex }}
          onClick={() => {
            setBgTheme(theme.hex)
            console.log(theme.hex)
          }}
        ></button>
      ))}
    </div>
  )
}
export default FinaliseTheme
