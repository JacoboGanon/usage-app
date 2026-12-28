import type { UsageUpdate, RecentUsagesData, UsageChartData, ProviderName, UsageFilterMode, ProviderFilter } from './usage'

export interface ElectronAPI {
  usage: {
    getUsage: () => Promise<UsageUpdate>
    setPollInterval: (nextIntervalMs: number) => Promise<number>
    onUpdate: (callback: (update: UsageUpdate) => void) => () => void
    setCursorToken: (token: string | null) => Promise<boolean>
    getCursorToken: () => Promise<string | null>
    getRecentUsages: (page?: number, pageSize?: number, filterMode?: UsageFilterMode, providers?: ProviderFilter) => Promise<RecentUsagesData>
    getChartData: (filterMode?: UsageFilterMode, providers?: ProviderFilter) => Promise<UsageChartData>
    refreshProvider: (provider: ProviderName) => Promise<UsageUpdate>
  }
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI
  }
}
