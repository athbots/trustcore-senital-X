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
}


// ===== src/utils/jsonParser.ts =====

/**
 * Safely parses a JSON string returned by the AI, stripping any accidental
 * markdown fences before attempting to parse.
 *
 * @throws {Error} if the string cannot be parsed after sanitisation.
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
      `[jsonParser] Failed to parse AI response.\nRaw (first 300 chars): ${raw.slice(0, 300)}\nCause: ${cause}`
    );
  }
}


// ===== src/utils/locales.ts =====

const TRANSLATIONS: Record<string, Record<string, string>> = {
  "en-US": {
    originStories: "Origin Stories",
    legendaryBeginnings: "Discover the legendary beginnings of anything your heart desires",
    whatOriginStory: "What origin story shall we tell?",
    enterAnything: "Enter anything - an object, concept, tradition, or invention",
    placeholderText: "e.g., coffee, the internet, democracy, pizza...",
    begin: "Begin",
    generating: "Generating...",
    doingDigging: "Doing my digging",
    planningStructure: "Planning the narrative structure...",
    craftingOpening: "Crafting the opening...",
    buildingNarrative: "Building the narrative...",
    craftingRevelation: "Crafting the revelation...",
    bindingPages: "Binding the pages...",
    complete: "Complete!",
    errorOccurred: "An error occurred while crafting your story. Please try again.",
    theRevelation: "The Revelation",
    furtherExploration: "Further Exploration",
    wantDigDeeper: "Want to dig deeper?",
    askAboutDetails: "Ask about specific details, connections, or implications...",
    researching: "Researching...",
    ask: "Ask",
    discoverAnother: "Discover another origin",
    followUpError:
      "I apologize, but I encountered an error while researching your question. Please try asking again.",
    claudePromptSuffix: "Please respond in ${locale} language",
  },
  "es-ES": {
    originStories: "Historias de Origen",
    legendaryBeginnings:
      "Descubre los comienzos legendarios de cualquier cosa que tu corazón desee",
    whatOriginStory: "¿Qué historia de origen contaremos?",
    enterAnything: "Ingresa cualquier cosa - un objeto, concepto, tradición o invención",
    placeholderText: "ej., café, internet, democracia, pizza...",
    begin: "Comenzar",
    generating: "Generando...",
    doingDigging: "Investigando",
    planningStructure: "Planificando la estructura narrativa...",
    craftingOpening: "Creando la apertura...",
    buildingNarrative: "Construyendo la narrativa...",
    craftingRevelation: "Creando la revelación...",
    bindingPages: "Encuadernando las páginas...",
    complete: "¡Completo!",
    errorOccurred: "Ocurrió un error al crear tu historia. Por favor, inténtalo de nuevo.",
    theRevelation: "La Revelación",
    furtherExploration: "Exploración Adicional",
    wantDigDeeper: "¿Quieres profundizar más?",
    askAboutDetails:
      "Pregunta sobre detalles específicos, conexiones o implicaciones...",
    researching: "Investigando...",
    ask: "Preguntar",
    discoverAnother: "Descubrir otro origen",
    followUpError:
      "Me disculpo, pero encontré un error al investigar tu pregunta. Por favor, intenta preguntar de nuevo.",
    claudePromptSuffix: "Por favor responde en idioma ${locale}",
  },
};

function resolveLocale(locale: string): string {
  if (TRANSLATIONS[locale]) return locale;
  const lang = locale.split("-")[0];
  const match = Object.keys(TRANSLATIONS).find((k) => k.startsWith(`${lang}-`));
  return match ?? "en-US";
}

const appLocale = "{{APP_LOCALE}}";
const browserLocale =
  (typeof navigator !== "undefined" &&
    (navigator.languages?.[0] ?? navigator.language)) ||
  "en-US";

export const activeLocale: string =
  appLocale !== "{{APP_LOCALE}}"
    ? resolveLocale(appLocale)
    : resolveLocale(browserLocale);

export function t(key: string): string {
  return TRANSLATIONS[activeLocale]?.[key] ?? TRANSLATIONS["en-US"]?.[key] ?? key;
}


// ===== src/utils/promptBuilder.ts =====

import { activeLocale, t } from "./locales";
import type { Plan, Story } from "../types/story.types";

const localeSuffix = () =>
  t("claudePromptSuffix").replace("${locale}", activeLocale);

export const promptBuilder = {
  plan(topic: string): string {
    return `You are a master storyteller planning an origin story for "${topic}".

Create a compelling narrative structure for this origin story. Consider:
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
    { "chapter": 1, "title": "Chapter title", "focus": "What this chapter should cover", "tone": "The emotional tone for this part" },
    { "chapter": 2, "title": "Chapter title", "focus": "What this chapter should cover", "tone": "The emotional tone for this part" },
    { "chapter": 3, "title": "Chapter title", "focus": "What this chapter should cover", "tone": "The emotional tone for this part" }
  ],
  "keyElements": ["important element 1", "important element 2", "important element 3"]
}

${localeSuffix()}

DO NOT OUTPUT ANYTHING OTHER THAN VALID JSON.`;
  },

  opening(topic: string, plan: Plan): string {
    return `You are writing the opening of an origin story for "${topic}".

STORY PLAN:
${JSON.stringify(plan, null, 2)}

Write a captivating opening that sets the scene and draws readers into the origin story. Establish the world, atmosphere, and hint at the mystery to come. Write in a literary, engaging style that feels timeless and mythic. Approximately 150-200 words.

${localeSuffix()}

Respond ONLY with a valid JSON object:
{
  "text": "The opening text here",
  "summary": "Brief summary of what happened in this opening"
}

DO NOT OUTPUT ANYTHING OTHER THAN VALID JSON.`;
  },

  chapter(
    topic: string,
    plan: Plan,
    chapterStructure: Plan["structure"][number],
    storyContext: string
  ): string {
    return `You are continuing an origin story for "${topic}".

COMPLETE STORY CONTEXT:
Story Plan: ${JSON.stringify(plan, null, 2)}
Previous Story Events: ${storyContext}

Current Chapter to Write: ${JSON.stringify(chapterStructure, null, 2)}

Write this chapter of the origin story. It should flow naturally from what came before and advance the narrative toward the origin revelation. Maintain the literary, mythic tone. Approximately 150-200 words.

${localeSuffix()}

Respond ONLY with a valid JSON object:
{
  "text": "The chapter text here",
  "summary": "Brief summary of what happened in this chapter"
}

DO NOT OUTPUT ANYTHING OTHER THAN VALID JSON.`;
  },

  conclusion(topic: string, plan: Plan, storyContext: string): string {
    return `You are writing the powerful conclusion to an origin story for "${topic}".

COMPLETE STORY CONTEXT:
Story Plan: ${JSON.stringify(plan, null, 2)}
Full Story Events So Far: ${storyContext}

Write a satisfying conclusion that reveals the true origin and brings the story full circle. This should be the climactic moment where everything comes together — the revelation of how "${topic}" truly came to be. Make it memorable and emotionally resonant. Approximately 150-200 words.

${localeSuffix()}

Respond ONLY with a valid JSON object:
{
  "text": "The conclusion text here"
}

DO NOT OUTPUT ANYTHING OTHER THAN VALID JSON.`;
  },

  followUp(question: string, story: Story): string {
    return `You are an expert researcher responding to a follow-up question about an origin story.

ORIGINAL STORY CONTEXT:
Title: ${story.title}
Theme: ${story.theme}
Full Story Content:
Opening: ${story.opening}
${story.chapters.map((ch, i) => `Chapter ${i + 1} - ${ch.title}: ${ch.text}`).join("\n")}
Conclusion: ${story.conclusion}

FOLLOW-UP QUESTION: "${question}"

Provide a thoughtful, detailed response based on the story context and your knowledge of the subject. Write in an engaging, informative tone that matches the storytelling style of the original piece. Approximately 100-150 words.

${localeSuffix()}

Respond ONLY with a valid JSON object:
{
  "answer": "Your detailed response here"
}

DO NOT OUTPUT ANYTHING OTHER THAN VALID JSON.`;
  },
} as const;


// ===== src/services/ai.service.ts =====

import { safeParse } from "../utils/jsonParser";
import { promptBuilder } from "../utils/promptBuilder";
import type {
  Chapter,
  ChapterResult,
  ConclusionResult,
  FollowUpResponse,
  OpeningResult,
  Plan,
  Story,
} from "../types/story.types";

/** Thin wrapper so no module other than this one ever touches window.claude */
async function complete(prompt: string): Promise<string> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (window as any).claude.complete(prompt);
}

