# ROLE & CONTEXT
Act as an elite, Awwwards-winning frontend engineer and UI/UX designer. Your task is to build a highly sophisticated, interactive, and modern personal portfolio for "Arshid Kamal" (a Data Analyst / ML Engineer who is also an Audio Producer/Musician). 

DO NOT build a generic, boilerplate LLM-style portfolio. I do not want standard centered text, boring CSS shadow cards, or basic flex-rows. I want an immersive, 21stdev-style, high-end Web3/Creative-agency aesthetic. 

# TECH STACK
* Framework: Next.js (App Router) or React
* Styling: Tailwind CSS
* UI Components: Shadcn UI (for sleek, accessible foundations)
* Animations: Framer Motion (crucial for the scroll-synced, fluid storytelling)
* Icons: Lucide React

# DESIGN SYSTEM & UI/UX RULES
* Theme: Strict Dark Mode.
* Background: Deep Obsidian (`#0A0A0A`).
* Surfaces/Cards: Matte Charcoal (`#171717`) with very subtle, 1px semi-transparent borders (glassmorphism touches, but keep it minimal/Apple-like).
* Primary Accents (The "Neon"): Cybernetic Blue (`#00F0FF`) and Electric Violet (`#8A2BE2`). Use these as glowing gradients, hover states, and to highlight key stats.
* Typography: Use `Inter` or `Geist` for body text (crisp, readable, data-driven feel). Use a bold display font like `Clash Display` or `Cabinet Grotesk` for massive, impactful headers.
* Layout: Use Bento-grid layouts for projects. Implement asymmetrical spacing and ample negative space. 

# CORE FEATURES & ANIMATIONS TO IMPLEMENT
1. The "Split-Reality" Hero Section: This is critical. A full 100vh hero section. Massive typography. Implement a custom cursor or split-screen hover effect. If the user hovers left (Data side), subtle cyan PySpark/code abstract shapes appear. If they hover right (Audio side), violet audio waveforms appear. 
2. Sticky Scroll & Parallax: As the user scrolls down from the hero, the data and music themes should visually merge. Use Framer Motion to reveal text on scroll (fade up with slight Y-axis translation).
3. Bento Grid Projects: Do not use standard vertical lists for projects. Use a bento-box grid where some projects span two columns, others one, with clean hover states that slightly scale up the box and illuminate the borders.

# CONTENT TO POPULATE (DO NOT USE LOREM IPSUM)
Use the exact content provided below for the site data:

[NAME]: Arshid Kamal
[TAGLINE]: Data Analytics Enthusiast | Turning Data into Actionable Insights | Experienced in EDA, ML & Visualization
[LOCATION]: Pattambi, Kerala, India
[LINKS]: LinkedIn (www.linkedin.com/in/arshidkamal), GitHub, HuggingFace, Apple Music.

[ABOUT]: I am an aspiring Data Analyst currently pursuing my M.Sc. in Computer Science (Data Analytics) at Rajagiri College of Social Sciences. I am deeply passionate about turning data into actionable insights through Exploratory Data Analysis (EDA), machine learning, and predictive modeling to solve real-world problems, with a strong focus on Business Intelligence. I am skilled in Python, SQL, R, Excel, and data visualization, and I complement this analytical mindset with my creative background as a musician and audio producer.

[EXPERIENCE 1]: Data Analyst Intern | CanData.ai, Bengaluru | Jan 2026 – March 2026
- Architected a PySpark data pipeline to ingest and process 33,666 video-level records from major news channels using the YouTube Data API.
- Developed an XGBoost classification model achieving a 0.64 accuracy rate and 0.63 F1-score for audience engagement prediction.
- Engineered advanced temporal and historical features to capture long-term channel performance trends.

[EXPERIENCE 2]: Intern | Luminar Technohub, Kochi | Feb 2024 – May 2024
- Executed end-to-end data preprocessing, EDA, and ML model development on real-world client datasets.
- Designed interactive dashboards using Python visualization libraries (Matplotlib, Seaborn) to surface actionable business trends and KPIs.

[PROJECT 1 - DATA]: YouTube Engagement Analytics & Prediction System
Built an end-to-end data pipeline collecting 33,000+ video records via the YouTube Data API v3 and stored them in PostgreSQL. Deployed the best-fit XGBoost model as an interactive Streamlit web application.

[PROJECT 2 - DATA]: Used Car Price Prediction System
Built a regression-based ML pipeline to predict selling prices. Tuned a Random Forest Regressor to achieve an R² of 0.96.

[PROJECT 3 - DATA]: AI-Powered Career Guidance Chatbot
Developed an interactive Streamlit web application delivering personalized career recommendations based on automated resume analysis and NLP processing.

[MUSIC & AUDIO SECTION]:
- Original Releases: Released the original single "PooveSem Poove" on major streaming platforms.
- Live Performance: Performed as a member of "Vibez", securing first prize at the Sarga '22 music band competition.
- Audio Engineering: Proficient in Digital Audio Workstation (DAW) operation, handling recording, mixing, and mastering workflows.

[SKILLS]:
- Top Skills: Data Engineering, PostgreSQL, PySpark.
- Languages & Core Tools: Python, SQL, R, Excel, C/C++, Java.
- Machine Learning: Scikit-learn, XGBoost, Random Forest, NLP, Predictive Modelling.
- Visualization & UI: Power BI, Streamlit, Matplotlib, Seaborn.

[EDUCATION]: 
- M.Sc. Computer Science (Data Analytics) | Rajagiri College of Social Sciences (July 2024 - March 2026)
- BSc, Computer Science | Farook College, Kozhikode (Sept 2020 - April 2023)

# EXECUTION INSTRUCTIONS
1. Begin by providing the `package.json` dependencies I need to install (Tailwind, Framer Motion, Lucide, etc.).
2. Generate the main layout and structure.
3. Write the code for the advanced Hero component with the split-reality hover effect using Framer Motion.
4. Write the code for the Bento Grid project section. 
Ensure all code is production-ready, perfectly responsive on mobile, and uses visually stunning, modern design patterns. Do not cut corners on the CSS/Tailwind styling.