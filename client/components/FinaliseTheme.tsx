import { useQuery } from '@tanstack/react-query'
import { Theme } from '../../models/models'
import { useOutletContext } from 'react-router'
import { getThemes } from '../apis/apiClient'

interface ThemeContext {
  bgTheme: string
  setBgTheme: React.Dispatch<React.SetStateAction<string>>
}

function FinaliseTheme() {
  const { bgTheme, setBgTheme } = useOutletContext<ThemeContext>()

  const { data, isPending, error } = useQuery({
    queryKey: ['theme', bgTheme],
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
      {data.map((theme: Theme) => (
        <button
          key={theme.id}
          className="placeholder-button"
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
