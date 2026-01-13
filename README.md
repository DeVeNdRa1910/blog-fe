# Blog Frontend

A modern blog website built with Next.js, TypeScript, React TanStack Query, Framer Motion animations, and Tailwind CSS. Features an orange and black color scheme.

## Features

- 🎨 **Orange & Black Theme** - Modern, eye-catching design
- ⚡ **Next.js 16** - Latest Next.js with App Router
- 🔄 **React TanStack Query** - Efficient data fetching and caching
- 🎭 **Framer Motion** - Smooth animations throughout
- 💅 **Tailwind CSS** - Utility-first styling
- 📱 **Responsive Design** - Works on all devices
- 🔍 **TypeScript** - Type-safe development

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Data Fetching**: React TanStack Query
- **Animations**: Framer Motion
- **Fonts**: Geist Sans & Geist Mono

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Install dependencies:

```bash
npm install
```

2. **Create environment file:**

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Or manually create `.env.local` with:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

**Important:** Update the URL if your backend runs on a different port or host.

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
frontend/
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Home page with blog listing
│   ├── posts/
│   │   └── [id]/
│   │       └── page.tsx     # Blog post detail page
│   ├── providers.tsx        # TanStack Query provider
│   └── globals.css          # Global styles and theme
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── Footer.tsx           # Footer component
│   └── BlogCard.tsx         # Blog post card component
├── hooks/
│   ├── useBlogPosts.ts      # Hook for fetching blog posts
│   ├── useBlogPost.ts       # Hook for fetching single post
│   └── useAuth.ts           # Authentication hooks (login, signin, logout)
├── lib/
│   ├── api.ts               # API functions (currently using mock data)
│   ├── api/
│   │   └── auth.ts          # Authentication API functions
│   ├── validations/
│   │   └── auth.ts          # Zod validation schemas
│   └── markdown.ts          # Markdown parser utility
├── contexts/
│   └── AuthContext.tsx      # Authentication context provider
└── types/
    ├── blog.ts              # TypeScript types for blog data
    └── auth.ts              # TypeScript types for authentication
```

## Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

**Important:** 
- The `.env.local` file is gitignored for security
- Copy `.env.example` to `.env.local` and update the values as needed
- The API base URL is centralized in `lib/config.ts` and used by all API functions
- After creating `.env.local`, restart your development server for changes to take effect

### API Integration

The project includes authentication endpoints that connect to your FastAPI backend:

- **POST /auth/login** - User login
- **POST /auth/signin** - User registration

The blog post endpoints in `lib/api.ts` currently use mock data. To connect to your backend API:

1. Update `lib/api.ts` with your actual API endpoints
2. The authentication token is automatically included in API requests via the `getHeaders()` function

### Theme Colors

The orange and black theme is configured in `app/globals.css`:

- **Orange Primary**: `#ff6b35`
- **Orange Secondary**: `#ff8c5a`
- **Orange Dark**: `#cc5529`
- **Black Primary**: `#000000`
- **Black Secondary**: `#1a1a1a`
- **Black Tertiary**: `#2d2d2d`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Features in Detail

### Authentication

- **Login** (`/login`) - User authentication with email and password
- **Sign Up** (`/signin`) - User registration with name, email, and password
- **Zod Validation** - Form validation using Zod schemas
- **Auth Context** - Global authentication state management
- **Protected Routes** - Token-based authentication
- **Auto Token Injection** - Authentication tokens automatically included in API requests

### Animations

- Page transitions with Framer Motion
- Hover effects on cards and buttons
- Staggered animations for blog post listings
- Smooth scroll animations

### Data Fetching

- React TanStack Query for efficient data management
- Automatic caching and refetching
- Loading and error states handled

### Responsive Design

- Mobile-first approach
- Responsive grid layouts
- Adaptive typography

## Next Steps

1. Connect to your FastAPI backend
2. Add authentication if needed
3. Implement search functionality
4. Add pagination for blog posts
5. Add comments section
6. Implement admin panel for content management

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React TanStack Query](https://tanstack.com/query/latest)
- [Framer Motion](https://www.framer.com/motion/)
- [Tailwind CSS](https://tailwindcss.com/docs)
