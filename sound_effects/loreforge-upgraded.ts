// ╔══════════════════════════════════════════════════════════════════╗
// ║     LOREFORGE AI — ADAPTIVE NARRATIVE INTELLIGENCE SYSTEM        ║
// ║                  CHANGED FILES ONLY                              ║
// ╚══════════════════════════════════════════════════════════════════╝
//
// CHANGED FILES
// ─────────────────────────────────────────────────────────────────
// src/types/story.types.ts         ← NarrativeMode, ModeConfig, QuickAction added
// src/utils/locales.ts             ← mode UI strings added
// src/utils/promptBuilder.ts       ← mode-aware prompts, quick-action prompts
// src/hooks/useStoryEngine.ts      ← mode state, narration engine, quick actions
// src/components/ModeSelector.tsx  ← NEW: mode picker UI
// src/components/StoryTimeline.tsx ← NEW: visual structure timeline
// src/components/NarrationBar.tsx  ← NEW: play/pause voice narration
// src/components/QuickActions.tsx  ← NEW: smart follow-up action buttons
// src/components/StoryViewer.tsx   ← integrates all new components
// src/App.tsx                      ← threads mode state down
// ─────────────────────────────────────────────────────────────────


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

// ── New types ──────────────────────────────────────────────────────

export type NarrativeMode = "story" | "student" | "expert" | "simplified";

export interface ModeConfig {
  id: NarrativeMode;
  label: string;
  tagline: string;
  icon: string;
  toneDirective: string;   // injected into every prompt
  depthDirective: string;  // injected into every prompt
}

export type QuickActionId =
  | "explain_deeper"
  | "real_world_impact"
  | "simplify_this";

export interface QuickAction {
  id: QuickActionId;
  label: string;
  icon: string;
  promptVerb: string; // used by promptBuilder
}

export type NarrationStatus = "idle" | "playing" | "paused";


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
    downloadStory: "Download",
    copyToClipboard: "Copy",
    copied: "Copied!",
    // Mode selector
    chooseMode: "Intelligence Mode",
    modeStory: "Story",
    modeStudent: "Student",
    modeExpert: "Expert",
    modeSimplified: "Simple",
    modeStoryTagline: "Timeless narrative",
    modeStudentTagline: "Learn as you read",
    modeExpertTagline: "Deep & technical",
    modeSimplifiedTagline: "ELI5 style",
    // Narration
    listenToStory: "Listen",
    pauseNarration: "Pause",
    resumeNarration: "Resume",
    narrationUnavailable: "Voice not available in this browser",
    // Quick actions
    quickActions: "Quick insights",
    explainDeeper: "Explain deeper",
    realWorldImpact: "Real-world impact",
    simplifyThis: "Simplify this",
    // Timeline
    storyTimeline: "Story Structure",
    timelineOpening: "Opening",
    timelineConclusion: "Revelation",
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
    downloadStory: "Descargar",
    copyToClipboard: "Copiar",
    copied: "¡Copiado!",
    chooseMode: "Modo de Inteligencia",
    modeStory: "Historia",
    modeStudent: "Estudiante",
    modeExpert: "Experto",
    modeSimplified: "Simple",
    modeStoryTagline: "Narrativa atemporal",
    modeStudentTagline: "Aprende leyendo",
    modeExpertTagline: "Profundo y técnico",
    modeSimplifiedTagline: "Estilo ELI5",
    listenToStory: "Escuchar",
    pauseNarration: "Pausar",
    resumeNarration: "Reanudar",
    narrationUnavailable: "Voz no disponible en este navegador",
    quickActions: "Perspectivas rápidas",
    explainDeeper: "Explicar más",
    realWorldImpact: "Impacto real",
    simplifyThis: "Simplificar",
    storyTimeline: "Estructura",
    timelineOpening: "Apertura",
    timelineConclusion: "Revelación",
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


// ===== src/utils/modeConfig.ts  (NEW) =====

import type { ModeConfig, NarrativeMode, QuickAction } from "../types/story.types";
import { t } from "./locales";