export const aiService = {
  async generatePlan(topic: string): Promise<Plan> {
    const raw = await complete(promptBuilder.plan(topic));
    return safeParse<Plan>(raw);
  },

  async generateOpening(topic: string, plan: Plan): Promise<OpeningResult> {
    const raw = await complete(promptBuilder.opening(topic, plan));
    return safeParse<OpeningResult>(raw);
  },

  async generateChapter(
    topic: string,
    plan: Plan,
    chapterStructure: Plan["structure"][number],
    storyContext: string
  ): Promise<ChapterResult> {
    const raw = await complete(
      promptBuilder.chapter(topic, plan, chapterStructure, storyContext)
    );
    return safeParse<ChapterResult>(raw);
  },

  async generateConclusion(
    topic: string,
    plan: Plan,
    storyContext: string
  ): Promise<ConclusionResult> {
    const raw = await complete(promptBuilder.conclusion(topic, plan, storyContext));
    return safeParse<ConclusionResult>(raw);
  },

  async answerFollowUp(question: string, story: Story): Promise<FollowUpResponse> {
    const raw = await complete(promptBuilder.followUp(question, story));
    return safeParse<FollowUpResponse>(raw);
  },
} as const;


// ===== src/hooks/useStoryEngine.ts =====

import { useCallback, useState } from "react";
import { aiService } from "../services/ai.service";
import { t } from "../utils/locales";
import type {
  Chapter,
  GenerationPhase,
  GenerationState,
  Story,
} from "../types/story.types";

