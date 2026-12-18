import { useMemo } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getPortfolioSnapshots, savePortfolioSnapshot } from '../services/portfolioSnapshots'
import { keepLatestSnapshotPerDay } from '../utils/portfolioSnapshot'
import type { PortfolioSnapshot, PortfolioSnapshotPayload } from '../types'

export function usePortfolioSnapshots(ownerId: string | null | undefined) {
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['portfolioSnapshots', ownerId],
    queryFn: () => getPortfolioSnapshots(ownerId!),
    enabled: !!ownerId,
  })

  const saveMutation = useMutation({
    mutationFn: (payload: PortfolioSnapshotPayload) => savePortfolioSnapshot(ownerId!, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolioSnapshots', ownerId] })
    },
  })

  const snapshots = useMemo(
    () => keepLatestSnapshotPerDay((query.data ?? []) as PortfolioSnapshot[]),
    [query.data]
  )

  return {
    snapshots,
    isLoading: query.isLoading,
    error: query.error,
    saveSnapshot: saveMutation.mutateAsync,
    isSaving: saveMutation.isPending,
    saveError: saveMutation.error,
  }
}
