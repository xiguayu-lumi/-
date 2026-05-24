# Personal Portfolio Web Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a clean, modern, Chinese-first personal portfolio website for a student candidate targeting AI visual, AIGC content, product operations, content planning, and creative product internships.

**Architecture:** Use the Next.js App Router with a single landing page composed from small section components. Keep content in data files so the user can replace projects, skills, and timeline entries without editing layout code. Use Tailwind CSS for styling, Framer Motion for subtle entry animation, and a small reusable section/card system to keep the codebase easy to extend.

**Tech Stack:** Next.js, TypeScript, Tailwind CSS, Framer Motion, Lucide React

---

### Task 1: Scaffold the app shell and shared config

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `postcss.config.mjs`
- Create: `tsconfig.json`
- Create: `src/app/layout.tsx`
- Create: `src/app/globals.css`

- [ ] **Step 1: Define the app shell and Tailwind entry point**

```tsx
// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Your Name | Portfolio",
  description: "AI × Visual × Product Thinking portfolio.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: Run the dev server bootstrap check**

Run: `npm run dev`
Expected: Next.js starts without config errors.

- [ ] **Step 3: Commit**

```bash
git add package.json next.config.ts postcss.config.mjs tsconfig.json src/app/layout.tsx src/app/globals.css
git commit -m "chore: scaffold nextjs portfolio shell"
```

### Task 2: Add reusable content data

**Files:**
- Create: `src/data/projects.ts`
- Create: `src/data/profile.ts`

- [ ] **Step 1: Define the project data array**

```ts
export const projects = [
  {
    id: "ai-001",
    title: "Project Title",
    category: "AI Visual Experiments",
    year: "2025",
    role: "Concept / Visual / Prompt",
    tools: ["Midjourney", "Figma", "Photoshop"],
    description: "Placeholder description for a future project.",
    challenge: "What needed to be solved.",
    process: "How the work was explored.",
    outcome: "What was learned or produced.",
    images: ["/placeholder-1.png"],
  },
];
```

- [ ] **Step 2: Add profile data for about, skills, timeline, and contacts**

```ts
export const aboutCards = [
  {
    title: "风景园林",
    description: "空间审美与方案表达",
  },
];
```

- [ ] **Step 3: Run TypeScript check through the app build**

Run: `npm run build`
Expected: build fails only if page/components are still missing, not because of data typing.

### Task 3: Build the homepage sections

**Files:**
- Create: `src/app/page.tsx`
- Create: `src/components/section-heading.tsx`
- Create: `src/components/motion-section.tsx`
- Create: `src/components/project-card.tsx`
- Create: `src/components/timeline-item.tsx`
- Create: `src/sections/hero.tsx`
- Create: `src/sections/about.tsx`
- Create: `src/sections/works.tsx`
- Create: `src/sections/skills.tsx`
- Create: `src/sections/resume.tsx`
- Create: `src/sections/contact.tsx`

- [ ] **Step 1: Compose the page from the section modules**
- [ ] **Step 2: Add responsive Tailwind layout and subtle Framer Motion reveal**
- [ ] **Step 3: Verify the page reads clearly on desktop and mobile**

Run: `npm run dev`
Expected: homepage renders with hero, about, works, skills, resume, contact, and footer.

### Task 4: Polish, verify, and finalize

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/components/*`
- Modify: `src/sections/*`

- [ ] **Step 1: Tune spacing, typography, and placeholder blocks**
- [ ] **Step 2: Check for mobile overflow and text wrapping**
- [ ] **Step 3: Run lint and build**

Run: `npm run lint`
Run: `npm run build`
Expected: both commands pass.

- [ ] **Step 4: Finalize with a concise change summary**

```bash
git status --short
```

Expected: only the intended portfolio files are modified.
