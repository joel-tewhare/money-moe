//options data should be received via API, mapped to separate divs
//on click, option state should update, navigate to /stock

import { useQuery } from '@tanstack/react-query'
import { useNavigate, useOutletContext } from 'react-router'
import { getTypes } from '../apis/apiClient'
import { Type } from '../../models/models'

interface OptionContext {
  setOption: React.Dispatch<React.SetStateAction<number>>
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
      <div className="placeholder-container-row">
        {data.map((option: Type) => (
          <button
            className="placeholder-button"
            onClick={() => {
              setOption(option.id)
              navigate('/stock')
              console.log(option.id)
            }}
            key={option.id}
          >
            <img
              className="placeholder-icon"
              src={`/images/${option.type}-imageholder.png`}
              alt={option.type}
            />
            <p>{option.description}</p>
          </button>
        ))}
      </div>
    </>
  )
}

export default TypeOptions