export function getModeConfigs(): ModeConfig[] {
  return [
    {
      id: "story",
      label: t("modeStory"),
      tagline: t("modeStoryTagline"),
      icon: "📖",
      toneDirective:
        "Write in a timeless, literary, mythic tone — evocative and emotionally resonant.",
      depthDirective:
        "Prioritise narrative beauty, imagery, and atmosphere over factual density.",
    },
    {
      id: "student",
      label: t("modeStudent"),
      tagline: t("modeStudentTagline"),
      icon: "🎓",
      toneDirective:
        "Write in a clear, encouraging, educational tone — as if explaining to a curious high-school student.",
      depthDirective:
        "Include brief explanations of key concepts. Use relatable analogies and define any technical terms in plain English.",
    },
    {
      id: "expert",
      label: t("modeExpert"),
      tagline: t("modeExpertTagline"),
      icon: "🔬",
      toneDirective:
        "Write with scholarly precision — analytical, nuanced, and intellectually rigorous.",
      depthDirective:
        "Include technical context, historical accuracy, causal mechanisms, and cite relevant cultural or scientific frameworks where applicable. Assume a well-read adult audience.",
    },
    {
      id: "simplified",
      label: t("modeSimplified"),
      tagline: t("modeSimplifiedTagline"),
      icon: "✨",
      toneDirective:
        "Write in a playful, ultra-simple ELI5 (Explain Like I'm 5) tone — warm, friendly, and joyful.",
      depthDirective:
        "Use only the simplest words. Avoid jargon completely. Use fun comparisons and short sentences. Make it delightful for any reader.",
    },
  ];
}

export function getModeConfig(id: NarrativeMode): ModeConfig {
  return getModeConfigs().find((m) => m.id === id)!;
}

export function getQuickActions(): QuickAction[] {
  return [
    {
      id: "explain_deeper",
      label: t("explainDeeper"),
      icon: "🔍",
      promptVerb:
        "Provide a significantly deeper explanation of the key concepts in this story — include historical context, causation, and nuance that the main story may have glossed over.",
    },
    {
      id: "real_world_impact",
      label: t("realWorldImpact"),
      icon: "🌍",
      promptVerb:
        "Explain the real-world impact of this topic today — how does its origin still shape modern life, culture, technology, or society?",
    },
    {
      id: "simplify_this",
      label: t("simplifyThis"),
      icon: "💡",
      promptVerb:
        "Summarise the entire origin story in extremely simple, playful language — as if explaining it to a curious 8-year-old. Use fun analogies.",
    },
  ];
}


// ===== src/utils/promptBuilder.ts =====

import { activeLocale, t } from "./locales";
import { getModeConfig } from "./modeConfig";
import type { NarrativeMode, Plan, QuickAction, Story } from "../types/story.types";

const localeSuffix = (): string =>
  t("claudePromptSuffix").replace("${locale}", activeLocale);

function modeDirectives(mode: NarrativeMode): string {
  const cfg = getModeConfig(mode);
  return [
    `TONE: ${cfg.toneDirective}`,
    `DEPTH: ${cfg.depthDirective}`,
  ].join("\n");
}

