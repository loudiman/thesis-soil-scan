import { useQuery } from '@tanstack/react-query'
import client from '../api/client'

export function useBoundary(fieldId: number | null) {
  return useQuery({
    queryKey: ['map-layers', fieldId, 'boundary'],
    queryFn: () => client.get(`/map-layers/${fieldId}/boundary`).then((r) => r.data),
    enabled: !!fieldId,
  })
}

export function useNdviLayer(fieldId: number | null) {
  return useQuery({
    queryKey: ['map-layers', fieldId, 'ndvi'],
    queryFn: () => client.get(`/map-layers/${fieldId}/ndvi`).then((r) => r.data),
    enabled: !!fieldId,
  })
}

export function useYieldLayer(fieldId: number | null) {
  return useQuery({
    queryKey: ['map-layers', fieldId, 'yield'],
    queryFn: () => client.get(`/map-layers/${fieldId}/yield`).then((r) => r.data),
    enabled: !!fieldId,
  })
}
