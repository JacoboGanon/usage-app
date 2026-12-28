import { contextBridge, ipcRenderer, IpcRendererEvent } from 'electron'
import type { UsageUpdate, RecentUsagesData, UsageChartData, ProviderName, UsageFilterMode, ProviderFilter } from '../types/usage'

// Expose protected methods to the renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  // Usage API
  usage: {
    // Get current usage data
    getUsage: (): Promise<UsageUpdate> => ipcRenderer.invoke('get-usage'),

    // Set poll interval in milliseconds
    setPollInterval: (nextIntervalMs: number): Promise<number> => ipcRenderer.invoke('set-poll-interval', nextIntervalMs),

    // Subscribe to usage updates (called on the polling interval)
    onUpdate: (callback: (update: UsageUpdate) => void) => {
      const handler = (_event: IpcRendererEvent, update: UsageUpdate) => callback(update)
      ipcRenderer.on('usage-update', handler)
      // Return unsubscribe function
      return () => ipcRenderer.removeListener('usage-update', handler)
    },

    // Set Cursor session token
    setCursorToken: (token: string | null): Promise<boolean> => ipcRenderer.invoke('set-cursor-token', token),

    // Get Cursor session token
    getCursorToken: (): Promise<string | null> => ipcRenderer.invoke('get-cursor-token'),

    // Get recent usage data from local JSONL files with pagination and filtering
    getRecentUsages: (page?: number, pageSize?: number, filterMode?: UsageFilterMode, providers?: ProviderFilter): Promise<RecentUsagesData> => ipcRenderer.invoke('get-recent-usages', page, pageSize, filterMode, providers),

    // Get all usage data for charts (no pagination)
    getChartData: (filterMode?: UsageFilterMode, providers?: ProviderFilter): Promise<UsageChartData> => ipcRenderer.invoke('get-chart-data', filterMode, providers),

    // Refresh a specific provider's usage data
    refreshProvider: (provider: ProviderName): Promise<UsageUpdate> => ipcRenderer.invoke('refresh-provider', provider),

    // Reset session start time (for session cost tracking)
    resetSession: (): Promise<string> => ipcRenderer.invoke('reset-session')
  }
})
