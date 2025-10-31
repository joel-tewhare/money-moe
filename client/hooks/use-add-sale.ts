import { useMutation, useQueryClient } from '@tanstack/react-query'
import request from 'superagent'
import { Checkout } from '../../models/models'

const rootURL = new URL(`/api/v1`, document.baseURI)

export default function useAddSale() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: Checkout) => {
      const res = await request.post(`${rootURL}/sales`).send(data)
      return res.body
    },
    onSuccess: async () => {
      queryClient.invalidateQueries({
        queryKey: ['sale'],
      })
    },
  })
}
