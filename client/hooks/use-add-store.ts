import { useMutation, useQueryClient } from '@tanstack/react-query'
import request from 'superagent'
import { StoreProfile } from '../../models/models.js'

const rootURL = new URL(`/api/v1`, document.baseURI)

export default function useAddStoreProfile() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: StoreProfile) => {
      const res = await request.post(`${rootURL}/stores`).send(data)
      return res.body
    },
    onSuccess: async () => {
      queryClient.invalidateQueries({ queryKey: ['store'] })
    },
  })
}
//reminder: await on its own gets value but does nothing with it. Needs a variable and return to hold values
