This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


আমার একটা Next.js LMS (Learning Management System) project আছে।

## Project Info
- Project Name: EAAC (Excellence Academic & Admission Coaching)
- Location: F:\EAAC-app\lms-app
- Next.js: 16.2.6 (App Router)

## Tech Stack
- Framework: Next.js 16 (App Router)
- Database: PostgreSQL
- ORM: Prisma 7
- Auth: NextAuth.js v5 (beta)
- Styling: Tailwind CSS
- Video: YouTube Embed

## Important Notes
- Next.js 16 এ params কে await করতে হয়:
  const { id } = await params;
- Prisma Client setup: @prisma/client/edge + @prisma/extension-accelerate
- middleware.ts deprecated, proxy.ts use করতে হয়
- Auth file: /auth.ts (root এ)
- Prisma file: /lib/prisma.ts

## Folder Structure
lms-app/
├── app/
│   ├── page.tsx                          ← Landing page (Homepage)
│   ├── login/
│   │   └── page.tsx                      ← Login page
│   ├── register/
│   │   └── page.tsx                      ← Register page
│   │
│   ├── courses/                          ✨ নতুন
│   │   └── page.tsx                      ← Public courses list
│   ├── about/                            ✨ নতুন
│   │   └── page.tsx                      ← About page
│   ├── contact/                          ✨ নতুন
│   │   └── page.tsx                      ← Contact page
│   │
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth]/
│   │   │       └── route.ts
│   │   ├── register/
│   │   │   └── route.ts
│   │   ├── progress/
│   │   │   └── route.ts
│   │   └── admin/
│   │       └── courses/
│   │           ├── route.ts              ← GET, POST
│   │           └── [courseId]/
│   │               ├── route.ts          ← GET, PATCH, DELETE
│   │               └── modules/
│   │                   ├── route.ts      ← POST
│   │                   └── [moduleId]/
│   │                       ├── route.ts  ← DELETE
│   │                       └── videos/
│   │                           ├── route.ts          ← GET, POST
│   │                           └── [videoId]/
│   │                               └── route.ts      ← PATCH, DELETE
│   │
│   ├── admin/
│   │   ├── layout.tsx                    ← Admin sidebar layout
│   │   ├── page.tsx                      ← Admin dashboard
│   │   ├── courses/
│   │   │   ├── page.tsx                  ← Course list
│   │   │   ├── new/
│   │   │   │   └── page.tsx              ← New course
│   │   │   └── [courseId]/
│   │   │       ├── page.tsx              ← Edit course
│   │   │       └── modules/
│   │   │           ├── page.tsx          ← Module list
│   │   │           └── [moduleId]/
│   │   │               └── videos/
│   │   │                   └── page.tsx  ← Video list + lock/unlock
│   │   └── users/
│   │       └── page.tsx
│   │
│   └── dashboard/
│       ├── layout.tsx                    ← Navbar layout
│       ├── page.tsx                      ← Student home
│       ├── courses/
│       │   ├── page.tsx                  ← Course list
│       │   └── [courseId]/
│       │       ├── page.tsx              ← Course detail + module list
│       │       └── watch/
│       │           └── [videoId]/
│       │               └── page.tsx      ← Video player
│       └── progress/
│           └── page.tsx                  ← Progress tracking
│
├── components/
│   └── VideoPlayer.tsx
│
├── lib/
│   └── prisma.ts
│
├── prisma/
│   └── schema.prisma
│
├── auth.ts
└── proxy.ts

## Database Schema (Prisma)
- User: id, name, email, password, role (ADMIN/STUDENT)
- Course: id, title, description, thumbnail, isPublished
- Module: id, title, order, courseId
- Video: id, title, youtubeId, order, duration, isLocked, moduleId
- VideoProgress: id, isCompleted, watchedAt, userId, videoId

## Color Scheme (EAAC Brand)
const colors = {
  background: "#F4F8FF",
  primary: "#0047FF",
  secondary: "#0066FF",
  accent: "#00AEEF",
  dark: "#021B44",
  card: "#FFFFFF",
  border: "#B7D4FF",
  text: "#0F172A",
  lightText: "#64748B",
};

## Completed Phases
✅ Phase 1 — Project Setup (Next.js + Prisma + PostgreSQL)
✅ Phase 2 — Database Schema Design
✅ Phase 3 — Authentication (NextAuth.js v5)
✅ Phase 4 — Admin Panel (Course/Module/Video CRUD)
✅ Phase 5 — Student Dashboard (Module list + Video player)
✅ Phase 6 — Video Lock/Unlock System
✅ Phase 7 — Progress Tracking
✅ Phase 8 — UI Polish (Tailwind)

## Features
- Admin Panel: Course/Module/Video CRUD, Video Lock/Unlock
- Student Panel: Course list, Video player, Progress tracking
- Auth: Email/Password login, JWT session, Role-based access
- Video: YouTube embed, Mark as complete
- UI: EAAC brand colors, Glassmorphism navbar, Avatar

আমি এই project এ [এখানে তোমার change লেখো] করতে চাই।


