# MASTER ARCHITECTURE & DESIGN SPECIFICATION
**Project:** Arshid Kamal - Dual Identity Portfolio (Data Science × Audio Production)
**Target Aesthetic:** Awwwards-Winning, High-End Creative Agency, Cinematic Dark Mode, Web3-adjacent minimalism.
**Vibe:** "Apple-like sleekness meets Cyberpunk neon."

---

## 1. TECH STACK & ARCHITECTURE
* **Framework:** Next.js (App Router) or React.
* **Styling:** Tailwind CSS (Strict adherence to utility classes. Do NOT invent arbitrary hex values inline without defining them in global tokens).
* **Animations:** Framer Motion (Crucial for scroll-tracking, parallax, and complex layout transitions).
* **Icons:** Lucide React.
* **UI Inspiration:** Shadcn UI (for primitive structure), 21stdev, linear.app (for lighting/glow effects).

---

## 2. DESIGN SYSTEM & TOKENS

### Typography
* **Primary/Body:** `Inter` or `Geist`. Must be highly legible, tracking slightly tight, weights ranging from 300 (light) to 500 (medium).
* **Display/Headers:** `Space Grotesk`, `Clash Display`, or `Cabinet Grotesk`. Must be used for massive, cinematic typography. Heavy weights (700-900), tight line-heights (`leading-[0.85]`).

### Color Palette (Must use Tailwind standard scales to prevent build errors)
* **Backgrounds:** * `bg-black` (Pure deep black for the main canvas).
  * `bg-neutral-900` to `bg-neutral-950` (For elevated card surfaces).
* **Accents ("The Neon"):** * Primary Data Accent: `cyan-400`
  * Primary Audio Accent: `purple-500`
  * *Rule:* These should primarily be used as `bg-clip-text` gradients, subtle glowing `box-shadows`, or low-opacity `bg-cyan-400/10` hover states. 
* **Text:** * `text-white` (For primary high-contrast headings).
  * `text-neutral-400` (For secondary body text to reduce eye strain).
* **Borders:** `border-white/10` (Ultra-subtle glassmorphic divisions).

---

## 3. ANIMATION PHYSICS & INTERACTION RULES

**Rule 1: No Static Cards.** Every interactive element must have a hover state. Use Framer Motion's `useMotionTemplate` and `useMotionValue` to create a "Mouse Spotlight" radial gradient effect that follows the cursor on Bento Grid cards.

**Rule 2: Parallax is Mandatory.**
The Hero section must utilize `useScroll` and `useTransform`. As the user scrolls down, the hero text should translate slightly on the Y-axis and fade out, while background elements scale up.

**Rule 3: Spring Physics over Linear Easing.**
Standard transitions look cheap. Use spring physics for entrance animations.
*Example:* `transition={{ type: "spring", stiffness: 100, damping: 20 }}`

**Rule 4: Scroll-Tracking.**
Timelines should not just appear; they should "draw" themselves. Connect a vertical line's `height` to the `useScroll` progress of its container.

---

## 4. COMPONENT BLUEPRINTS

### A. The Floating Glass Nav
* **Structure:** Fixed at `top-6`, `left-1/2`, `-translate-x-1/2`.
* **Style:** Pill-shaped, `backdrop-blur-xl`, `bg-white/5`, `border-white/10`.
* **Behavior:** Slides down from top on initial load.

### B. The Cinematic Hero
* **Layout:** `min-h-screen`, centered content.
* **Visuals:** Massive display text. "Engineering The Unseen." The words "The Unseen" must be a gradient from Cyan to Purple. 
* **Background:** A massive, highly blurred (`blur-[120px]`) radial gradient orb in the dead center to create ambient lighting.

### C. The Dynamic Timeline
* **Layout:** Left-aligned vertical line. Nodes pulse (`animate-pulse`).
* **Interaction:** The vertical line fills with a Cyan-to-Purple gradient as the user scrolls down the section.

### D. The Asymmetrical Bento Grid
* **Layout:** CSS Grid (`grid-cols-1 md:grid-cols-3`). Cards must have varying spans (e.g., one card takes 2 columns, another takes 1).
* **Surface:** `bg-neutral-950` with `border-white/10`.
* **Hover:** The Mouse Spotlight effect reveals a subtle cyan/purple glow behind the text and on the border.

---

## 5. CONTENT PAYLOAD (INJECT EXACTLY)

**Name:** Arshid Kamal
**Roles:** Data Analyst | Machine Learning Engineer | Audio Producer
**Location:** Kozhikode, Kerala, India

**[About Section]**
"I am an aspiring Data Analyst currently pursuing my M.Sc. in Computer Science (Data Analytics). Deeply passionate about turning data into actionable insights through Exploratory Data Analysis, machine learning, and predictive modeling. I complement this analytical mindset with my creative background as a musician and audio producer."

**[Experience Data]**
1. Data Analyst Intern @ CanData.ai, Bengaluru (Jan 2026 – March 2026).
   * Architected a PySpark data pipeline to ingest and process 33,666 video-level records from major news channels using the YouTube Data API.
   * Developed an XGBoost classification model achieving a 0.64 accuracy rate and 0.63 F1-score for audience engagement prediction.
   * Engineered advanced temporal and historical features to capture long-term channel performance trends.
2. Data Science Intern @ Luminar Technolab, Kochi (Feb 2024 – May 2024).
   * Executed end-to-end data preprocessing, EDA, and ML model development on real-world client datasets.

**[Projects - Data]**
1. YouTube Engagement Analytics & Prediction System (Python, PySpark, PostgreSQL, XGBoost).
2. Used Car Price Prediction System (Python, Pandas, Scikit-learn).
3. AI-Powered Career Guidance Chatbot (Python, Streamlit, PyPDF2, NLP).

**[Audio Production]**
1. Original Releases: Released the original single "PooveSem Poove" on Apple Music and Spotify (Dec 2023).
2. Live Performance: Member of "Vibez", securing first prize at Sarga '22. Served as Music Club Coordinator at Farook College.

---

## 6. STRICT AI EXECUTION DIRECTIVES
1. **DO NOT** output generic placeholder code. Write production-ready, fully responsive code.
2. **DO NOT** use inline arbitrary hex values in Tailwind classes (e.g., `bg-[#171717]`) if they risk breaking compilation. Stick to standard Tailwind scales (`bg-neutral-900`) unless you explicitly provide the `tailwind.config.ts` updates.
3. Ensure every section utilizes Framer Motion for scroll-triggered entrance animations (`whileInView`).
4. Generate the `page.tsx`, `Hero.tsx`, `BentoGrid.tsx`, and `Timeline.tsx` adhering perfectly to this document.