export const promptBuilder = {
  plan(topic: string, mode: NarrativeMode): string {
    return `You are a master storyteller planning an origin story for "${topic}".

${modeDirectives(mode)}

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

  opening(topic: string, plan: Plan, mode: NarrativeMode): string {
    return `You are writing the opening of an origin story for "${topic}".

${modeDirectives(mode)}

STORY PLAN:
${JSON.stringify(plan, null, 2)}

Write a captivating opening (~150-200 words) that sets the scene, establishes atmosphere, and hints at the mystery ahead. Apply the TONE and DEPTH directives above rigorously.

${localeSuffix()}
Respond ONLY with valid JSON:
{ "text": "The opening text here", "summary": "Brief summary of the opening" }
DO NOT OUTPUT ANYTHING OTHER THAN VALID JSON.`;
  },

  chapter(
    topic: string,
    plan: Plan,
    chapterStructure: Plan["structure"][number],
    storyContext: string,
    mode: NarrativeMode
  ): string {
    return `You are continuing an origin story for "${topic}".

${modeDirectives(mode)}

STORY PLAN: ${JSON.stringify(plan, null, 2)}
PREVIOUS EVENTS: ${storyContext}
CURRENT CHAPTER: ${JSON.stringify(chapterStructure, null, 2)}

Write this chapter (~150-200 words). Flow naturally from what came before. Apply the TONE and DEPTH directives above rigorously.

${localeSuffix()}
Respond ONLY with valid JSON:
{ "text": "The chapter text here", "summary": "Brief summary of this chapter" }
DO NOT OUTPUT ANYTHING OTHER THAN VALID JSON.`;
  },

  conclusion(
    topic: string,
    plan: Plan,
    storyContext: string,
    mode: NarrativeMode
  ): string {
    return `You are writing the climactic conclusion of an origin story for "${topic}".

${modeDirectives(mode)}

STORY PLAN: ${JSON.stringify(plan, null, 2)}
FULL STORY SO FAR: ${storyContext}

Write a satisfying revelation (~150-200 words) that reveals the true origin and brings everything full circle. Apply the TONE and DEPTH directives above rigorously.

${localeSuffix()}
Respond ONLY with valid JSON:
{ "text": "The conclusion text here" }
DO NOT OUTPUT ANYTHING OTHER THAN VALID JSON.`;
  },

  followUp(question: string, story: Story, mode: NarrativeMode): string {
    return `You are an expert researcher answering a follow-up question about an origin story.

${modeDirectives(mode)}

STORY CONTEXT:
Title: ${story.title}
Theme: ${story.theme}
Opening: ${story.opening}
${story.chapters.map((ch, i) => `Chapter ${i + 1} — ${ch.title}: ${ch.text}`).join("\n")}
Conclusion: ${story.conclusion}

QUESTION: "${question}"

Provide a thoughtful response (~100-150 words) that respects the TONE and DEPTH directives above.

${localeSuffix()}
Respond ONLY with valid JSON:
{ "answer": "Your response here" }
DO NOT OUTPUT ANYTHING OTHER THAN VALID JSON.`;
  },

  quickAction(action: QuickAction, story: Story, mode: NarrativeMode): string {
    return `You are an expert analyst responding to a specific request about an origin story.

${modeDirectives(mode)}

STORY CONTEXT:
Title: ${story.title}
Theme: ${story.theme}
Opening: ${story.opening}
${story.chapters.map((ch, i) => `Chapter ${i + 1} — ${ch.title}: ${ch.text}`).join("\n")}
Conclusion: ${story.conclusion}

YOUR TASK: ${action.promptVerb}

Write approximately 120-160 words. Respect TONE and DEPTH directives fully.

${localeSuffix()}
Respond ONLY with valid JSON:
{ "answer": "Your response here" }
DO NOT OUTPUT ANYTHING OTHER THAN VALID JSON.`;
  },
} as const;


// ===== src/services/ai.service.ts =====

import { safeParse } from "../utils/jsonParser";
import { promptBuilder } from "../utils/promptBuilder";
import type {
  ChapterResult,
  ConclusionResult,
  FollowUpResponse,
  NarrativeMode,
  OpeningResult,
  Plan,
  QuickAction,
  Story,
} from "../types/story.types";

async function callClaude(prompt: string): Promise<string> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (window as any).claude.complete(prompt);
}

async function withRetry(prompt: string, maxAttempts = 3): Promise<string> {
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

export const aiService = {
  async generatePlan(topic: string, mode: NarrativeMode): Promise<Plan> {
    return safeParse<Plan>(await withRetry(promptBuilder.plan(topic, mode)));
  },

  async generateOpening(
    topic: string,
    plan: Plan,
    mode: NarrativeMode
  ): Promise<OpeningResult> {
    return safeParse<OpeningResult>(
      await withRetry(promptBuilder.opening(topic, plan, mode))
    );
  },

  async generateChapter(
    topic: string,
    plan: Plan,
    chapterStructure: Plan["structure"][number],
    storyContext: string,
    mode: NarrativeMode
  ): Promise<ChapterResult> {
    return safeParse<ChapterResult>(
      await withRetry(
        promptBuilder.chapter(topic, plan, chapterStructure, storyContext, mode)
      )
    );
  },

  async generateConclusion(
    topic: string,
    plan: Plan,
    storyContext: string,
    mode: NarrativeMode
  ): Promise<ConclusionResult> {
    return safeParse<ConclusionResult>(
      await withRetry(promptBuilder.conclusion(topic, plan, storyContext, mode))
    );
  },

  async answerFollowUp(
    question: string,
    story: Story,
    mode: NarrativeMode
  ): Promise<FollowUpResponse> {
    return safeParse<FollowUpResponse>(
      await withRetry(promptBuilder.followUp(question, story, mode))
    );
  },

  async executeQuickAction(
    action: QuickAction,
    story: Story,
    mode: NarrativeMode
  ): Promise<FollowUpResponse> {
    return safeParse<FollowUpResponse>(
      await withRetry(promptBuilder.quickAction(action, story, mode))
    );
  },
} as const;


// ===== src/hooks/useNarration.ts  (NEW) =====

import { useCallback, useEffect, useRef, useState } from "react";
import type { NarrationStatus, Story } from "../types/story.types";

function storyToNarrationScript(story: Story): string {
  return [
    story.title + ".",
    story.theme + ".",
    story.opening,
    ...story.chapters.map((ch) => `${ch.title}. ${ch.text}`),
    "The Revelation. " + story.conclusion,
  ].join("  ");
}

export interface NarrationEngine {
  status: NarrationStatus;
  isSupported: boolean;
  play: () => void;
  pause: () => void;
  stop: () => void;
}

export function useNarration(story: Story | null): NarrationEngine {
  const [status, setStatus] = useState<NarrationStatus>("idle");
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const isSupported =
    typeof window !== "undefined" && "speechSynthesis" in window;

  // Clean up on unmount or story change
  useEffect(() => {
    return () => {
      if (isSupported) window.speechSynthesis.cancel();
    };
  }, [isSupported, story]);

  const play = useCallback(() => {
    if (!isSupported || !story) return;

    if (status === "paused") {
      window.speechSynthesis.resume();
      setStatus("playing");
      return;
    }

    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(storyToNarrationScript(story));
    utt.rate = 0.92;
    utt.pitch = 1.02;

    // Pick a richer voice if available
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(
      (v) =>
        v.lang.startsWith("en") &&
        (v.name.includes("Google") || v.name.includes("Samantha") || v.name.includes("Daniel"))
    );
    if (preferred) utt.voice = preferred;

    utt.onend = () => setStatus("idle");
    utt.onerror = () => setStatus("idle");

    utteranceRef.current = utt;
    window.speechSynthesis.speak(utt);
    setStatus("playing");
  }, [isSupported, story, status]);

  const pause = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.pause();
    setStatus("paused");
  }, [isSupported]);

  const stop = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setStatus("idle");
  }, [isSupported]);

  return { status, isSupported, play, pause, stop };
}


// ===== src/hooks/useStoryEngine.ts =====

import { useCallback, useState } from "react";
import { aiService } from "../services/ai.service";
import { getQuickActions } from "../utils/modeConfig";
import { t } from "../utils/locales";
import type {
  Chapter,
  FollowUpState,
  GenerationPhase,
  GenerationState,
  NarrativeMode,
  QuickActionId,
  Story,
} from "../types/story.types";

interface StoryEngineState {
  topic: string;
  mode: NarrativeMode;
  story: Story | null;
  generation: GenerationState;
  followUp: FollowUpState;
}

interface StoryEngineActions {
  setTopic: (topic: string) => void;
  setMode: (mode: NarrativeMode) => void;
  setFollowUpQuestion: (q: string) => void;
  generateStory: () => Promise<void>;
  submitFollowUp: () => Promise<void>;
  submitQuickAction: (id: QuickActionId) => Promise<void>;
  reset: () => void;
}

export type StoryEngine = StoryEngineState & StoryEngineActions;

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
  mode: "story",
  story: null,
  generation: IDLE_GENERATION,
  followUp: INITIAL_FOLLOW_UP,
};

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

  const setMode = useCallback(
    (mode: NarrativeMode) => setState((prev) => ({ ...prev, mode })),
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
    const { topic, mode } = state;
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
      const plan = await aiService.generatePlan(topic, mode);

      setPhase("opening");
      const opening = await aiService.generateOpening(topic, plan, mode);

      setPhase("chapters");
      const chapters: Chapter[] = [];
      let storyContext = opening.summary;

      for (const cs of plan.structure) {
        const result = await aiService.generateChapter(
          topic,
          plan,
          cs,
          storyContext,
          mode
        );
        chapters.push({ title: cs.title, text: result.text });
        storyContext += ` ${result.summary}`;
      }

      setPhase("conclusion");
      const conclusion = await aiService.generateConclusion(
        topic,
        plan,
        storyContext,
        mode
      );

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
  }, [state.topic, state.mode, setPhase]);

  const submitFollowUp = useCallback(async () => {
    const { story, mode, followUp } = state;
    if (!story || !followUp.question.trim()) return;

    setState((prev) => ({
      ...prev,
      followUp: { ...prev.followUp, isLoading: true, answer: "", error: null },
    }));

    try {
      const { answer } = await aiService.answerFollowUp(
        followUp.question,
        story,
        mode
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
  }, [state.story, state.mode, state.followUp.question]);

  const submitQuickAction = useCallback(
    async (id: QuickActionId) => {
      const { story, mode } = state;
      if (!story) return;

      const action = getQuickActions().find((a) => a.id === id);
      if (!action) return;

      setState((prev) => ({
        ...prev,
        followUp: {
          question: action.label,
          answer: "",
          isLoading: true,
          error: null,
        },
      }));

      try {
        const { answer } = await aiService.executeQuickAction(
          action,
          story,
          mode
        );
        setState((prev) => ({
          ...prev,
          followUp: { ...prev.followUp, answer, isLoading: false },
        }));
      } catch (err) {
        console.error("[useStoryEngine] submitQuickAction:", err);
        setState((prev) => ({
          ...prev,
          followUp: {
            ...prev.followUp,
            isLoading: false,
            error: t("followUpError"),
          },
        }));
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.story, state.mode]
  );

  const reset = useCallback(() => setState(INITIAL_STATE), []);

  return {
    ...state,
    setTopic,
    setMode,
    setFollowUpQuestion,
    generateStory,
    submitFollowUp,
    submitQuickAction,
    reset,
  };
}


// ===== src/components/ModeSelector.tsx  (NEW) =====

import React from "react";
import { getModeConfigs } from "../utils/modeConfig";
import { t } from "../utils/locales";
import type { NarrativeMode } from "../types/story.types";

interface Props {
  selected: NarrativeMode;
  onChange: (mode: NarrativeMode) => void;
  disabled?: boolean;
}

export const ModeSelector: React.FC<Props> = ({
  selected,
  onChange,
  disabled = false,
}) => {
  const modes = getModeConfigs();

  return (
    <div className="mb-6">
      <p className="text-xs font-sans font-semibold uppercase tracking-widest text-gray-400 mb-3 text-center">
        {t("chooseMode")}
      </p>
      <div className="grid grid-cols-4 gap-2">
        {modes.map((mode) => {
          const isActive = selected === mode.id;
          return (
            <button
              key={mode.id}
              onClick={() => onChange(mode.id)}
              disabled={disabled}
              aria-pressed={isActive}
              aria-label={`${mode.label}: ${mode.tagline}`}
              className={[
                "flex flex-col items-center gap-1 rounded-xl border-2 px-2 py-3",
                "transition-all duration-200 text-center",
                "disabled:opacity-40 disabled:cursor-not-allowed",
                isActive
                  ? "border-amber-700 bg-amber-50 shadow-sm"
                  : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50",
              ].join(" ")}
            >
              <span className="text-xl leading-none">{mode.icon}</span>
              <span
                className={`text-sm font-serif font-semibold leading-tight ${
                  isActive ? "text-amber-800" : "text-gray-700"
                }`}
              >
                {mode.label}
              </span>
              <span className="text-[10px] font-sans text-gray-400 leading-tight">
                {mode.tagline}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};


// ===== src/components/NarrationBar.tsx  (NEW) =====

import React from "react";
import { Play, Pause, Square } from "lucide-react";
import type { NarrationEngine } from "../hooks/useNarration";
import { t } from "../utils/locales";

interface Props {
  engine: NarrationEngine;
}

export const NarrationBar: React.FC<Props> = ({ engine }) => {
  if (!engine.isSupported) {
    return (
      <p className="text-xs font-sans text-gray-400 italic text-center py-1">
        {t("narrationUnavailable")}
      </p>
    );
  }

  const isPlaying = engine.status === "playing";
  const isPaused = engine.status === "paused";
  const isActive = isPlaying || isPaused;

  return (
    <div className="flex items-center gap-2">
      {/* Play / Pause */}
      <button
        onClick={isPlaying ? engine.pause : engine.play}
        aria-label={isPlaying ? t("pauseNarration") : isPaused ? t("resumeNarration") : t("listenToStory")}
        className={[
          "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-serif",
          "border transition-all duration-200",
          isActive
            ? "border-amber-600 bg-amber-50 text-amber-800 hover:bg-amber-100"
            : "border-gray-300 text-gray-700 hover:bg-white hover:border-gray-400",
        ].join(" ")}
      >
        {isPlaying ? (
          <><Pause className="w-4 h-4" aria-hidden="true" />{t("pauseNarration")}</>
        ) : isPaused ? (
          <><Play className="w-4 h-4" aria-hidden="true" />{t("resumeNarration")}</>
        ) : (
          <><Play className="w-4 h-4" aria-hidden="true" />{t("listenToStory")}</>
        )}
      </button>

      {/* Stop — only visible when active */}
      {isActive && (
        <button
          onClick={engine.stop}
          aria-label="Stop narration"
          className="p-2 rounded-lg border border-gray-300 text-gray-500
                     hover:bg-white hover:border-gray-400 transition-all duration-200"
        >
          <Square className="w-4 h-4" aria-hidden="true" />
        </button>
      )}

      {/* Animated waveform indicator */}
      {isPlaying && (
        <div className="flex items-end gap-[3px] h-5" aria-hidden="true">
          {[0, 0.15, 0.3, 0.15, 0].map((delay, i) => (
            <span
              key={i}
              className="w-[3px] bg-amber-600 rounded-full"
              style={{
                height: "100%",
                animation: `narration-wave 0.8s ease-in-out ${delay}s infinite alternate`,
              }}
            />
          ))}
          <style>{`
            @keyframes narration-wave {
              from { transform: scaleY(0.2); }
              to   { transform: scaleY(1); }
            }
          `}</style>
        </div>
      )}
    </div>
  );
};


// ===== src/components/StoryTimeline.tsx  (NEW) =====

import React, { useState } from "react";
import type { Story } from "../types/story.types";
import { t } from "../utils/locales";

interface Props {
  story: Story;
}

interface TimelineNode {
  label: string;
  preview: string;
  anchor: string;
}

function buildNodes(story: Story): TimelineNode[] {
  const nodes: TimelineNode[] = [
    {
      label: t("timelineOpening"),
      preview: story.opening.slice(0, 80) + "…",
      anchor: "section-opening",
    },
    ...story.chapters.map((ch, i) => ({
      label: ch.title,
      preview: ch.text.slice(0, 80) + "…",
      anchor: `section-chapter-${i}`,
    })),
    {
      label: t("timelineConclusion"),
      preview: story.conclusion.slice(0, 80) + "…",
      anchor: "section-conclusion",
    },
  ];
  return nodes;
}

export const StoryTimeline: React.FC<Props> = ({ story }) => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const nodes = buildNodes(story);

  const scrollTo = (anchor: string, idx: number) => {
    setActiveIdx(idx);
    const el = document.getElementById(anchor);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-gray-50 border-b border-gray-200 px-12 py-5">
      <p className="text-[10px] font-sans font-semibold uppercase tracking-widest text-gray-400 mb-3">
        {t("storyTimeline")}
      </p>
      <div className="flex items-center gap-0 overflow-x-auto pb-1">
        {nodes.map((node, idx) => (
          <React.Fragment key={idx}>
            {/* Node */}
            <div className="flex flex-col items-center flex-shrink-0 group">
              <button
                onClick={() => scrollTo(node.anchor, idx)}
                aria-label={`Jump to: ${node.label}`}
                className="flex flex-col items-center gap-1"
              >
                {/* Dot */}
                <span
                  className={[
                    "w-3 h-3 rounded-full border-2 transition-all duration-200",
                    activeIdx === idx
                      ? "bg-amber-700 border-amber-700 scale-125"
                      : "bg-white border-gray-400 group-hover:border-amber-600",
                  ].join(" ")}
                />
                {/* Label */}
                <span
                  className={[
                    "text-[11px] font-serif max-w-[80px] text-center leading-tight transition-colors",
                    activeIdx === idx
                      ? "text-amber-800 font-semibold"
                      : "text-gray-500 group-hover:text-gray-800",
                  ].join(" ")}
                >
                  {node.label}
                </span>
              </button>

              {/* Tooltip preview on hover */}
              <div className="relative">
                <div
                  className="absolute z-10 hidden group-hover:block bottom-full mb-2 left-1/2
                              -translate-x-1/2 w-48 bg-gray-900 text-white text-[10px] font-sans
                              rounded-lg p-2 leading-relaxed shadow-xl pointer-events-none"
                >
                  {node.preview}
                  <span className="absolute top-full left-1/2 -translate-x-1/2
                                   border-4 border-transparent border-t-gray-900" />
                </div>
              </div>
            </div>

            {/* Connector line */}
            {idx < nodes.length - 1 && (
              <div
                className={[
                  "flex-1 h-px min-w-[20px] mx-1 transition-colors duration-300",
                  activeIdx !== null && idx < activeIdx
                    ? "bg-amber-500"
                    : "bg-gray-300",
                ].join(" ")}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};


// ===== src/components/QuickActions.tsx  (NEW) =====

import React from "react";
import { getQuickActions } from "../utils/modeConfig";
import { t } from "../utils/locales";
import type { QuickActionId } from "../types/story.types";

interface Props {
  isLoading: boolean;
  onAction: (id: QuickActionId) => void;
}

export const QuickActions: React.FC<Props> = ({ isLoading, onAction }) => {
  const actions = getQuickActions();

  return (
    <div className="mb-5">
      <p className="text-xs font-sans font-semibold uppercase tracking-widest text-gray-400 mb-3 text-center">
        {t("quickActions")}
      </p>
      <div className="flex flex-wrap gap-2 justify-center">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={() => onAction(action.id)}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300
                       text-sm font-serif text-gray-700 bg-white
                       hover:border-amber-600 hover:text-amber-800 hover:bg-amber-50
                       disabled:opacity-40 disabled:cursor-not-allowed
                       transition-all duration-200 shadow-sm"
          >
            <span aria-hidden="true">{action.icon}</span>
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
};


// ===== src/components/StoryViewer.tsx =====

import React, { useState } from "react";
import { Book, Download, Copy, Check } from "lucide-react";
import type { FollowUpState, NarrativeMode, QuickActionId, Story } from "../types/story.types";
import { t } from "../utils/locales";
import { getModeConfig } from "../utils/modeConfig";
import { downloadStory, copyStoryToClipboard } from "../utils/storyExport";
import { ErrorBanner } from "./ErrorBanner";
import { StoryTimeline } from "./StoryTimeline";
import { NarrationBar } from "./NarrationBar";
import { QuickActions } from "./QuickActions";
import { useNarration } from "../hooks/useNarration";

interface Props {
  story: Story;
  mode: NarrativeMode;
  followUp: FollowUpState;
  onFollowUpChange: (value: string) => void;
  onFollowUpSubmit: () => void;
  onQuickAction: (id: QuickActionId) => void;
  onReset: () => void;
}

export const StoryViewer: React.FC<Props> = ({
  story,
  mode,
  followUp,
  onFollowUpChange,
  onFollowUpSubmit,
  onQuickAction,
  onReset,
}) => {
  const [copied, setCopied] = useState(false);
  const narration = useNarration(story);
  const modeConfig = getModeConfig(mode);

  const handleCopy = async () => {
    const ok = await copyStoryToClipboard(story);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden
                    transition-all duration-300">
      {/* ── Cover ── */}
      <div className="bg-amber-800 p-12 text-center text-white">
        {/* Mode badge on cover */}
        <div className="flex justify-center mb-4">
          <span className="inline-flex items-center gap-1.5 bg-amber-900/60 border border-amber-600/40
                           text-amber-200 text-xs font-sans font-semibold uppercase tracking-widest
                           rounded-full px-3 py-1">
            <span aria-hidden="true">{modeConfig.icon}</span>
            {modeConfig.label}
          </span>
        </div>
        <h1 className="text-4xl font-serif font-normal mb-4 leading-tight">
          {story.title}
        </h1>
        <p className="text-xl font-serif italic opacity-90">{story.theme}</p>
        <div className="mt-8 flex justify-center">
          <Book className="w-12 h-12 opacity-80" aria-hidden="true" />
        </div>
      </div>

      {/* ── Timeline ── */}
      <StoryTimeline story={story} />

      {/* ── Action bar ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-12 py-4
                      border-b border-gray-100 bg-gray-50">
        {/* Narration */}
        <NarrationBar engine={narration} />

        {/* Export */}
        <div className="flex items-center gap-2">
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
      </div>

      {/* ── Story body ── */}
      <div className="p-12 space-y-12">
        {/* Opening */}
        <div id="section-opening" className="prose prose-lg max-w-none scroll-mt-4">
          <span className="text-6xl float-left font-serif text-amber-700 leading-none mr-3 mt-1">
            {story.opening.charAt(0)}
          </span>
          <span className="text-gray-900 font-serif leading-relaxed text-lg">
            {story.opening.substring(1)}
          </span>
        </div>

        {/* Chapters */}
        {story.chapters.map((ch, idx) => (
          <div
            key={idx}
            id={`section-chapter-${idx}`}
            className="border-t border-gray-200 pt-12 scroll-mt-4"
          >
            <h3 className="text-2xl font-serif text-gray-900 mb-6 text-center">
              {ch.title}
            </h3>
            <p className="text-gray-900 font-serif leading-relaxed text-lg">{ch.text}</p>
          </div>
        ))}

        {/* Revelation */}
        <div id="section-conclusion" className="border-t border-gray-200 pt-12 scroll-mt-4">
          <h3 className="text-2xl font-serif text-gray-900 mb-6 text-center">
            {t("theRevelation")}
          </h3>
          <p className="text-gray-900 font-serif leading-relaxed text-lg">
            {story.conclusion}
          </p>
        </div>

        {/* Follow-up answer */}
        {followUp.answer && (
          <div className="border-t border-gray-200 pt-12 animate-fadeIn">
            <h3 className="text-2xl font-serif text-gray-900 mb-6 text-center">
              {t("furtherExploration")}
            </h3>
            {followUp.question && (
              <p className="text-sm font-sans text-gray-500 text-center mb-4 italic">
                "{followUp.question}"
              </p>
            )}
            <p className="text-gray-900 font-serif leading-relaxed text-lg">
              {followUp.answer}
            </p>
          </div>
        )}

        {followUp.error && <ErrorBanner message={followUp.error} />}
      </div>

      {/* ── Footer interactions ── */}
      <div className="bg-gray-50 p-8 border-t border-gray-200 space-y-6">
        {/* Quick action buttons */}
        <QuickActions isLoading={followUp.isLoading} onAction={onQuickAction} />

        <div className="border-t border-gray-200 pt-6">
          {/* Free-text follow-up */}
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
                         disabled:opacity-50 transition-all"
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
                  <span
                    className="w-4 h-4 border-2 border-white border-t-transparent
                               rounded-full animate-spin"
                    aria-hidden="true"
                  />
                  {t("researching")}
                </>
              ) : (
                t("ask")
              )}
            </button>
          </div>
        </div>

        <div className="text-center pt-2">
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


// ===== src/components/StoryInput.tsx =====

import React from "react";
import { ChevronRight } from "lucide-react";
import { t } from "../utils/locales";
import type { NarrativeMode } from "../types/story.types";
import { ModeSelector } from "./ModeSelector";

interface Props {
  topic: string;
  mode: NarrativeMode;
  isGenerating: boolean;
  onTopicChange: (value: string) => void;
  onModeChange: (mode: NarrativeMode) => void;
  onSubmit: () => void;
}

export const StoryInput: React.FC<Props> = ({
  topic,
  mode,
  isGenerating,
  onTopicChange,
  onModeChange,
  onSubmit,
}) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 mb-8">
    <div className="text-center mb-8">
      <h2 className="text-2xl font-serif text-gray-900 mb-4">
        {t("whatOriginStory")}
      </h2>
      <p className="text-gray-600 font-serif">{t("enterAnything")}</p>
    </div>

    <ModeSelector selected={mode} onChange={onModeChange} disabled={isGenerating} />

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
                   disabled:opacity-50 transition-all"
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
            <span
              className="w-5 h-5 border-2 border-white border-t-transparent
                         rounded-full animate-spin"
              aria-hidden="true"
            />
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


// ===== src/App.tsx =====

import React from "react";
import { Book, Feather } from "lucide-react";
import { useStoryEngine } from "./hooks/useStoryEngine";
import { StoryInput } from "./components/StoryInput";
import { StoryViewer } from "./components/StoryViewer";
import { ProgressView } from "./components/ProgressView";
import { ErrorBanner } from "./components/ErrorBanner";
import { getModeConfig } from "./utils/modeConfig";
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
  const activeModeConfig = getModeConfig(engine.mode);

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

          {/* Active mode indicator — shown when story is loading or ready */}
          {(isGenerating || engine.story) && (
            <div className="mt-4 inline-flex items-center gap-2 bg-amber-50 border border-amber-200
                            rounded-full px-4 py-1.5 text-sm font-serif text-amber-800
                            animate-fadeIn">
              <span aria-hidden="true">{activeModeConfig.icon}</span>
              <span>{activeModeConfig.label} Mode</span>
              <span className="text-amber-400">—</span>
              <span className="text-amber-600 italic">{activeModeConfig.tagline}</span>
            </div>
          )}
        </header>

        {/* ── Error banner ── */}
        {hasError && engine.generation.errorMessage && (
          <ErrorBanner
            message={engine.generation.errorMessage}
            onDismiss={engine.reset}
          />
        )}

        {/* ── Input + mode selector ── */}
        {!engine.story && (
          <StoryInput
            topic={engine.topic}
            mode={engine.mode}
            isGenerating={isGenerating}
            onTopicChange={engine.setTopic}
            onModeChange={engine.setMode}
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
            mode={engine.mode}
            followUp={engine.followUp}
            onFollowUpChange={engine.setFollowUpQuestion}
            onFollowUpSubmit={engine.submitFollowUp}
            onQuickAction={engine.submitQuickAction}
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


// ===== src/index.css  (APPEND these lines) =====
/*
Add to your existing index.css:

@layer utilities {
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(6px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .animate-fadeIn {
    animation: fadeIn 0.35s ease-out both;
  }
}
*/
