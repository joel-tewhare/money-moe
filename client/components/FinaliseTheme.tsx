import { useQuery } from '@tanstack/react-query'
import { Theme } from '../../models/models'
import { useOutletContext } from 'react-router'
import { getThemes } from '../apis/apiClient'

interface ThemeContext {
  setTheme: React.Dispatch<
    React.SetStateAction<{
      id: number
      hex: string
      description: string
    }>
  >
}

function FinaliseTheme() {
  const { setTheme } = useOutletContext<ThemeContext>()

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
            setTheme({
              id: theme.id,
              hex: theme.hex,
              description: theme.description,
            })
            console.log(theme)
          }}
        ></button>
      ))}
    </div>
  )
}
export default FinaliseTheme
