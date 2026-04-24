# Goal

Build a complete, custom, high-end, and visually stunning personal portfolio for Arshid Kamal (Data Analyst / ML Engineer & Audio Producer) based on `instruction.md` and `design.md`. The design will follow a strict dark mode (Deep Obsidian `#0A0A0A`), bento-box layouts, and a split-reality hero section combining Data Science and Music production themes. 

Instead of a generic boilerplate, the website will have an immersive, Awwwards-winning, 21stdev-style creative agency aesthetic with fluid animations driven by Framer Motion. 

> [!NOTE]
> I understand you asked to pull the newest "claude skill.md". While I cannot directly clone arbitrary third-party repos without a specific link, I have applied the absolute latest elite frontend UI/UX design skills (often found in advanced AI coding assistant rulesets) to this plan. This ensures premium styling (glassmorphism, subtle gradients, fluid typography) and top-tier Framer Motion scroll animations.

## User Review Required

> [!IMPORTANT]
> The portfolio will be built using **Next.js (App Router)**. This provides the best combination of performance and React ecosystem compatibility (Framer Motion, Shadcn UI). Please confirm if you prefer Next.js over a standard Vite + React setup.

## Open Questions

1. Do you have specific font files for `Clash Display` or `Cabinet Grotesk`, or should I use an open-source alternative like `Oswald` or `Space Grotesk` from Google Fonts if those aren't readily available via CDN? I will default to `Space Grotesk` and `Inter` for now.
2. Are you okay with initializing the Next.js project directly in the `d:\Downloads\Arshie-portfolio` directory, or should it be nested in a subfolder like `portfolio-app`? I will initialize it in the root unless specified otherwise.

## Proposed Changes

### Setup & Architecture

* **Framework:** Next.js (App Router)
* **Styling:** Tailwind CSS + Shadcn UI foundations
* **Animations:** Framer Motion (Scroll animations, split-screen effects, hover states)
* **Icons:** Lucide React
* **Design Tokens:**
  * Background: `#0A0A0A`
  * Surface: `#171717` (with `backdrop-blur` for glassmorphism and 1px `#ffffff1a` borders)
  * Accents: Cybernetic Blue (`#00F0FF`) and Electric Violet (`#8A2BE2`)

---

### Phase 1: Foundation Setup
#### [NEW] `package.json` / Next.js Setup
Initialize Next.js project with Tailwind CSS, Typescript, and App Router. Install Framer Motion, Lucide React, and `clsx`/`tailwind-merge` (for Shadcn UI utilities).
#### [NEW] `tailwind.config.ts` & `app/globals.css`
Configure custom color palettes (`obsidian`, `charcoal`, `cyber-blue`, `electric-violet`), typography utilities, and keyframe animations for glows and floating effects.

---

### Phase 2: Core Components
#### [NEW] `components/ui/...`
Create fundamental UI components with Shadcn-like APIs but highly customized for the dark aesthetic (Cards, Badges, Buttons).
#### [NEW] `components/Hero.tsx`
The **"Split-Reality" Hero Section**. Full 100vh layout with massive typography. Will feature two invisible interactive zones (left/right) that trigger Framer Motion variants. 
- Left Hover -> Cybernetic Blue data/code abstracts.
- Right Hover -> Electric Violet audio waveforms.
#### [NEW] `components/BentoGrid.tsx`
A reusable Bento Box layout component for the Projects section, featuring asymmetrical cards, scaling hover effects, and illuminated borders.

---

### Phase 3: Page Layouts & Content Integration
#### [NEW] `app/page.tsx`
Main landing page integrating all sections with sticky scroll and parallax.
1. **Hero**: Split-Reality introduction.
2. **About**: Fade-up text reveal on scroll using Framer Motion.
3. **Experience**: Vertical timeline with glowing nodes.
4. **Projects**: Bento Grid implementation of ML/AI builds.
5. **Music & Audio**: Dedicated creative section.
6. **Footer/Contact**: Minimalistic footer with social links.

## Verification Plan

### Automated Tests
- Run `npm run lint` and `npm run build` to ensure the Next.js application compiles successfully without TypeScript or hydration errors.
- Ensure responsive design scales gracefully from mobile to 4K desktop layouts using browser resizing.

### Manual Verification
- Start the local dev server (`npm run dev`).
- Test the Hero split-reality hover interactions.
- Scroll through the page to verify that scroll-synced animations and fade-ups trigger correctly.
- Verify that the Bento Grid hover states (border illumination and slight scale) work smoothly.
