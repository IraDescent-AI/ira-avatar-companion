# OpenClaw Activity Status Avatar Desktop Companion

*Inspired by the Ginger Desktop Cat tutorial*

## Concept

A desktop companion app that represents Ira - a little avatar/blob that:
- Lives on your desktop
- Follows your cursor
- Shows what Ira is doing in real-time
- Provides fun, ambient awareness of agent activity

## Reference Video Transcript

> "I build a cat that lives on my desktop. And I don't even know how to code. Let me show you how I did this. I usually start in Figma and that's exactly what I did here. But before touching any line of code, I ask Claude to help me plan. Once the steps and the plans are clear, I start designing in Figma. And let's call my cat Ginger. Then I prepare an either pose or walking, sleeping, eating, and I make sure I turn on Figma's MCP server. Then I just start Claude with the newest model, Opus 4.5. It's supposedly the best coding model out there right now. It's creating the app structure, the animation logic, all from my one single prompt. It shows me exactly what's going to create and also ask for permission too. So I stay in control the whole time. And within minutes, that's him. That's Ginger. My designs from Figma walking on my desktop. He's following my cursor around. I can make him sleep. I can make him eat."

## Architecture

```
avatar-companion/
├── src/
│   ├── main/           # Electron main process
│   │   ├── index.ts    # App entry, window management
│   │   └── tray.ts     # System tray integration
│   ├── renderer/       # Frontend
│   │   ├── App.tsx     # Main component
│   │   ├── Avatar.tsx  # Avatar with animations
│   │   └── styles/     # CSS animations
│   └── shared/
│       └── types.ts    # Shared types
├── assets/
│   ├── sprites/        # Avatar states (idle, working, thinking, sleeping)
│   └── icons/          # App icons
├── package.json
├── electron-builder.json
└── README.md
```

## Avatar States

| State | Trigger | Visual |
|-------|---------|--------|
| **Idle** | No activity | Gentle floating/breathing |
| **Working** | Task in progress | Active animation, sparkles |
| **Thinking** | Waiting for response | Pulsing, contemplative |
| **Sleeping** | Nighttime/no heartbeat | Zzz animation |
| **Alert** | Notification | Bounce, glow |
| **Following** | Cursor movement | Follows cursor smoothly |

## Integration with OpenClaw

The avatar connects to OpenClaw Gateway to get real-time status:

```typescript
// Poll OpenClaw gateway for status
const getAgentStatus = async () => {
  // Check last heartbeat
  // Check active sessions
  // Check if currently processing
  return { state: 'working' | 'idle' | 'sleeping' | 'thinking' }
}
```

## Tech Stack

- **Electron** - Cross-platform desktop app
- **React** - UI components
- **Framer Motion** - Smooth animations
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling

## Design Approach

Following the Ginger tutorial approach:
1. Design avatar poses in Figma (or use procedural animations)
2. Export as SVG/PNG sprites
3. Implement state machine for transitions
4. Connect to OpenClaw API for real-time status

## Character Concept

For Ira, considering:
- **Mermaid emoji origin** (🧜🏻‍♀️) suggests ethereal, flowing form
- Could be a glowing orb, water-like blob, or abstract entity
- Color palette: purples, soft blues (matching Ira's vibe)
- Gentle, thoughtful movements (not hyperactive)

## MVP Features

- [ ] Electron app that stays on top
- [ ] Single animated avatar (idle state)
- [ ] Follows cursor on hover
- [ ] System tray integration
- [ ] Polls OpenClaw status every 30s
- [ ] Changes state based on activity

## Future Ideas

- Speech bubbles showing current task
- Click to open OpenClaw chat
- Drag to reposition
- Multiple personality modes
- Ambient sounds (optional)
