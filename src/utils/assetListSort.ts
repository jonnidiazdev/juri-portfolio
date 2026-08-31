import type { Asset } from '../types'

export type AssetSortKey = 'name' | 'ticker' | 'plPct'
export type AssetSortDir = 'asc' | 'desc'

export function compareAssetsByName(a: Asset, b: Asset): number {
  return (a.name || '').localeCompare(b.name || '', 'es', { sensitivity: 'base' })
}

export function compareAssetsByTicker(a: Asset, b: Asset): number {
  const tickerA = (a.symbol || '').trim()
  const tickerB = (b.symbol || '').trim()
  const byTicker = tickerA.localeCompare(tickerB, 'es', { sensitivity: 'base' })
  return byTicker !== 0 ? byTicker : compareAssetsByName(a, b)
}

export function nextAssetSort(
  currentKey: AssetSortKey,
  currentDir: AssetSortDir,
  clickedKey: AssetSortKey
): { key: AssetSortKey; dir: AssetSortDir } {
  if (clickedKey !== currentKey) {
    return { key: clickedKey, dir: clickedKey === 'plPct' ? 'desc' : 'asc' }
  }
  return { key: currentKey, dir: currentDir === 'asc' ? 'desc' : 'asc' }
}

export function sortAssets(
  assets: Asset[],
  key: AssetSortKey,
  dir: AssetSortDir,
  plPctById: Record<number, number>
): Asset[] {
  const sign = dir === 'asc' ? 1 : -1
  return [...assets].sort((a, b) => {
    if (key === 'plPct') {
      const pctA = plPctById[a.id] ?? 0
      const pctB = plPctById[b.id] ?? 0
      const diff = pctA - pctB
      if (diff !== 0) return diff * sign
      return compareAssetsByName(a, b)
    }
    if (key === 'ticker') {
      return compareAssetsByTicker(a, b) * sign
    }
    return compareAssetsByName(a, b) * sign
  })
}
