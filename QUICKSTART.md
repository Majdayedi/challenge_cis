# Quick Start Guide

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- pnpm 9+ (install: `npm install -g pnpm`)

### Installation & Running

```powershell
# Install all dependencies
pnpm install

# Start both servers (run in separate terminals)
# Terminal 1 - Backend API
cd apps/api
pnpm dev

# Terminal 2 - Frontend
cd apps/web
pnpm dev
```

### Access Points
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000/api
- **API Docs (Swagger)**: http://localhost:4000/api/docs

## 📁 Project Structure

```
storybook-3d-monorepo/
├── apps/
│   ├── api/              # Nest.js backend (port 4000)
│   └── web/              # Next.js frontend (port 3000)
├── packages/
│   ├── models/           # Shared TypeScript types
│   ├── engine/           # Branching story logic
│   └── ui/               # Shared React components
└── README.md             # Full documentation
```

## 🎮 Features Implemented

✅ Interactive 3D landing scene with floating island
✅ Branching narrative system with stats (Courage, Logic, Kindness)
✅ Multiple story endings based on choices
✅ Kid-friendly UI with bright colors and large touch targets
✅ Fully responsive design with Tailwind CSS
✅ API with Swagger documentation
✅ Docker-ready with docker-compose
✅ Settings and Credits pages
✅ Smooth animations with Framer Motion

## 🔧 Common Commands

```powershell
# Build all packages
pnpm build

# Run tests
pnpm test

# Lint code
pnpm lint

# Format code
pnpm format

# Clean build artifacts
pnpm clean

# Start with Docker
docker-compose up --build
```

## 🎨 Customization

### Adding a New Story
1. Create JSON file in `apps/api/src/stories/demo/your-story.json`
2. Register in `apps/api/src/stories/stories.service.ts`
3. Access at `/play/your-story-id`

### Replacing 3D Island Model
1. Place `.glb` file in `apps/web/public/models/`
2. Use `useGLTF` from `@react-three/drei` in `Island.tsx`
3. See README.md for full instructions

### Adding Sound Effects
1. Place audio files in `apps/web/public/sounds/`
2. Create `useSound` hook (see README)
3. Trigger on user interactions

## 🐛 Troubleshooting

**Port already in use?**
```powershell
# Kill process on port 4000
Get-Process -Id (Get-NetTCPConnection -LocalPort 4000).OwningProcess | Stop-Process -Force
```

**Dependencies not found?**
```powershell
pnpm install
pnpm --filter @storybook-3d/models build
pnpm --filter @storybook-3d/engine build
```

**Frontend not connecting to API?**
- Ensure backend is running on port 4000
- Check `next.config.mjs` rewrites configuration
- Verify CORS is enabled in `apps/api/src/main.ts`

## 📚 Learn More

See the full [README.md](./README.md) for:
- Complete API documentation
- Advanced customization guides
- Production deployment instructions
- Contributing guidelines

---

**Happy coding!** 🎭✨
