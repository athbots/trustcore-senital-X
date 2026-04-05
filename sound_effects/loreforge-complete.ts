// ╔══════════════════════════════════════════════════════════════════╗
// ║              LOREFORGE AI — COMPLETE PROJECT FILES               ║
// ╚══════════════════════════════════════════════════════════════════╝
//
// FOLDER STRUCTURE
// ─────────────────────────────────────────────────────────────────
// LoreForge-AI/
// ├── public/
// │   └── favicon.svg
// ├── src/
// │   ├── types/
// │   │   └── story.types.ts
// │   ├── utils/
// │   │   ├── jsonParser.ts
// │   │   ├── locales.ts
// │   │   ├── promptBuilder.ts
// │   │   └── storyExport.ts          ← NEW
// │   ├── services/
// │   │   └── ai.service.ts           ← UPGRADED (retry logic)
// │   ├── hooks/
// │   │   └── useStoryEngine.ts
// │   ├── components/
// │   │   ├── StoryInput.tsx
// │   │   ├── StoryViewer.tsx
// │   │   ├── ProgressView.tsx
// │   │   └── ErrorBanner.tsx         ← NEW
// │   ├── App.tsx
// │   ├── main.tsx
// │   └── index.css
// ├── .gitignore
// ├── index.html
// ├── package.json
// ├── tsconfig.json
// ├── tsconfig.node.json
// ├── vite.config.ts
// └── README.md
// ─────────────────────────────────────────────────────────────────


// ===== README.md =====
/*
# 🔥 LoreForge AI

> **Transform any word into an epic, multi-chapter origin story — powered by AI.**

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)](https://vitejs.dev/)

---

## 🧠 What Makes LoreForge Unique

Most AI writing tools give you a paragraph. **LoreForge AI gives you a structured, multi-act narrative** — complete with a curated plan, a drop-cap literary opening, three narrative chapters, and a climactic revelation — all generated in a single flow using a multi-step AI pipeline.

It's not a chatbot. It's a **story engine**.

---

## 🚀 Live Demo

> Coming soon — deploy your own in 60 seconds (see below).

---

## 🎯 Who Is It For?

| Audience | Use Case |
|---|---|
| 📚 Students | Understand the origins of historical concepts in an engaging way |
| ✍️ Writers & Worldbuilders | Generate lore for games, novels, and D&D campaigns |
| 🎓 Educators | Create compelling narrative lesson hooks |
| 🎨 Creatives | Explore mythology, traditions, and inventions as stories |
| 🤩 Curious Minds | Because "how did pizza start?" is more fun as an epic tale |

---

## ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript 5 |
| Build Tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Icons | Lucide React |
| AI Layer | Claude API (via `window.claude.complete`) |
| Architecture | Custom hook + service layer + prompt builder |

---

## 📸 Features

- 🏗️ **Multi-step AI pipeline** — Plan → Opening → Chapters → Revelation
- 🌍 **i18n ready** — Locale-aware prompts and UI (English + Spanish out of the box)
- 📖 **Literary rendering** — Drop-cap opening, chapter dividers, serif typography
- 📥 **Download story** — Export any story as a `.txt` file instantly
- 📋 **Copy to clipboard** — One-click copy of the full story text
- 🔄 **Retry logic** — AI calls retry up to 2× on failure before surfacing an error
- 🛡️ **Safe JSON parsing** — Malformed AI responses are handled gracefully, never crash
- ⚡ **Animated generation UI** — Phase-specific SVG animations during story creation
- ❓ **Follow-up Q&A** — Ask deeper questions about any generated story
- 📱 **Responsive** — Works on mobile, tablet, and desktop

---

## ▶️ Running Locally

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9
- Access to the Claude API (the `window.claude` runtime must be available in your host environment)

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/your-username/loreforge-ai.git
cd loreforge-ai

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
# → http://localhost:5173
```

### Build for Production

```bash
npm run build       # outputs to /dist
npm run preview     # preview the production build locally
```

### Type Check

```bash
npm run typecheck
```

---

## 🧪 Example Usage

**Input:** `coffee`

**Output:**

> *In the highlands of ancient Abyssinia, where the wind moved like a secret through the acacia trees...*

The engine generates:
1. **Plan** — theme, structure, key narrative elements
2. **Opening** — literary drop-cap prose setting the scene
3. **Chapter I** — The Discovery
4. **Chapter II** — The Spread
5. **Chapter III** — The Ritual
6. **The Revelation** — how coffee became what it is today

---

## 🗂️ Project Architecture

```
src/
├── types/          # Shared TypeScript interfaces (Story, Plan, Chapter…)
├── utils/
│   ├── jsonParser.ts     # Safe JSON parsing with fence stripping
│   ├── locales.ts        # i18n strings + locale resolution
│   ├── promptBuilder.ts  # All AI prompts in one place
│   └── storyExport.ts    # Download + clipboard utilities
├── services/
│   └── ai.service.ts     # All window.claude calls + retry logic
├── hooks/
│   └── useStoryEngine.ts # Central state machine for story generation
└── components/
    ├── StoryInput.tsx     # Topic input form
    ├── ProgressView.tsx   # Animated generation progress
    ├── StoryViewer.tsx    # Rendered story with export actions
    └── ErrorBanner.tsx    # Graceful error display
```

---

## 💡 Future Scope

- [ ] **Voice narration** — Text-to-speech playback of the generated story
- [ ] **Genre selector** — Gothic horror, epic fantasy, scientific origin, myth
- [ ] **Story gallery** — Save and browse previously generated stories
- [ ] **PDF export** — Beautifully typeset downloadable PDF
- [ ] **Multi-agent mode** — Separate AI agents for planning, prose, and fact-checking
- [ ] **Collaborative editing** — Share a story URL and co-edit in real time
- [ ] **Custom chapter count** — Let users choose depth (1–5 chapters)

---

## 📄 License

MIT © 2025 LoreForge AI
*/


