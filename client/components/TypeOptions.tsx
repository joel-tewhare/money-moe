import { useQuery } from '@tanstack/react-query'
import { useNavigate, useOutletContext } from 'react-router'
import { getTypes } from '../apis/apiClient'
import { Type } from '../../models/models'

interface OptionContext {
  setOption: React.Dispatch<
    React.SetStateAction<{
      id: number
      type: string
      description: string
    } | null>
  >
}

function TypeOptions() {
  const { setOption } = useOutletContext<OptionContext>()
  const navigate = useNavigate()

  const { data, isPending, error } = useQuery({
    queryKey: ['types'],
    queryFn: () => getTypes(),
  })
  console.log(data)

  if (isPending) {
    return <p>Loading...</p>
  }

  if (error) {
    return <p>{error.message}</p>
  }

  if (!data) {
    return <p>Options Not Found</p>
  }

  return (
    <>
      <div className="container-row">
        {data.map((option: Type) => (
          <button
            className="type-button"
            onClick={() => {
              setOption({
                id: option.id,
                type: option.type,
                description: option.description,
              })
              navigate('/stock')
            }}
            key={option.id}
          >
            <img
              className="type-icon"
              src={`/images/${option.type}-imageholder.png`}
              alt={`${option.type} option`}
            />
            <p className="action-button">{option.description}</p>
          </button>
        ))}
      </div>
    </>
  )
}

export default TypeOptions
