import { useMutation, useQueryClient } from '@tanstack/react-query'
import request from 'superagent'
import { StoreProfile } from '../../models/models.js'

const rootURL = new URL(`/api/v1`, document.baseURI)

export default function useAddStoreProfile() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: StoreProfile) => {
      await request.post(`${rootURL}/stores`).send(data)
    },
    onSuccess: async () => {
      queryClient.invalidateQueries({ queryKey: ['store'] })
    },
  })
}