// ===== package.json =====
/*
{
  "name": "loreforge-ai",
  "version": "1.0.0",
  "private": true,
  "description": "Transform any word into an epic, multi-chapter AI-generated origin story.",
  "author": "LoreForge AI",
  "license": "MIT",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "typecheck": "tsc --noEmit",
    "lint": "eslint src --ext .ts,.tsx --report-unused-disable-directives --max-warnings 0"
  },
  "dependencies": {
    "lucide-react": "^0.383.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@typescript-eslint/eslint-plugin": "^7.13.1",
    "@typescript-eslint/parser": "^7.13.1",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.19",
    "eslint": "^8.57.0",
    "eslint-plugin-react-hooks": "^4.6.2",
    "eslint-plugin-react-refresh": "^0.4.7",
    "postcss": "^8.4.39",
    "tailwindcss": "^3.4.4",
    "typescript": "^5.4.5",
    "vite": "^5.3.1"
  }
}
*/


// ===== tsconfig.json =====
/*
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
*/


// ===== tsconfig.node.json =====
/*
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true,
    "strict": true
  },
  "include": ["vite.config.ts"]
}
*/


// ===== vite.config.ts =====
/*
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    target: "es2020",
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom"],
          icons: ["lucide-react"],
        },
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
*/


// ===== .gitignore =====
/*
# Dependencies
node_modules/
.pnp
.pnp.js

# Build outputs
dist/
dist-ssr/
*.local

# Environment
.env
.env.local
.env.*.local

# Editor directories
.vscode/*
!.vscode/extensions.json
.idea/
.DS_Store
Thumbs.db

# Logs
logs/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

# TypeScript cache
*.tsbuildinfo
*/


// ===== index.html =====
/*
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Transform any word into an epic, multi-chapter AI-generated origin story." />
    <meta property="og:title" content="LoreForge AI" />
    <meta property="og:description" content="Transform any word into an epic origin story — powered by AI." />
    <meta property="og:type" content="website" />
    <title>LoreForge AI</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
*/


// ===== public/favicon.svg =====
/*
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="20" fill="#92400e"/>
  <text y=".9em" font-size="80" x="10">📖</text>
</svg>
*/


// ===== src/index.css =====
/*
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    font-family: Georgia, "Times New Roman", serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
}

@layer utilities {
  .prose-story p {
    @apply leading-relaxed text-lg text-gray-900;
  }
}
*/


// ===== src/main.tsx =====

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


// ===== src/types/story.types.ts =====

export interface Chapter {
  title: string;
  text: string;
}

export interface Story {
  title: string;
  theme: string;
  opening: string;
  chapters: Chapter[];
  conclusion: string;
}

export interface ChapterStructure {
  chapter: number;
  title: string;
  focus: string;
  tone: string;
}

export interface Plan {
  title: string;
  theme: string;
  structure: ChapterStructure[];
  keyElements: string[];
}

export interface OpeningResult {
  text: string;
  summary: string;
}

export interface ChapterResult {
  text: string;
  summary: string;
}

export interface ConclusionResult {
  text: string;
}

export interface FollowUpResponse {
  answer: string;
}

export type GenerationPhase =
  | "idle"
  | "planning"
  | "opening"
  | "chapters"
  | "conclusion"
  | "binding"
  | "complete"
  | "error";

export interface GenerationState {
  phase: GenerationPhase;
  progress: number;
  stepLabel: string;
  errorMessage: string | null;
}

export interface FollowUpState {
  question: string;
  answer: string;
  isLoading: boolean;
  error: string | null;
}


// ===== src/utils/jsonParser.ts =====

/**
 * Safely parses a JSON string returned by the AI.
 * Strips markdown fences before attempting to parse.
 *
 * @throws {Error} with diagnostic context if parsing fails after sanitisation.
 */
export function safeParse<T>(raw: string): T {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    return JSON.parse(cleaned) as T;
  } catch (cause) {
    throw new Error(
      `[jsonParser] Failed to parse AI response.\n` +
        `Raw (first 300 chars): ${raw.slice(0, 300)}\n` +
        `Cause: ${String(cause)}`
    );
  }
}


// ===== src/utils/locales.ts =====

const TRANSLATIONS: Record<string, Record<string, string>> = {
  "en-US": {
    originStories: "Origin Stories",
    legendaryBeginnings:
      "Discover the legendary beginnings of anything your heart desires",
    whatOriginStory: "What origin story shall we tell?",
    enterAnything: "Enter anything — an object, concept, tradition, or invention",
    placeholderText: "e.g., coffee, the internet, democracy, pizza…",
    begin: "Begin",
    generating: "Generating…",
    doingDigging: "Doing my digging",
    planningStructure: "Planning the narrative structure…",
    craftingOpening: "Crafting the opening…",
    buildingNarrative: "Building the narrative…",
    craftingRevelation: "Crafting the revelation…",
    bindingPages: "Binding the pages…",
    complete: "Complete!",
    errorOccurred:
      "An error occurred while crafting your story. Please try again.",
    theRevelation: "The Revelation",
    furtherExploration: "Further Exploration",
    wantDigDeeper: "Want to dig deeper?",
    askAboutDetails:
      "Ask about specific details, connections, or implications…",
    researching: "Researching…",
    ask: "Ask",
    discoverAnother: "Discover another origin",
    followUpError:
      "I encountered an error while researching your question. Please try again.",
    claudePromptSuffix: "Please respond in ${locale} language",
    downloadStory: "Download Story",
    copyToClipboard: "Copy to Clipboard",
    copied: "Copied!",
  },
  "es-ES": {
    originStories: "Historias de Origen",
    legendaryBeginnings:
      "Descubre los comienzos legendarios de cualquier cosa que tu corazón desee",
    whatOriginStory: "¿Qué historia de origen contaremos?",
    enterAnything:
      "Ingresa cualquier cosa — un objeto, concepto, tradición o invención",
    placeholderText: "ej., café, internet, democracia, pizza…",
    begin: "Comenzar",
    generating: "Generando…",
    doingDigging: "Investigando",
    planningStructure: "Planificando la estructura narrativa…",
    craftingOpening: "Creando la apertura…",
    buildingNarrative: "Construyendo la narrativa…",
    craftingRevelation: "Creando la revelación…",
    bindingPages: "Encuadernando las páginas…",
    complete: "¡Completo!",
    errorOccurred:
      "Ocurrió un error al crear tu historia. Por favor, inténtalo de nuevo.",
    theRevelation: "La Revelación",
    furtherExploration: "Exploración Adicional",
    wantDigDeeper: "¿Quieres profundizar más?",
    askAboutDetails:
      "Pregunta sobre detalles específicos, conexiones o implicaciones…",
    researching: "Investigando…",
    ask: "Preguntar",
    discoverAnother: "Descubrir otro origen",
    followUpError:
      "Encontré un error al investigar tu pregunta. Por favor, intenta de nuevo.",
    claudePromptSuffix: "Por favor responde en idioma ${locale}",
    downloadStory: "Descargar Historia",
    copyToClipboard: "Copiar al Portapapeles",
    copied: "¡Copiado!",
  },
};

