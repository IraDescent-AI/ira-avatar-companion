import { app, BrowserWindow, screen, Tray, Menu, nativeImage } from 'electron'
import path from 'path'

let mainWindow: BrowserWindow | null = null
let tray: Tray | null = null

// Avatar window configuration
const AVATAR_SIZE = 120
const AVATAR_OFFSET = 50 // Distance from cursor

function createWindow() {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize
  
  mainWindow = new BrowserWindow({
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    x: width - AVATAR_SIZE - 20,
    y: height - AVATAR_SIZE - 20,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: false,
    hasShadow: false,
    focusable: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  // Make window click-through except for the avatar
  mainWindow.setIgnoreMouseEvents(true, { forward: true })

  // Load the renderer
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173')
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'))
  }
}

function createTray() {
  // Create a simple icon (placeholder)
  const icon = nativeImage.createEmpty()
  tray = new Tray(icon)
  
  const contextMenu = Menu.buildFromTemplate([
    { label: 'Ira Desktop Companion', enabled: false },
    { type: 'separator' },
    { 
      label: 'Show Avatar', 
      type: 'checkbox', 
      checked: true,
      click: () => {
        if (mainWindow?.isVisible()) {
          mainWindow.hide()
        } else {
          mainWindow?.show()
        }
      }
    },
    { type: 'separator' },
    { label: 'Open OpenClaw', click: () => {
      // Could open web dashboard or trigger notification
    }},
    { type: 'separator' },
    { label: 'Quit', click: () => app.quit() }
  ])
  
  tray.setToolTip('Ira Desktop Companion')
  tray.setContextMenu(contextMenu)
}

// Follow cursor (optional feature)
function startCursorFollowing() {
  setInterval(() => {
    if (!mainWindow) return
    
    const cursorPos = screen.getCursorScreenPoint()
    const display = screen.getDisplayNearestPoint(cursorPos)
    const { width, height } = display.workAreaSize
    
    // Calculate position near cursor but not directly on it
    let x = cursorPos.x + AVATAR_OFFSET
    let y = cursorPos.y + AVATAR_OFFSET
    
    // Keep within screen bounds
    if (x + AVATAR_SIZE > width) x = cursorPos.x - AVATAR_SIZE - AVATAR_OFFSET
    if (y + AVATAR_SIZE > height) y = cursorPos.y - AVATAR_SIZE - AVATAR_OFFSET
    
    // Smooth movement (lerp)
    const currentBounds = mainWindow.getBounds()
    const newX = currentBounds.x + (x - currentBounds.x) * 0.1
    const newY = currentBounds.y + (y - currentBounds.y) * 0.1
    
    mainWindow.setPosition(Math.round(newX), Math.round(newY))
  }, 50)
}

app.whenReady().then(() => {
  createWindow()
  createTray()
  
  // Uncomment to enable cursor following
  // startCursorFollowing()
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})
