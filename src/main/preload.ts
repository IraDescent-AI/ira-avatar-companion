import { contextBridge, ipcRenderer } from 'electron'

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Get OpenClaw status
  getStatus: () => ipcRenderer.invoke('get-status'),
  
  // Window controls
  hideWindow: () => ipcRenderer.send('hide-window'),
  showWindow: () => ipcRenderer.send('show-window'),
  
  // Position control
  setPosition: (x: number, y: number) => ipcRenderer.send('set-position', x, y),
  
  // Events from main process
  onStatusUpdate: (callback: (status: any) => void) => {
    ipcRenderer.on('status-update', (_event, status) => callback(status))
  }
})

// Type declaration for renderer process
declare global {
  interface Window {
    electronAPI: {
      getStatus: () => Promise<any>
      hideWindow: () => void
      showWindow: () => void
      setPosition: (x: number, y: number) => void
      onStatusUpdate: (callback: (status: any) => void) => void
    }
  }
}
