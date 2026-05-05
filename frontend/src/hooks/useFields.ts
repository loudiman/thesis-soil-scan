import { useQuery } from '@tanstack/react-query'
import client from '../api/client'
import type { Field } from '../types'

export function useFields() {
  return useQuery<Field[]>({
    queryKey: ['fields'],
    queryFn: () => client.get('/fields').then((r) => r.data),
  })
}

export function useField(id: number) {
  return useQuery<Field>({
    queryKey: ['fields', id],
    queryFn: () => client.get(`/fields/${id}`).then((r) => r.data),
    enabled: !!id,
  })
}