function resolveLocale(locale: string): string {
  if (TRANSLATIONS[locale]) return locale;
  const lang = locale.split("-")[0];
  const match = Object.keys(TRANSLATIONS).find((k) => k.startsWith(`${lang}-`));
  return match ?? "en-US";
}

const APP_LOCALE_SENTINEL = "{{APP_LOCALE}}";
const appLocale =
  typeof window !== "undefined"
    ? (window as unknown as Record<string, string>)["APP_LOCALE"] ??
      APP_LOCALE_SENTINEL
    : APP_LOCALE_SENTINEL;

const browserLocale =
  (typeof navigator !== "undefined" &&
    (navigator.languages?.[0] ?? navigator.language)) ||
  "en-US";

export const activeLocale: string =
  appLocale !== APP_LOCALE_SENTINEL
    ? resolveLocale(appLocale)
    : resolveLocale(browserLocale);

export function t(key: string): string {
  return (
    TRANSLATIONS[activeLocale]?.[key] ??
    TRANSLATIONS["en-US"]?.[key] ??
    key
  );
}


// ===== src/utils/promptBuilder.ts =====

import { activeLocale, t } from "./locales";
import type { Plan, Story } from "../types/story.types";

const localeSuffix = (): string =>
  t("claudePromptSuffix").replace("${locale}", activeLocale);

export const promptBuilder = {
  plan(topic: string): string {
    return `You are a master storyteller planning an origin story for "${topic}".

Create a compelling narrative structure. Consider:
- The mysterious or legendary beginnings
- Key moments of transformation or discovery
- Cultural, historical, or mythical context
- Emotional arc and themes
- Memorable characters or forces involved

Respond ONLY with a valid JSON object in this exact format:
{
  "title": "An evocative title for the origin story",
  "theme": "The central theme or message",
  "structure": [
    { "chapter": 1, "title": "Chapter title", "focus": "What this chapter covers", "tone": "Emotional tone" },
    { "chapter": 2, "title": "Chapter title", "focus": "What this chapter covers", "tone": "Emotional tone" },
    { "chapter": 3, "title": "Chapter title", "focus": "What this chapter covers", "tone": "Emotional tone" }
  ],
  "keyElements": ["element 1", "element 2", "element 3"]
}

${localeSuffix()}
DO NOT OUTPUT ANYTHING OTHER THAN VALID JSON.`;
  },

  opening(topic: string, plan: Plan): string {
    return `You are writing the opening of an origin story for "${topic}".

STORY PLAN:
${JSON.stringify(plan, null, 2)}

Write a captivating opening (~150-200 words) that sets the scene, establishes atmosphere, and hints at the mystery ahead. Use a literary, timeless, mythic style.

${localeSuffix()}
Respond ONLY with valid JSON:
{ "text": "The opening text here", "summary": "Brief summary of the opening" }
DO NOT OUTPUT ANYTHING OTHER THAN VALID JSON.`;
  },

  chapter(
    topic: string,
    plan: Plan,
    chapterStructure: Plan["structure"][number],
    storyContext: string
  ): string {
    return `You are continuing an origin story for "${topic}".

STORY PLAN: ${JSON.stringify(plan, null, 2)}
PREVIOUS EVENTS: ${storyContext}
CURRENT CHAPTER: ${JSON.stringify(chapterStructure, null, 2)}

Write this chapter (~150-200 words). Flow naturally from what came before. Maintain literary, mythic tone.

${localeSuffix()}
Respond ONLY with valid JSON:
{ "text": "The chapter text here", "summary": "Brief summary of this chapter" }
DO NOT OUTPUT ANYTHING OTHER THAN VALID JSON.`;
  },

  conclusion(topic: string, plan: Plan, storyContext: string): string {
    return `You are writing the climactic conclusion of an origin story for "${topic}".

STORY PLAN: ${JSON.stringify(plan, null, 2)}
FULL STORY SO FAR: ${storyContext}

Write a satisfying revelation (~150-200 words) that reveals the true origin and brings everything full circle. Make it emotionally resonant and memorable.

${localeSuffix()}
Respond ONLY with valid JSON:
{ "text": "The conclusion text here" }
DO NOT OUTPUT ANYTHING OTHER THAN VALID JSON.`;
  },

  followUp(question: string, story: Story): string {
    return `You are an expert researcher answering a follow-up question about an origin story.

STORY CONTEXT:
Title: ${story.title}
Theme: ${story.theme}
Opening: ${story.opening}
${story.chapters.map((ch, i) => `Chapter ${i + 1} — ${ch.title}: ${ch.text}`).join("\n")}
Conclusion: ${story.conclusion}

QUESTION: "${question}"

Provide a thoughtful, detailed response (~100-150 words) in the same literary tone as the story.

${localeSuffix()}
Respond ONLY with valid JSON:
{ "answer": "Your response here" }
DO NOT OUTPUT ANYTHING OTHER THAN VALID JSON.`;
  },
} as const;


