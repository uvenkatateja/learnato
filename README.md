# Learnato Discussion Forum - Frontend

Clean, modular React frontend for the Discussion Forum microservice.

## Architecture

Feature-based folder structure for scalability:

```
src/
├── features/          # Feature modules (posts, replies)
├── components/        # Shared components (layout, ui)
├── api/              # API client & types
├── hooks/            # React Query hooks
├── pages/            # Top-level pages
└── routes/           # Router config
```

## Quick Start

```bash
npm install
npm run dev
```

## Folder Structure

### Features (`src/features/`)
- **posts/** - Post management
  - `components/` - PostCard, PostList, CreatePostForm
  - `pages/` - HomePage, PostDetailPage, CreatePostPage
- **replies/** - Reply management
  - `components/` - ReplyCard, ReplyList, ReplyForm

### Components (`src/components/`)
- **layout/** - Header, MainLayout
- **ui/** - shadcn components (Button, etc.)

### API (`src/api/`)
- `ApiEndpoints.ts` - All API URLs
- `ApiRequest.ts` - HTTP client
- `types.ts` - TypeScript interfaces

### Hooks (`src/hooks/`)
- `useApi.ts` - React Query hooks for all API calls

## Core Features

- Create posts
- List posts (sorted by votes)
- View post details with replies
- Add replies
- Upvote posts
- Responsive UI
- Real-time updates (WebSocket ready)

## Tech Stack

- **React 19** + TypeScript
- **Tailwind CSS** + shadcn/ui
- **React Query** (TanStack)
- **React Router** v6
- **Socket.IO Client** (real-time)
- **Clerk** (authentication)

## Key Dependencies

```json
{
  "@tanstack/react-query": "^5.x",
  "react-router-dom": "^6.x",
  "socket.io-client": "^4.x",
  "@clerk/clerk-react": "^5.x"
}
```

## Component Examples

### PostCard
```tsx
import { PostCard } from '@/features/posts/components';

<PostCard post={post} onUpvote={handleUpvote} />
```

### CreatePostForm
```tsx
import { CreatePostForm } from '@/features/posts/components';

<CreatePostForm onSubmit={handleSubmit} />
```

## API Integration

All API calls use React Query hooks:

```tsx
import { usePosts, useCreatePost, useUpvotePost } from '@/hooks/useApi';

const { data: posts } = usePosts();
const createPost = useCreatePost();
const upvote = useUpvotePost();
```

## Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Touch-friendly UI
- Optimized for all devices

## Deployment

```bash
npm run build
```

Output: `dist/` folder ready for deployment

## Environment Variables

```env
VITE_API_URL=http://localhost:5000
VITE_CLERK_PUBLISHABLE_KEY=your_key
```

## Development

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Documentation

- [Folder Structure](./FOLDER_STRUCTURE.md)
- [API Reference](./API_REFERENCE.md)
- [Landing Page](./LANDING_PAGE.md)

## Hackathon Criteria

- **Architecture** - Modular, feature-based structure
- **UI/UX** - Responsive, intuitive design
- **Functionality** - All core features working
- **Innovation** - Real-time updates, clean code
- **Documentation** - Clear README, well-organized

Built for Learnato Hackathon