interface StoryEngineState {
  topic: string;
  story: Story | null;
  generation: GenerationState;
  followUp: {
    question: string;
    answer: string;
    isLoading: boolean;
  };
}

interface StoryEngineActions {
  setTopic: (topic: string) => void;
  setFollowUpQuestion: (q: string) => void;
  generateStory: () => Promise<void>;
  submitFollowUp: () => Promise<void>;
  reset: () => void;
}

const PHASE_CONFIG: Record<
  Exclude<GenerationPhase, "idle" | "error">,
  { label: string; progress: number }
> = {
  planning:  { label: "planningStructure", progress: 20 },
  opening:   { label: "craftingOpening",   progress: 40 },
  chapters:  { label: "buildingNarrative", progress: 60 },
  conclusion:{ label: "craftingRevelation",progress: 80 },
  binding:   { label: "bindingPages",      progress: 100 },
  complete:  { label: "complete",          progress: 100 },
};

const INITIAL_STATE: StoryEngineState = {
  topic: "",
  story: null,
  generation: { phase: "idle", progress: 0, stepLabel: "" },
  followUp:   { question: "", answer: "", isLoading: false },
};

export function useStoryEngine(): StoryEngineState & StoryEngineActions {
  const [state, setState] = useState<StoryEngineState>(INITIAL_STATE);

  // ─── Helpers ─────────────────────────────────────────────────────────────

  const setPhase = useCallback((phase: GenerationPhase) => {
    setState((prev) => ({
      ...prev,
      generation: {
        phase,
        progress: phase === "idle" || phase === "error"
          ? 0
          : PHASE_CONFIG[phase as keyof typeof PHASE_CONFIG]?.progress ?? 0,
        stepLabel: phase === "idle" || phase === "error"
          ? ""
          : t(PHASE_CONFIG[phase as keyof typeof PHASE_CONFIG]?.label ?? ""),
      },
    }));
  }, []);

  // ─── Public actions ───────────────────────────────────────────────────────

  const setTopic = useCallback((topic: string) => {
    setState((prev) => ({ ...prev, topic }));
  }, []);

  const setFollowUpQuestion = useCallback((question: string) => {
    setState((prev) => ({
      ...prev,
      followUp: { ...prev.followUp, question },
    }));
  }, []);

  const generateStory = useCallback(async () => {
    const { topic } = state;
    if (!topic.trim()) return;

    setState((prev) => ({
      ...prev,
      story: null,
      followUp: INITIAL_STATE.followUp,
      generation: { phase: "planning", progress: 20, stepLabel: t("planningStructure") },
    }));

    try {
      // 1. Plan
      setPhase("planning");
      const plan = await aiService.generatePlan(topic);

      // 2. Opening
      setPhase("opening");
      const opening = await aiService.generateOpening(topic, plan);

      // 3. Chapters (sequential; each needs prior context)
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

      // 4. Conclusion
      setPhase("conclusion");
      const conclusion = await aiService.generateConclusion(topic, plan, storyContext);

      // 5. Assemble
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
        generation: { phase: "complete", progress: 100, stepLabel: t("complete") },
      }));
    } catch (err) {
      console.error("[useStoryEngine] generateStory error:", err);
      setState((prev) => ({
        ...prev,
        generation: { phase: "error", progress: 0, stepLabel: t("errorOccurred") },
      }));
    }
  }, [state.topic, setPhase]);

  const submitFollowUp = useCallback(async () => {
    const { story, followUp } = state;
    if (!story || !followUp.question.trim()) return;

    setState((prev) => ({
      ...prev,
      followUp: { ...prev.followUp, isLoading: true, answer: "" },
    }));

    try {
      const { answer } = await aiService.answerFollowUp(followUp.question, story);
      setState((prev) => ({
        ...prev,
        followUp: { ...prev.followUp, answer, isLoading: false },
      }));
    } catch (err) {
      console.error("[useStoryEngine] submitFollowUp error:", err);
      setState((prev) => ({
        ...prev,
        followUp: {
          ...prev.followUp,
          answer: t("followUpError"),
          isLoading: false,
        },
      }));
    }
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


// ===== src/components/ProgressView.tsx =====

import React from "react";
import type { GenerationPhase } from "../types/story.types";
import { t } from "../utils/locales";

interface Props {
  phase: GenerationPhase;
  progress: number;
  stepLabel: string;
}

// ── Animated SVG scenes ───────────────────────────────────────────────────────

const PlanningScene: React.FC = () => (
  <svg width="120" height="120" viewBox="0 0 120 120" className="mx-auto mb-4">
    <defs>
      <radialGradient id="inkGradient" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#6b7280" />
        <stop offset="100%" stopColor="#374151" />
      </radialGradient>
    </defs>
    <g transform="translate(60, 60)">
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
      <circle cx="35" cy="5" r="2" fill="url(#inkGradient)">
        <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
      </circle>
      <g opacity="0.6">
        <line x1="-40" y1="20" x2="20" y2="20" stroke="#6b7280" strokeWidth="1">
          <animate attributeName="x2" values="20;40;20" dur="4s" repeatCount="indefinite" />
        </line>
        <line x1="-40" y1="30" x2="15" y2="30" stroke="#6b7280" strokeWidth="1">
          <animate attributeName="x2" values="15;35;15" dur="4.5s" repeatCount="indefinite" />
        </line>
        <line x1="-40" y1="40" x2="25" y2="40" stroke="#6b7280" strokeWidth="1">
          <animate attributeName="x2" values="25;45;25" dur="3.5s" repeatCount="indefinite" />
        </line>
      </g>
    </g>
  </svg>
);

const OpeningScene: React.FC = () => (
  <svg width="120" height="120" viewBox="0 0 120 120" className="mx-auto mb-4">
    <defs>
      <linearGradient id="bookGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#a16207" />
        <stop offset="100%" stopColor="#92400e" />
      </linearGradient>
    </defs>
    <g transform="translate(60, 60)">
      <rect x="-40" y="-30" width="35" height="60" fill="url(#bookGradient)"
        stroke="#6b7280" strokeWidth="2" rx="3">
        <animateTransform attributeName="transform" type="rotate"
          values="0;-20;0" dur="3s" repeatCount="indefinite" />
      </rect>
      <rect x="5" y="-30" width="35" height="60" fill="url(#bookGradient)"
        stroke="#6b7280" strokeWidth="2" rx="3">
        <animateTransform attributeName="transform" type="rotate"
          values="0;20;0" dur="3s" repeatCount="indefinite" />
      </rect>
      {[{ cx: -20, cy: -40, r: 2, fill: "#9ca3af", dur: 1.5, begin: 0 },
        { cx:   0, cy: -45, r: 1.5, fill: "#6b7280", dur: 2, begin: 0.5 },
        { cx:  20, cy: -38, r: 2.5, fill: "#a16207", dur: 1.8, begin: 1 }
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
  <svg width="120" height="120" viewBox="0 0 120 120" className="mx-auto mb-4">
    <defs>
      <linearGradient id="pageGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f9fafb" />
        <stop offset="100%" stopColor="#e5e7eb" />
      </linearGradient>
    </defs>
    <g transform="translate(60, 60)">
      <rect x="-35" y="-25" width="70" height="50" fill="#6b7280" rx="3" />
      {[0, 0.3, 0.6].map((begin, i) => (
        <rect key={i} x="-30" y="-20" width="60" height="40"
          fill="url(#pageGradient)" stroke="#9ca3af" strokeWidth="1" rx="2"
          opacity={1 - i * 0.3}>
          <animateTransform attributeName="transform" type="rotateY"
            values="0;180;0" dur="2s" repeatCount="indefinite" begin={`${begin}s`} />
        </rect>
      ))}
      <g opacity="0.8">
        {([-10, -5, 0, 5, 10] as const).map((y, i) => {
          const len = [40, 35, 45, 38, 42][i];
          const dur = [1.5, 1.8, 1.3, 1.6, 1.4][i];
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
  <svg width="120" height="120" viewBox="0 0 120 120" className="mx-auto mb-4">
    <defs>
      <radialGradient id="glowGradient" cx="50%" cy="50%" r="50%">
        <stop offset="0%"   stopColor="#d1d5db" />
        <stop offset="70%"  stopColor="#9ca3af" />
        <stop offset="100%" stopColor="#6b7280" />
      </radialGradient>
    </defs>
    <g transform="translate(60, 60)">
      <circle cx="0" cy="0" r="25" fill="url(#glowGradient)" opacity="0.8">
        <animate attributeName="r" values="20;30;20" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite" />
      </circle>
      {[
        [0, -40, 0, -25], [28, -28, 20, -20], [40, 0, 25, 0], [28, 28, 20, 20],
        [0, 40, 0, 25], [-28, 28, -20, 20], [-40, 0, -25, 0], [-28, -28, -20, -20],
      ].map(([x1, y1, x2, y2], i) => (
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
  <svg width="120" height="120" viewBox="0 0 120 120" className="mx-auto mb-4">
    <defs>
      <linearGradient id="leatherGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%"   stopColor="#6b7280" />
        <stop offset="50%"  stopColor="#4b5563" />
        <stop offset="100%" stopColor="#374151" />
      </linearGradient>
    </defs>
    <g transform="translate(60, 60)">
      <rect x="-30" y="-35" width="60" height="70" fill="url(#leatherGradient)"
        stroke="#374151" strokeWidth="2" rx="5">
        <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
      </rect>
      <rect x="-25" y="-30" width="50" height="60" fill="none"
        stroke="#a16207" strokeWidth="1" rx="3" />
      {([-20, 20] as const).map((cx, i) => (
        <circle key={i} cx={cx} cy="0" r="3" fill="#a16207">
          <animate attributeName="fill" values="#a16207;#92400e;#a16207"
            dur="1.5s" repeatCount="indefinite" begin={`${i * 0.5}s`} />
        </circle>
      ))}
      <rect x="-15" y="-15" width="30" height="30" fill="#f3f4f6"
        stroke="#9ca3af" strokeWidth="1" rx="2" />
      {[[-35, -40, "#9ca3af", 0], [35, -40, "#6b7280", 0.3],
        [-35, 40, "#a1a1aa", 0.6], [35, 40, "#9ca3af", 0.9]
      ].map(([cx, cy, fill, begin], i) => (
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

// ── ProgressView ──────────────────────────────────────────────────────────────

export const ProgressView: React.FC<Props> = ({ phase, progress, stepLabel }) => {
  const Scene = SCENE_MAP[phase];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 mb-8">
      <div className="text-center mb-8">
        {Scene && <Scene />}
        <h3 className="text-xl font-serif text-gray-900 mb-2">{t("doingDigging")}</h3>
        <p className="text-gray-600 font-serif">{stepLabel}</p>
      </div>
      <div className="w-full bg-gray-200 rounded h-2">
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
      <h2 className="text-2xl font-serif text-gray-900 mb-4">{t("whatOriginStory")}</h2>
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
        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none
                   focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg font-serif"
      />
      <button
        onClick={onSubmit}
        disabled={isGenerating || !topic.trim()}
        className="px-8 py-3 bg-gray-800 hover:bg-gray-900 disabled:bg-gray-400
                   text-white rounded-lg font-serif text-lg transition-all duration-200
                   flex items-center gap-2"
      >
        {isGenerating ? (
          <>
            <span className="w-5 h-5 border-2 border-white border-t-transparent
                             rounded-full animate-spin" />
            {t("generating")}
          </>
        ) : (
          <>
            {t("begin")}
            <ChevronRight className="w-5 h-5" />
          </>
        )}
      </button>
    </div>
  </div>
);


// ===== src/components/StoryViewer.tsx =====

import React from "react";
import { Book } from "lucide-react";
import type { Story } from "../types/story.types";
import { t } from "../utils/locales";

interface Props {
  story: Story;
  followUp: {
    question: string;
    answer: string;
    isLoading: boolean;
  };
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
}) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
    {/* ── Cover ── */}
    <div className="bg-amber-800 p-12 text-center text-white">
      <h1 className="text-4xl font-serif font-normal mb-4 leading-tight">{story.title}</h1>
      <p className="text-xl font-serif italic opacity-90">{story.theme}</p>
      <div className="mt-8 flex justify-center">
        <Book className="w-12 h-12 opacity-80" />
      </div>
    </div>

    {/* ── Body ── */}
    <div className="p-12 space-y-12">
      {/* Opening — drop-cap on first character */}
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
          <h3 className="text-2xl font-serif text-gray-900 mb-6 text-center">{ch.title}</h3>
          <p className="text-gray-900 font-serif leading-relaxed text-lg">{ch.text}</p>
        </div>
      ))}

      {/* Conclusion */}
      <div className="border-t border-gray-200 pt-12">
        <h3 className="text-2xl font-serif text-gray-900 mb-6 text-center">
          {t("theRevelation")}
        </h3>
        <p className="text-gray-900 font-serif leading-relaxed text-lg">{story.conclusion}</p>
      </div>

      {/* Follow-up answer */}
      {followUp.answer && (
        <div className="border-t border-gray-200 pt-12">
          <h3 className="text-2xl font-serif text-gray-900 mb-6 text-center">
            {t("furtherExploration")}
          </h3>
          <p className="text-gray-900 font-serif leading-relaxed text-lg">{followUp.answer}</p>
        </div>
      )}
    </div>

    {/* ── Footer ── */}
    <div className="bg-gray-50 p-8 border-t border-gray-200">
      {/* Follow-up input */}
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
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none
                       focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-serif"
          />
          <button
            onClick={onFollowUpSubmit}
            disabled={followUp.isLoading || !followUp.question.trim()}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400
                       text-white rounded-lg font-serif transition-all duration-200
                       flex items-center gap-2"
          >
            {followUp.isLoading ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent
                                 rounded-full animate-spin inline-block" />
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


// ===== src/App.tsx =====

import React from "react";
import { Book, Feather } from "lucide-react";
import { useStoryEngine } from "./hooks/useStoryEngine";
import { StoryInput } from "./components/StoryInput";
import { StoryViewer } from "./components/StoryViewer";
import { ProgressView } from "./components/ProgressView";
import { t } from "./utils/locales";

const GENERATING_PHASES = new Set([
  "planning", "opening", "chapters", "conclusion", "binding",
]);

const App: React.FC = () => {
  const engine = useStoryEngine();
  const isGenerating = GENERATING_PHASES.has(engine.generation.phase);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* ── Header ── */}
        <div className="text-center mb-12 pt-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Book className="w-6 h-6 text-amber-800" />
            <h1 className="text-5xl font-serif text-gray-900 font-normal">
              {t("originStories")}
            </h1>
            <Feather className="w-6 h-6 text-amber-800" />
          </div>
          <p className="text-gray-700 text-xl font-serif italic">
            {t("legendaryBeginnings")}
          </p>
        </div>

        {/* ── Input (hidden once a story exists) ── */}
        {!engine.story && (
          <StoryInput
            topic={engine.topic}
            isGenerating={isGenerating}
            onTopicChange={engine.setTopic}
            onSubmit={engine.generateStory}
          />
        )}

        {/* ── Progress indicator ── */}
        {isGenerating && (
          <ProgressView
            phase={engine.generation.phase}
            progress={engine.generation.progress}
            stepLabel={engine.generation.stepLabel}
          />
        )}

        {/* ── Story ── */}
        {engine.story && (
          <StoryViewer
            story={engine.story}
            followUp={engine.followUp}
            onFollowUpChange={engine.setFollowUpQuestion}
            onFollowUpSubmit={engine.submitFollowUp}
            onReset={engine.reset}
          />
        )}
      </div>
    </div>
  );
};

export default App;