// ===== src/utils/storyExport.ts =====

import type { Story } from "../types/story.types";

/**
 * Serialises a Story into a human-readable plain-text string.
 */
function storyToPlainText(story: Story): string {
  const divider = "─".repeat(60);
  const lines: string[] = [
    story.title.toUpperCase(),
    story.theme,
    divider,
    "",
    story.opening,
    "",
  ];

  story.chapters.forEach((ch, i) => {
    lines.push(`Chapter ${i + 1}: ${ch.title}`);
    lines.push(divider);
    lines.push(ch.text);
    lines.push("");
  });

  lines.push("The Revelation");
  lines.push(divider);
  lines.push(story.conclusion);
  lines.push("");
  lines.push(divider);
  lines.push("Generated by LoreForge AI — https://github.com/your-username/loreforge-ai");

  return lines.join("\n");
}

/**
 * Triggers a browser download of the story as a .txt file.
 */
export function downloadStory(story: Story): void {
  const text = storyToPlainText(story);
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${story.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.txt`;
  anchor.click();

  URL.revokeObjectURL(url);
}

/**
 * Copies the full story text to the system clipboard.
 * Returns true on success, false on failure.
 */
export async function copyStoryToClipboard(story: Story): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(storyToPlainText(story));
    return true;
  } catch {
    return false;
  }
}


// ===== src/services/ai.service.ts =====

import { safeParse } from "../utils/jsonParser";
import { promptBuilder } from "../utils/promptBuilder";
import type {
  ChapterResult,
  ConclusionResult,
  FollowUpResponse,
  OpeningResult,
  Plan,
  Story,
} from "../types/story.types";

// ── Internal helpers ──────────────────────────────────────────────────────────

/** Only this module may access window.claude */
async function callClaude(prompt: string): Promise<string> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (window as any).claude.complete(prompt);
}

/**
 * Calls the AI with automatic retry on transient failures.
 * Waits 800 ms between attempts (non-blocking exponential back-off lite).
 */
async function withRetry(
  prompt: string,
  maxAttempts = 3
): Promise<string> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await callClaude(prompt);
    } catch (err) {
      lastError = err;
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 800 * attempt));
        console.warn(`[ai.service] Attempt ${attempt} failed — retrying…`);
      }
    }
  }

  throw new Error(
    `[ai.service] All ${maxAttempts} attempts failed.\nLast error: ${String(lastError)}`
  );
}

// ── Public API ────────────────────────────────────────────────────────────────

export const aiService = {
  async generatePlan(topic: string): Promise<Plan> {
    const raw = await withRetry(promptBuilder.plan(topic));
    return safeParse<Plan>(raw);
  },

  async generateOpening(topic: string, plan: Plan): Promise<OpeningResult> {
    const raw = await withRetry(promptBuilder.opening(topic, plan));
    return safeParse<OpeningResult>(raw);
  },

  async generateChapter(
    topic: string,
    plan: Plan,
    chapterStructure: Plan["structure"][number],
    storyContext: string
  ): Promise<ChapterResult> {
    const raw = await withRetry(
      promptBuilder.chapter(topic, plan, chapterStructure, storyContext)
    );
    return safeParse<ChapterResult>(raw);
  },

  async generateConclusion(
    topic: string,
    plan: Plan,
    storyContext: string
  ): Promise<ConclusionResult> {
    const raw = await withRetry(
      promptBuilder.conclusion(topic, plan, storyContext)
    );
    return safeParse<ConclusionResult>(raw);
  },

  async answerFollowUp(
    question: string,
    story: Story
  ): Promise<FollowUpResponse> {
    const raw = await withRetry(promptBuilder.followUp(question, story));
    return safeParse<FollowUpResponse>(raw);
  },
} as const;


// ===== src/hooks/useStoryEngine.ts =====

import { useCallback, useState } from "react";
import { aiService } from "../services/ai.service";
import { t } from "../utils/locales";
import type {
  Chapter,
  FollowUpState,
  GenerationPhase,
  GenerationState,
  Story,
} from "../types/story.types";

// ── Types ─────────────────────────────────────────────────────────────────────

interface StoryEngineState {
  topic: string;
  story: Story | null;
  generation: GenerationState;
  followUp: FollowUpState;
}

interface StoryEngineActions {
  setTopic: (topic: string) => void;
  setFollowUpQuestion: (q: string) => void;
  generateStory: () => Promise<void>;
  submitFollowUp: () => Promise<void>;
  reset: () => void;
}

export type StoryEngine = StoryEngineState & StoryEngineActions;

// ── Constants ─────────────────────────────────────────────────────────────────

const PHASE_META: Record<
  Exclude<GenerationPhase, "idle" | "error">,
  { labelKey: string; progress: number }
> = {
  planning:   { labelKey: "planningStructure",  progress: 20 },
  opening:    { labelKey: "craftingOpening",    progress: 40 },
  chapters:   { labelKey: "buildingNarrative",  progress: 60 },
  conclusion: { labelKey: "craftingRevelation", progress: 80 },
  binding:    { labelKey: "bindingPages",       progress: 100 },
  complete:   { labelKey: "complete",           progress: 100 },
};

const IDLE_GENERATION: GenerationState = {
  phase: "idle",
  progress: 0,
  stepLabel: "",
  errorMessage: null,
};

const INITIAL_FOLLOW_UP: FollowUpState = {
  question: "",
  answer: "",
  isLoading: false,
  error: null,
};

const INITIAL_STATE: StoryEngineState = {
  topic: "",
  story: null,
  generation: IDLE_GENERATION,
  followUp: INITIAL_FOLLOW_UP,
};

// ── Hook ──────────────────────────────────────────────────────────────────────

export function useStoryEngine(): StoryEngine {
  const [state, setState] = useState<StoryEngineState>(INITIAL_STATE);

  const setPhase = useCallback((phase: GenerationPhase) => {
    setState((prev) => {
      if (phase === "idle" || phase === "error") {
        return { ...prev, generation: IDLE_GENERATION };
      }
      const meta = PHASE_META[phase];
      return {
        ...prev,
        generation: {
          phase,
          progress: meta.progress,
          stepLabel: t(meta.labelKey),
          errorMessage: null,
        },
      };
    });
  }, []);

  const setTopic = useCallback(
    (topic: string) => setState((prev) => ({ ...prev, topic })),
    []
  );

  const setFollowUpQuestion = useCallback(
    (question: string) =>
      setState((prev) => ({
        ...prev,
        followUp: { ...prev.followUp, question },
      })),
    []
  );

  const generateStory = useCallback(async () => {
    const { topic } = state;
    if (!topic.trim()) return;

    setState((prev) => ({
      ...prev,
      story: null,
      followUp: INITIAL_FOLLOW_UP,
      generation: {
        phase: "planning",
        progress: PHASE_META.planning.progress,
        stepLabel: t(PHASE_META.planning.labelKey),
        errorMessage: null,
      },
    }));

    try {
      // 1 — Plan
      const plan = await aiService.generatePlan(topic);

      // 2 — Opening
      setPhase("opening");
      const opening = await aiService.generateOpening(topic, plan);

      // 3 — Chapters (sequential: each depends on accumulated context)
      setPhase("chapters");
      const chapters: Chapter[] = [];
      let storyContext = opening.summary;

      for (const chapterStructure of plan.structure) {
        const result = await aiService.generateChapter(
          topic,
          plan,
          chapterStructure,
          storyContext
        );
        chapters.push({ title: chapterStructure.title, text: result.text });
        storyContext += ` ${result.summary}`;
      }

      // 4 — Conclusion
      setPhase("conclusion");
      const conclusion = await aiService.generateConclusion(
        topic,
        plan,
        storyContext
      );

      // 5 — Assemble
      setPhase("binding");
      const story: Story = {
        title: plan.title,
        theme: plan.theme,
        opening: opening.text,
        chapters,
        conclusion: conclusion.text,
      };

      setState((prev) => ({
        ...prev,
        story,
        generation: {
          phase: "complete",
          progress: 100,
          stepLabel: t("complete"),
          errorMessage: null,
        },
      }));
    } catch (err) {
      console.error("[useStoryEngine] generateStory:", err);
      setState((prev) => ({
        ...prev,
        generation: {
          phase: "error",
          progress: 0,
          stepLabel: "",
          errorMessage: t("errorOccurred"),
        },
      }));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.topic, setPhase]);

  const submitFollowUp = useCallback(async () => {
    const { story, followUp } = state;
    if (!story || !followUp.question.trim()) return;

    setState((prev) => ({
      ...prev,
      followUp: { ...prev.followUp, isLoading: true, answer: "", error: null },
    }));

    try {
      const { answer } = await aiService.answerFollowUp(
        followUp.question,
        story
      );
      setState((prev) => ({
        ...prev,
        followUp: { ...prev.followUp, answer, isLoading: false },
      }));
    } catch (err) {
      console.error("[useStoryEngine] submitFollowUp:", err);
      setState((prev) => ({
        ...prev,
        followUp: {
          ...prev.followUp,
          isLoading: false,
          error: t("followUpError"),
        },
      }));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.story, state.followUp.question]);

  const reset = useCallback(() => setState(INITIAL_STATE), []);

  return {
    ...state,
    setTopic,
    setFollowUpQuestion,
    generateStory,
    submitFollowUp,
    reset,
  };
}


// ===== src/components/ErrorBanner.tsx =====

import React from "react";
import { AlertCircle } from "lucide-react";

interface Props {
  message: string;
  onDismiss?: () => void;
}

export const ErrorBanner: React.FC<Props> = ({ message, onDismiss }) => (
  <div
    role="alert"
    className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-800
               rounded-lg px-5 py-4 mb-6 shadow-sm"
  >
    <AlertCircle className="w-5 h-5 mt-0.5 shrink-0 text-red-500" />
    <p className="flex-1 font-serif text-base leading-relaxed">{message}</p>
    {onDismiss && (
      <button
        onClick={onDismiss}
        aria-label="Dismiss error"
        className="text-red-400 hover:text-red-600 transition-colors text-xl leading-none
                   font-light ml-2 shrink-0"
      >
        ×
      </button>
    )}
  </div>
);


// ===== src/components/ProgressView.tsx =====

import React from "react";
import type { GenerationPhase } from "../types/story.types";
import { t } from "../utils/locales";

interface Props {
  phase: GenerationPhase;
  progress: number;
  stepLabel: string;
}

// ── SVG Scenes ────────────────────────────────────────────────────────────────

const PlanningScene: React.FC = () => (
  <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true" className="mx-auto mb-4">
    <defs>
      <radialGradient id="inkGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#6b7280" />
        <stop offset="100%" stopColor="#374151" />
      </radialGradient>
    </defs>
    <g transform="translate(60,60)">
      <path d="M-30,-20 Q-20,-25 -10,-20 Q0,-15 10,-10 Q20,-5 30,0 Q35,2 40,5"
        stroke="#6b7280" strokeWidth="3" fill="none" strokeLinecap="round">
        <animateTransform attributeName="transform" type="rotate"
          values="0;5;0;-5;0" dur="3s" repeatCount="indefinite" />
      </path>
      <path d="M-30,-20 Q-25,-15 -20,-18 Q-15,-12 -10,-15"
        stroke="#9ca3af" strokeWidth="1.5" fill="none">
        <animateTransform attributeName="transform" type="rotate"
          values="0;5;0;-5;0" dur="3s" repeatCount="indefinite" />
      </path>
      <circle cx="35" cy="5" r="2" fill="url(#inkGrad)">
        <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
      </circle>
      {([20, 30, 40] as const).map((y, i) => {
        const x2Vals = ["20;40;20", "15;35;15", "25;45;25"][i];
        const dur = ["4s", "4.5s", "3.5s"][i];
        return (
          <line key={y} x1="-40" y1={y} x2="20" y2={y}
            stroke="#6b7280" strokeWidth="1" opacity="0.6">
            <animate attributeName="x2" values={x2Vals} dur={dur} repeatCount="indefinite" />
          </line>
        );
      })}
    </g>
  </svg>
);

const OpeningScene: React.FC = () => (
  <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true" className="mx-auto mb-4">
    <defs>
      <linearGradient id="bookGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#a16207" />
        <stop offset="100%" stopColor="#92400e" />
      </linearGradient>
    </defs>
    <g transform="translate(60,60)">
      <rect x="-40" y="-30" width="35" height="60" fill="url(#bookGrad)"
        stroke="#6b7280" strokeWidth="2" rx="3">
        <animateTransform attributeName="transform" type="rotate"
          values="0;-20;0" dur="3s" repeatCount="indefinite" />
      </rect>
      <rect x="5" y="-30" width="35" height="60" fill="url(#bookGrad)"
        stroke="#6b7280" strokeWidth="2" rx="3">
        <animateTransform attributeName="transform" type="rotate"
          values="0;20;0" dur="3s" repeatCount="indefinite" />
      </rect>
      {[
        { cx: -20, cy: -40, r: 2, fill: "#9ca3af", dur: 1.5, begin: 0 },
        { cx: 0,   cy: -45, r: 1.5, fill: "#6b7280", dur: 2,   begin: 0.5 },
        { cx: 20,  cy: -38, r: 2.5, fill: "#a16207", dur: 1.8, begin: 1 },
      ].map(({ cx, cy, r, fill, dur, begin }) => (
        <circle key={cx} cx={cx} cy={cy} r={r} fill={fill}>
          <animate attributeName="opacity" values="0;1;0"
            dur={`${dur}s`} repeatCount="indefinite" begin={`${begin}s`} />
          <animate attributeName="cy" values={`${cy};${cy - 10};${cy}`}
            dur={`${dur + 0.5}s`} repeatCount="indefinite" begin={`${begin}s`} />
        </circle>
      ))}
    </g>
  </svg>
);

const ChaptersScene: React.FC = () => (
  <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true" className="mx-auto mb-4">
    <defs>
      <linearGradient id="pageGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f9fafb" />
        <stop offset="100%" stopColor="#e5e7eb" />
      </linearGradient>
    </defs>
    <g transform="translate(60,60)">
      <rect x="-35" y="-25" width="70" height="50" fill="#6b7280" rx="3" />
      {[0, 0.3, 0.6].map((begin, i) => (
        <rect key={i} x="-30" y="-20" width="60" height="40"
          fill="url(#pageGrad)" stroke="#9ca3af" strokeWidth="1" rx="2"
          opacity={1 - i * 0.3}>
          <animateTransform attributeName="transform" type="rotateY"
            values="0;180;0" dur="2s" repeatCount="indefinite" begin={`${begin}s`} />
        </rect>
      ))}
      <g opacity="0.8">
        {([-10, -5, 0, 5, 10] as const).map((y, i) => {
          const lengths = [40, 35, 45, 38, 42];
          const durs = [1.5, 1.8, 1.3, 1.6, 1.4];
          const len = lengths[i];
          const dur = durs[i];
          return (
            <line key={y} x1="-20" y1={y} x2="20" y2={y} stroke="#6b7280" strokeWidth="1">
              <animate attributeName="stroke-dasharray"
                values={`0,${len};${len},0`} dur={`${dur}s`} repeatCount="indefinite" />
            </line>
          );
        })}
      </g>
    </g>
  </svg>
);

const ConclusionScene: React.FC = () => (
  <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true" className="mx-auto mb-4">
    <defs>
      <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#d1d5db" />
        <stop offset="70%" stopColor="#9ca3af" />
        <stop offset="100%" stopColor="#6b7280" />
      </radialGradient>
    </defs>
    <g transform="translate(60,60)">
      <circle cx="0" cy="0" r="25" fill="url(#glowGrad)" opacity="0.8">
        <animate attributeName="r" values="20;30;20" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite" />
      </circle>
      {[
        [0,-40,0,-25],[28,-28,20,-20],[40,0,25,0],[28,28,20,20],
        [0,40,0,25],[-28,28,-20,20],[-40,0,-25,0],[-28,-28,-20,-20],
      ].map(([x1,y1,x2,y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="#9ca3af" strokeWidth="2" opacity="0.9">
          <animate attributeName="stroke-width" values="1;3;1"
            dur="1.5s" repeatCount="indefinite" begin={`${i * 0.2}s`} />
        </line>
      ))}
      <text x="0" y="5" textAnchor="middle" fontSize="16" fill="#6b7280" fontWeight="bold">
        <animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite" />
        ✦
      </text>
    </g>
  </svg>
);

const BindingScene: React.FC = () => (
  <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true" className="mx-auto mb-4">
    <defs>
      <linearGradient id="leatherGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#6b7280" />
        <stop offset="50%" stopColor="#4b5563" />
        <stop offset="100%" stopColor="#374151" />
      </linearGradient>
    </defs>
    <g transform="translate(60,60)">
      <rect x="-30" y="-35" width="60" height="70" fill="url(#leatherGrad)"
        stroke="#374151" strokeWidth="2" rx="5">
        <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
      </rect>
      <rect x="-25" y="-30" width="50" height="60" fill="none"
        stroke="#a16207" strokeWidth="1" rx="3" />
      {[-20, 20].map((cx, i) => (
        <circle key={cx} cx={cx} cy="0" r="3" fill="#a16207">
          <animate attributeName="fill" values="#a16207;#92400e;#a16207"
            dur="1.5s" repeatCount="indefinite" begin={`${i * 0.5}s`} />
        </circle>
      ))}
      <rect x="-15" y="-15" width="30" height="30"
        fill="#f3f4f6" stroke="#9ca3af" strokeWidth="1" rx="2" />
      {[[-35,-40,"#9ca3af",0],[35,-40,"#6b7280",0.3],[-35,40,"#a1a1aa",0.6],[35,40,"#9ca3af",0.9]]
        .map(([cx,cy,fill,begin],i) => (
          <circle key={i} cx={cx as number} cy={cy as number} r="2" fill={fill as string}>
            <animate attributeName="opacity" values="0;1;0"
              dur="1s" repeatCount="indefinite" begin={`${begin}s`} />
          </circle>
        ))}
    </g>
  </svg>
);

const SCENE_MAP: Partial<Record<GenerationPhase, React.FC>> = {
  planning:   PlanningScene,
  opening:    OpeningScene,
  chapters:   ChaptersScene,
  conclusion: ConclusionScene,
  binding:    BindingScene,
};

// ── Component ─────────────────────────────────────────────────────────────────

export const ProgressView: React.FC<Props> = ({ phase, progress, stepLabel }) => {
  const Scene = SCENE_MAP[phase];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 mb-8">
      <div className="text-center mb-8">
        {Scene && <Scene />}
        <h3 className="text-xl font-serif text-gray-900 mb-2">
          {t("doingDigging")}
        </h3>
        <p className="text-gray-600 font-serif">{stepLabel}</p>
      </div>
      <div className="w-full bg-gray-200 rounded h-2" role="progressbar"
        aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
        <div
          className="bg-blue-500 h-2 rounded transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};


// ===== src/components/StoryInput.tsx =====

import React from "react";
import { ChevronRight } from "lucide-react";
import { t } from "../utils/locales";

interface Props {
  topic: string;
  isGenerating: boolean;
  onTopicChange: (value: string) => void;
  onSubmit: () => void;
}

export const StoryInput: React.FC<Props> = ({
  topic,
  isGenerating,
  onTopicChange,
  onSubmit,
}) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 mb-8">
    <div className="text-center mb-8">
      <h2 className="text-2xl font-serif text-gray-900 mb-4">
        {t("whatOriginStory")}
      </h2>
      <p className="text-gray-600 font-serif">{t("enterAnything")}</p>
    </div>

    <div className="flex gap-4">
      <input
        type="text"
        value={topic}
        onChange={(e) => onTopicChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && !isGenerating && onSubmit()}
        placeholder={t("placeholderText")}
        disabled={isGenerating}
        aria-label="Story topic"
        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none
                   focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg font-serif
                   disabled:opacity-50"
      />
      <button
        onClick={onSubmit}
        disabled={isGenerating || !topic.trim()}
        className="px-8 py-3 bg-gray-800 hover:bg-gray-900 disabled:bg-gray-400
                   text-white rounded-lg font-serif text-lg transition-all duration-200
                   flex items-center gap-2 disabled:cursor-not-allowed"
      >
        {isGenerating ? (
          <>
            <span className="w-5 h-5 border-2 border-white border-t-transparent
                             rounded-full animate-spin" aria-hidden="true" />
            {t("generating")}
          </>
        ) : (
          <>
            {t("begin")}
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </>
        )}
      </button>
    </div>
  </div>
);


// ===== src/components/StoryViewer.tsx =====

import React, { useState } from "react";
import { Book, Download, Copy, Check } from "lucide-react";
import type { FollowUpState, Story } from "../types/story.types";
import { t } from "../utils/locales";
import { downloadStory, copyStoryToClipboard } from "../utils/storyExport";
import { ErrorBanner } from "./ErrorBanner";

interface Props {
  story: Story;
  followUp: FollowUpState;
  onFollowUpChange: (value: string) => void;
  onFollowUpSubmit: () => void;
  onReset: () => void;
}

export const StoryViewer: React.FC<Props> = ({
  story,
  followUp,
  onFollowUpChange,
  onFollowUpSubmit,
  onReset,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyStoryToClipboard(story);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* ── Cover ── */}
      <div className="bg-amber-800 p-12 text-center text-white">
        <h1 className="text-4xl font-serif font-normal mb-4 leading-tight">
          {story.title}
        </h1>
        <p className="text-xl font-serif italic opacity-90">{story.theme}</p>
        <div className="mt-8 flex justify-center">
          <Book className="w-12 h-12 opacity-80" aria-hidden="true" />
        </div>
      </div>

      {/* ── Export actions ── */}
      <div className="flex items-center justify-end gap-3 px-12 py-4 border-b border-gray-100 bg-gray-50">
        <button
          onClick={() => downloadStory(story)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-serif text-gray-700
                     border border-gray-300 rounded-lg hover:bg-white hover:border-gray-400
                     transition-all duration-150"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          {t("downloadStory")}
        </button>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 text-sm font-serif text-gray-700
                     border border-gray-300 rounded-lg hover:bg-white hover:border-gray-400
                     transition-all duration-150"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-green-600" aria-hidden="true" />
              <span className="text-green-600">{t("copied")}</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" aria-hidden="true" />
              {t("copyToClipboard")}
            </>
          )}
        </button>
      </div>

      {/* ── Body ── */}
      <div className="p-12 space-y-12">
        {/* Opening — literary drop-cap */}
        <div className="prose prose-lg max-w-none">
          <span className="text-6xl float-left font-serif text-amber-700 leading-none mr-3 mt-1">
            {story.opening.charAt(0)}
          </span>
          <span className="text-gray-900 font-serif leading-relaxed text-lg">
            {story.opening.substring(1)}
          </span>
        </div>

        {/* Chapters */}
        {story.chapters.map((ch, idx) => (
          <div key={idx} className="border-t border-gray-200 pt-12">
            <h3 className="text-2xl font-serif text-gray-900 mb-6 text-center">
              {ch.title}
            </h3>
            <p className="text-gray-900 font-serif leading-relaxed text-lg">{ch.text}</p>
          </div>
        ))}

        {/* Revelation */}
        <div className="border-t border-gray-200 pt-12">
          <h3 className="text-2xl font-serif text-gray-900 mb-6 text-center">
            {t("theRevelation")}
          </h3>
          <p className="text-gray-900 font-serif leading-relaxed text-lg">
            {story.conclusion}
          </p>
        </div>

        {/* Follow-up answer */}
        {followUp.answer && (
          <div className="border-t border-gray-200 pt-12">
            <h3 className="text-2xl font-serif text-gray-900 mb-6 text-center">
              {t("furtherExploration")}
            </h3>
            <p className="text-gray-900 font-serif leading-relaxed text-lg">
              {followUp.answer}
            </p>
          </div>
        )}

        {followUp.error && (
          <ErrorBanner message={followUp.error} />
        )}
      </div>

      {/* ── Footer ── */}
      <div className="bg-gray-50 p-8 border-t border-gray-200">
        <div className="mb-6">
          <h4 className="text-lg font-serif text-gray-900 mb-4 text-center">
            {t("wantDigDeeper")}
          </h4>
          <div className="flex gap-3">
            <input
              type="text"
              value={followUp.question}
              onChange={(e) => onFollowUpChange(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && !followUp.isLoading && onFollowUpSubmit()
              }
              placeholder={t("askAboutDetails")}
              disabled={followUp.isLoading}
              aria-label="Follow-up question"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-serif
                         disabled:opacity-50"
            />
            <button
              onClick={onFollowUpSubmit}
              disabled={followUp.isLoading || !followUp.question.trim()}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400
                         text-white rounded-lg font-serif transition-all duration-200
                         flex items-center gap-2 disabled:cursor-not-allowed"
            >
              {followUp.isLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent
                                   rounded-full animate-spin" aria-hidden="true" />
                  {t("researching")}
                </>
              ) : (
                t("ask")
              )}
            </button>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={onReset}
            className="px-8 py-3 bg-gray-800 hover:bg-gray-900 text-white
                       rounded-lg font-serif text-lg transition-all duration-200"
          >
            {t("discoverAnother")}
          </button>
        </div>
      </div>
    </div>
  );
};


// ===== src/App.tsx =====

import React from "react";
import { Book, Feather } from "lucide-react";
import { useStoryEngine } from "./hooks/useStoryEngine";
import { StoryInput } from "./components/StoryInput";
import { StoryViewer } from "./components/StoryViewer";
import { ProgressView } from "./components/ProgressView";
import { ErrorBanner } from "./components/ErrorBanner";
import { t } from "./utils/locales";
import type { GenerationPhase } from "./types/story.types";

const GENERATING_PHASES = new Set<GenerationPhase>([
  "planning",
  "opening",
  "chapters",
  "conclusion",
  "binding",
]);

const App: React.FC = () => {
  const engine = useStoryEngine();
  const isGenerating = GENERATING_PHASES.has(engine.generation.phase);
  const hasError = engine.generation.phase === "error";

  const dismissError = () => engine.reset();

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* ── Header ── */}
        <header className="text-center mb-12 pt-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Book className="w-6 h-6 text-amber-800" aria-hidden="true" />
            <h1 className="text-5xl font-serif text-gray-900 font-normal">
              {t("originStories")}
            </h1>
            <Feather className="w-6 h-6 text-amber-800" aria-hidden="true" />
          </div>
          <p className="text-gray-700 text-xl font-serif italic">
            {t("legendaryBeginnings")}
          </p>
        </header>

        {/* ── Error banner ── */}
        {hasError && engine.generation.errorMessage && (
          <ErrorBanner
            message={engine.generation.errorMessage}
            onDismiss={dismissError}
          />
        )}

        {/* ── Input (visible until a story is ready) ── */}
        {!engine.story && (
          <StoryInput
            topic={engine.topic}
            isGenerating={isGenerating}
            onTopicChange={engine.setTopic}
            onSubmit={engine.generateStory}
          />
        )}

        {/* ── Generation progress ── */}
        {isGenerating && (
          <ProgressView
            phase={engine.generation.phase}
            progress={engine.generation.progress}
            stepLabel={engine.generation.stepLabel}
          />
        )}

        {/* ── Completed story ── */}
        {engine.story && (
          <StoryViewer
            story={engine.story}
            followUp={engine.followUp}
            onFollowUpChange={engine.setFollowUpQuestion}
            onFollowUpSubmit={engine.submitFollowUp}
            onReset={engine.reset}
          />
        )}

        {/* ── Footer ── */}
        <footer className="text-center mt-12 pb-8 text-gray-400 text-sm font-serif">
          LoreForge AI — every legend has a beginning
        </footer>
      </div>
    </div>
  );
};

export default App;
