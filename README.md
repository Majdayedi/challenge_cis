# 🎭 Storybook Isles - Interactive 3D Storytelling

A kid-friendly branching storytelling game with a whimsical Coastal-style 3D scene. Built with modern web technologies in a monorepo architecture.

![Tech Stack](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?logo=typescript)
![Three.js](https://img.shields.io/badge/Three.js-0.159-black?logo=three.js)
![Nest.js](https://img.shields.io/badge/Nest.js-10-red?logo=nestjs)

## ✨ Features

- 🎨 **Bright & Whimsical 3D Scenes** - Coastal-inspired interactive menu with Three.js
- 📖 **Branching Narratives** - Make choices that affect stats and story outcomes
- 🎯 **Kid-Friendly Design** - Large touch targets (48px+), bright colors, accessible UI
- 🏗️ **Monorepo Architecture** - Shared packages for types, logic, and UI components
- 🐳 **Docker Ready** - Complete containerization with docker-compose
- ♿ **Accessibility First** - Respects `prefers-reduced-motion`, high contrast, ARIA labels

## 🏗️ Architecture

```
storybook-3d-monorepo/
├── apps/
│   ├── web/          # Next.js 14 (App Router) frontend
│   │   ├── app/      # Routes and pages
│   │   ├── components/
│   │   │   └── three/ # 3D scene components
│   │   └── public/   # Static assets
│   └── api/          # Nest.js backend
│       └── src/
│           ├── stories/  # Story endpoints
│           └── progress/ # Save/load progress
├── packages/
│   ├── models/       # Shared TypeScript types
│   ├── engine/       # Branching logic helpers
│   └── ui/           # Shared React components
└── docker-compose.yml
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 20+ ([Download](https://nodejs.org/))
- **pnpm** 9+ (`corepack enable && corepack prepare pnpm@9.0.0 --activate`)
- **Docker** (optional, for containerized deployment)

### Installation

1. **Clone and install dependencies:**

```powershell
cd "c:\Users\User\Desktop\test game"
pnpm install
```

2. **Start development servers:**

```powershell
pnpm dev
```

This starts:
- 🌐 **Frontend**: http://localhost:3000
- 🔌 **Backend API**: http://localhost:4000/api
- 📚 **API Docs**: http://localhost:4000/api/docs

### Individual App Commands

```powershell
# Frontend only
cd apps/web
pnpm dev

# Backend only
cd apps/api
pnpm dev

# Build all packages
pnpm build

# Run tests
pnpm test

# Lint & format
pnpm lint
pnpm format
```

## 🐳 Docker Deployment

```powershell
# Build and run with docker-compose
docker-compose up --build

# Run in detached mode
docker-compose up -d

# Stop containers
docker-compose down
```

Access:
- Frontend: http://localhost:3000
- API: http://localhost:4000/api

## 📦 Package Overview

### `@storybook-3d/models`

Shared TypeScript types for stories, nodes, choices, and stats.

```typescript
import { Story, StoryNode, StoryChoice } from '@storybook-3d/models';
```

### `@storybook-3d/engine`

Branching logic utilities:

```typescript
import { getNode, applyEffects, canSelect } from '@storybook-3d/engine';
```

### `@storybook-3d/ui`

Shared React components (buttons, cards, etc.):

```typescript
import { Button } from '@storybook-3d/ui';
```

## 🎮 Usage

### Playing a Story

1. Navigate to http://localhost:3000
2. Click **"🎭 Start Story"** in the interactive 3D menu
3. Make choices to progress through the branching narrative
4. Stats (Courage, Logic, Kindness) update based on your decisions
5. Reach one of multiple endings!

### Adding a New Story

1. Create a JSON file in `apps/api/src/stories/demo/`:

```json
{
  "id": "your-story-id",
  "title": "Your Story Title",
  "synopsis": "A brief description",
  "startNodeId": "start",
  "nodes": [
    {
      "id": "start",
      "title": "Opening Scene",
      "text": "Your story begins...",
      "choices": [
        {
          "id": "c1",
          "label": "Choice text",
          "leadsTo": "next-node-id",
          "effects": { "courage": 1 }
        }
      ]
    }
  ],
  "stats": {
    "courage": { "label": "Courage", "initial": 1 }
  },
  "version": "1.0.0"
}
```

2. Register in `apps/api/src/stories/stories.service.ts`
3. Access at `/play/your-story-id`

## 🎨 Customizing the 3D Scene

### Replace Placeholder Island with GLB Model

1. Place your `.glb` file in `apps/web/public/models/island.glb`

2. Update `apps/web/components/three/island/Island.tsx`:

```tsx
import { useGLTF } from '@react-three/drei';

export function Island() {
  const { scene } = useGLTF('/models/island.glb');
  
  return (
    <primitive object={scene} position={[0, 0, 0]} scale={1.5} />
  );
}

// Preload the model
useGLTF.preload('/models/island.glb');
```

### Add Postprocessing Bloom

Install dependencies:

```powershell
cd apps/web
pnpm add @react-three/postprocessing postprocessing
```

Update `Scene.tsx`:

```tsx
import { EffectComposer, Bloom } from '@react-three/postprocessing';

// Inside <Canvas>
<EffectComposer>
  <Bloom luminanceThreshold={0.9} intensity={1.5} />
</EffectComposer>
```

## 🎵 Adding Sound Effects

1. Place audio files in `apps/web/public/sounds/`
2. Create a hook: `apps/web/hooks/useSound.ts`

```tsx
export function useSound(soundFile: string) {
  const play = () => {
    const audio = new Audio(`/sounds/${soundFile}`);
    audio.volume = 0.3;
    audio.play().catch(console.error);
  };
  return play;
}
```

3. Use in components:

```tsx
const playBoop = useSound('boop.mp3');

<button onClick={playBoop}>Click me!</button>
```

## 🧪 Testing

```powershell
# Run all tests
pnpm test

# Test specific package
pnpm --filter @storybook-3d/engine test

# Coverage report
pnpm test -- --coverage
```

## 📝 API Endpoints

### Stories

- `GET /api/stories` - List all story metadata
- `GET /api/stories/:id` - Get full story with all nodes

### Progress

- `GET /api/progress/:storyId` - Get saved progress
- `POST /api/progress` - Save current progress
- `DELETE /api/progress/:storyId` - Delete saved progress

**Swagger Docs**: http://localhost:4000/api/docs

## 🎯 Next Steps & Ideas

- [ ] Add confetti animation when reaching ending nodes
- [ ] Implement `/settings` page with localStorage persistence
- [ ] Add background music with volume controls
- [ ] Create more story chapters
- [ ] Add achievements/badges system
- [ ] Implement save slots (multiple save files)
- [ ] Add character customization
- [ ] Create story editor UI
- [ ] Add multiplayer story voting
- [ ] Internationalization (i18n) support

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Three.js** - 3D graphics
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for R3F
- **Framer Motion** - Smooth animations
- **Tailwind CSS** - Utility-first styling
- **Zustand** - State management (optional)

### Backend
- **Nest.js** - Progressive Node.js framework
- **TypeScript** - Type safety on the backend
- **Swagger** - Auto-generated API documentation
- **class-validator** - DTO validation

### Tooling
- **pnpm** - Fast, disk-efficient package manager
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Docker** - Containerization

## 🤝 Contributing

We welcome contributions! Please:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for learning and inspiration!

## 🌟 Credits

Built with ❤️ for curious minds and dreamers everywhere.

Special thanks to:
- The Three.js and React Three Fiber communities
- Coastal world's whimsical art style inspiration
- All the storytellers who inspire us

---

**Happy storytelling!** 📖✨

For questions or support, please open an issue on GitHub.
