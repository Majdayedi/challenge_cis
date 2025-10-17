# 🎮 Quest Isles - Cinematic Story Adventure

An epic, kid-friendly **3D interactive story game** featuring a friendly robot companion, branching narratives with moral choices, and a beautiful floating world. Built with Next.js, Three.js, and Nest.js.

![Tech Stack](https://img.shields.io/badge/Next.js-14-black?logo=next.js) ![Three.js](https://img.shields.io/badge/Three.js-R3F-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)

## ✨ Features

### 🤖 Robot Companion "Buddy"
- Animated 3D robot character with emotions and idle animations
- Speech bubble dialogue system with typewriter effect
- Reacts to player choices and guides the adventure

### 🎬 Cinematic Experience
- Smooth camera transitions between menu and gameplay
- Dynamic lighting and atmospheric effects
- Floating magical orbs and particle systems
- Progressive world that changes with story advancement

### 📖 Branching Narrative
- **Death Note-inspired moral dilemmas** (kid-friendly)
- Multiple story paths leading to different endings
- Stat system (Courage, Logic, Kindness) affected by choices
- Environmental cues that reflect decisions

### 🌍 3D World
- Multiple floating islands with low-poly aesthetic
- Animated ocean with wave effects
- Dynamic sky and cloud systems
- Smooth 60fps performance

## 🚀 Quick Start

```powershell
# Install dependencies
pnpm install

# Start backend (Terminal 1)
cd apps/api
pnpm dev

# Start frontend (Terminal 2)
cd apps/web
pnpm dev
```

**Access:**
- 🎮 Game: http://localhost:3000
- 🔌 API: http://localhost:4000/api
- 📚 Docs: http://localhost:4000/api/docs

## 🎮 How to Play

1. **Main Menu** - Experience the cinematic 3D menu with Buddy the robot
2. **Start Adventure** - Click to trigger smooth camera transition into the game
3. **Make Choices** - Read the story and select from colorful choice cards
4. **Watch Stats** - Your Courage, Logic, and Kindness values update
5. **Reach Endings** - Multiple endings based on your decisions

## 📁 Project Structure

```
quest-isles/
├── apps/
│   ├── web/                    # Next.js Frontend
│   │   ├── app/
│   │   │   ├── page.tsx       # Main Menu (3D Scene)
│   │   │   ├── game/          # Story Gameplay
│   │   │   ├── continue/      # Save/Load (WIP)
│   │   │   └── settings/      # Audio & Settings
│   │   ├── components/three/
│   │   │   ├── characters/
│   │   │   │   └── Robot.tsx  # Animated Robot Companion
│   │   │   ├── scenes/
│   │   │   │   ├── MainMenuScene.tsx   # 3D Main Menu
│   │   │   │   └── GameScene.tsx       # Story Environment
│   │   │   ├── ui/
│   │   │   │   └── SpeechBubble.tsx    # Dialogue System
│   │   │   └── world/
│   │   │       ├── FloatingIslands.tsx
│   │   │       ├── Ocean.tsx
│   │   │       ├── Particles.tsx
│   │   │       └── Trees.tsx
│   └── api/                    # Nest.js Backend
│       └── src/stories/demo/
│           ├── mystery-notebook.json
│           └── epic-quest.json # New cinematic story
├── packages/
│   ├── models/    # TypeScript types
│   ├── engine/    # Branching logic
│   └── ui/        # Shared components
```

## 🎨 Stories

### 1. The Crystal of Truth
**Epic Quest** - A moral dilemma about truth, secrets, and kindness
- 10 unique story nodes
- 6 different endings
- Choices affect Courage, Logic, and Kindness
- Death Note-inspired ethical questions (age-appropriate)

**Themes:**
- When is honesty the right choice?
- How do we balance justice and compassion?
- The weight of secrets vs. the power of truth

### 2. The Mysterious Notebook
**Classic Adventure** - Original demo story
- Simple branching narrative
- Perfect for testing

## 🎭 Robot Companion Features

### Emotions
- 😊 **Happy** - Default friendly state
- 🤔 **Thinking** - Contemplating choices
- 🎉 **Excited** - Celebrating good choices
- 😐 **Neutral** - Observing

### Animations
- Idle bobbing animation
- Eye blinking
- Antenna wobbling
- Talking animation (head wobble)
- Glowing chest light during speech

## 🎬 Cinematic Transitions

### Menu → Game
1. Player clicks "Start Adventure"
2. Transition overlay fades in
3. Camera smoothly flies toward robot
4. Scene fades to story environment
5. Robot introduces the adventure

### Between Story Nodes
1. Choice is selected
2. Camera subtly shifts position
3. Lighting adjusts to mood
4. New story text slides in

## 🎵 Audio System (Coming Soon)

- Background music with volume control
- Sound effects for:
  - Button clicks
  - Choice selections
  - Robot dialogue
  - Story transitions
  - Celebration effects
- Toggle mute/unmute
- Respects user preferences

## 💾 Progress System (Coming Soon)

- Auto-save to localStorage
- Multiple save slots
- Checkpoint system
- Resume from last choice
- Achievement tracking

## 🛠️ Technical Details

### Performance
- Optimized for 60fps on modern devices
- Lazy-loaded 3D scenes
- Efficient particle systems
- Smooth camera lerping

### Accessibility
- Large touch targets (48px+)
- High contrast text
- Keyboard navigation
- Respects `prefers-reduced-motion`
- Screen reader friendly UI

### Responsive Design
- Works on desktop, tablet, and mobile
- Adaptive UI layouts
- Touch and mouse support

## 📝 Creating New Stories

1. Create JSON file in `apps/api/src/stories/demo/your-story.json`:

```json
{
  "id": "your-story",
  "title": "Story Title",
  "synopsis": "Brief description",
  "startNodeId": "start",
  "stats": {
    "courage": { "label": "Courage", "initial": 1 }
  },
  "nodes": [
    {
      "id": "start",
      "title": "Opening",
      "text": "Your story begins...",
      "choices": [
        {
          "id": "c1",
          "label": "Choice text",
          "leadsTo": "next-node",
          "effects": { "courage": 1 }
        }
      ]
    }
  ]
}
```

2. Register in `apps/api/src/stories/stories.service.ts`:
```typescript
import yourStory from './demo/your-story.json';
this.stories.set('your-story', yourStory as Story);
```

3. Update camera positions in `GameScene.tsx` for scene progression

## 🎯 Roadmap

- [x] Animated robot companion
- [x] 3D main menu scene
- [x] Cinematic transitions
- [x] Branching story system
- [x] Choice cards UI
- [x] Speech bubble dialogue
- [x] Enhanced story (The Crystal of Truth)
- [ ] Audio system with music & SFX
- [ ] Progress persistence (localStorage)
- [ ] Multiple save slots
- [ ] Achievement system
- [ ] More stories (5+ adventures)
- [ ] Character customization
- [ ] Multiplayer voting mode

## 🤝 Contributing

We welcome contributions! Ideas for new stories, robot animations, or world elements are especially appreciated.

## 📄 License

MIT License - Built with ❤️ for curious minds

---

**🌟 Start your adventure at http://localhost:3000! 🌟**
