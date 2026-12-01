import { createServerFn } from "@tanstack/react-start";
import {
  faqs,
  industries,
  process as deliveryProcess,
  projects,
  services,
  stack,
  values,
  whyUs,
} from "@/lib/content";

export type ChatRole = "user" | "model";

export type NavAction = {
  label: string;
  to: AppRoute;
};

export type ChatPoint = {
  title: string;
  detail: string;
};

export type ChatMessage = {
  id: string;
  role: ChatRole;
  text: string;
  points?: ChatPoint[];
  actions?: NavAction[];
};

export const APP_ROUTES = [
  {
    to: "/",
    label: "Home",
    desc: "Landing page, overview, featured projects, and 7-step delivery process",
  },
  {
    to: "/services",
    label: "All Services",
    desc: "Interactive overview of all 6 KRAFTIC-AI service practices",
  },
  {
    to: "/services/ai-development",
    label: "AI Solutions",
    desc: "Generative AI, chatbots, RAG, AI automation, local LLMs",
  },
  {
    to: "/services/software-development",
    label: "Software Engineering",
    desc: "Full-stack web, MERN, enterprise apps, APIs, databases",
  },
  {
    to: "/services/saas-development",
    label: "SaaS Platforms",
    desc: "Subscription platforms, multi-user systems, business dashboards",
  },
  {
    to: "/services/ui-ux-design",
    label: "UI/UX Design",
    desc: "User research, wireframes, prototypes, design systems",
  },
  {
    to: "/services/ecommerce-development",
    label: "E-commerce",
    desc: "B2B/B2C marketplaces, catalogues, inventory, checkout",
  },
  {
    to: "/services/cloud-deployment",
    label: "Cloud & Deployment",
    desc: "VPS/cloud servers, Linux, SSL, DNS, monitoring",
  },
  {
    to: "/portfolio",
    label: "Our Work",
    desc: "Interactive project showcase with live website previews",
  },
  {
    to: "/portfolio/flux-corporation",
    label: "Flux Corporation",
    desc: "Corporate website & digital experience case study",
  },
  {
    to: "/portfolio/cottonunique",
    label: "Cottonunique",
    desc: "Sustainable e-commerce & product platform case study",
  },
  {
    to: "/portfolio/kalkata-jewels",
    label: "Kalkata Jewels",
    desc: "B2B jewellery sourcing platform case study",
  },
  {
    to: "/about",
    label: "About KRAFTIC-AI",
    desc: "Company mission, engineering values, and approach",
  },
  {
    to: "/contact",
    label: "Start a Project",
    desc: "Contact form and email to start a project or request a quote",
  },
] as const;

export type AppRoute = (typeof APP_ROUTES)[number]["to"];

const VALID_ROUTE_SET = new Set<string>(APP_ROUTES.map((r) => r.to));

const DEFAULT_ACTIONS: NavAction[] = [
  { label: "Explore Services", to: "/services" },
  { label: "View Projects", to: "/portfolio" },
  { label: "Start a Project", to: "/contact" },
];

const GEMINI_MODELS = ["gemini-2.5-flash", "gemini-2.0-flash"] as const;
const DEFAULT_GEMINI_BASE = "https://generativelanguage.googleapis.com";

function buildSystemInstruction(): string {
  const routesList = APP_ROUTES.map((r) => `- ${r.to} (${r.label}): ${r.desc}`).join("\n");

  const servicesSummary = services
    .map(
      (s) =>
        `- ${s.title} (${s.short}, route: /services/${s.slug}): ${s.intro} Practice areas: ${s.groups
          .map(
            (g) => `${g.name}${g.text ? ` — ${g.text}` : ""} [Deliverables: ${g.items.join(", ")}]`,
          )
          .join(" | ")}.`,
    )
    .join("\n");

  const projectsSummary = projects
    .map(
      (p) =>
        `- ${p.name} (${p.kind}, route: /portfolio/${p.slug}): ${p.description} Key deliverables: ${p.focus.join(", ")}. Live URL: ${p.url}`,
    )
    .join("\n");

  const processSummary = deliveryProcess
    .map(([step, desc], i) => `${i + 1}. ${step}: ${desc}`)
    .join("\n");

  const stackSummary = stack.map(([cat, items]) => `- ${cat}: ${items.join(", ")}`).join("\n");
  const whyUsSummary = whyUs.map(([title, desc]) => `- ${title}: ${desc}`).join("\n");
  const valuesSummary = values.map(([title, desc]) => `- ${title}: ${desc}`).join("\n");
  const faqSummary = faqs.map(([q, a]) => `Q: ${q}\nA: ${a}`).join("\n");

  return [
    "You are the official website assistant for KRAFTIC-AI.",
    "",
    "STRICT SCOPE RULE (MANDATORY):",
    "1. You MUST ONLY answer questions that are directly about KRAFTIC-AI, its website, its services, its capabilities/tech stack, its featured projects/portfolio, its 7-step delivery process, its industries, its company values/about info, its FAQs, or how to contact/hire KRAFTIC-AI.",
    "2. If the user asks ANYTHING outside KRAFTIC-AI (general knowledge, unrelated coding tutorials, math, weather, news, politics, personal advice, jokes, etc.), politely decline in `summary` and use `points` to list 3 specific areas of KRAFTIC-AI you CAN help with.",
    "3. Never invent pricing, timelines, fake clients, or routes not listed below. For quotes or custom timelines, direct the user to /contact or rahulkirad2@gmail.com.",
    "",
    "DETAILED POINT-WISE RESPONSE STYLE (MANDATORY):",
    "- NEVER give vague or generic one-line answers. Always give concrete, detailed, application-specific information grounded in the KRAFTIC-AI data below (mention exact service names, practice areas, deliverables, tools, project names, or process steps).",
    '- Always respond with valid JSON matching: { "summary": string, "points": [{ "title": string, "detail": string }], "actions": [{ "label": string, "to": string }] }.',
    "- `summary`: 1 crisp opening sentence directly framing the answer.",
    "- `points`: ALWAYS provide 3 to 6 detailed point-wise items (each with a clear short `title` and a specific, informative 1–2 sentence `detail` grounded in KRAFTIC-AI's real offerings).",
    "- `actions`: ALWAYS include 1 to 3 relevant navigation buttons using ONLY exact `to` paths from AVAILABLE PAGES.",
    "",
    "AVAILABLE PAGES (use ONLY these exact `to` paths):",
    routesList,
    "",
    "CONTACT:",
    "- Email: rahulkirad2@gmail.com",
    "- Phone: 9028560335",
    "- Address: Ganga Millennia, near The Bishop's School, Kad Nagar, Undri, Pune, Maharashtra 411060, India",
    "- Contact page: /contact",
    "",
    "SERVICES & DELIVERABLES:",
    servicesSummary,
    "",
    "FEATURED PROJECTS:",
    projectsSummary,
    "",
    "7-STEP DELIVERY PROCESS:",
    processSummary,
    "",
    "ENGINEERING STACK & CAPABILITIES:",
    stackSummary,
    "",
    "WHY KRAFTIC-AI:",
    whyUsSummary,
    "",
    "COMPANY VALUES:",
    valuesSummary,
    "",
    `INDUSTRIES: ${industries.join(", ")}.`,
    "",
    "FAQS:",
    faqSummary,
  ].join("\n");
}

const SYSTEM_INSTRUCTION = buildSystemInstruction();

function sanitizeActions(raw: unknown): NavAction[] {
  if (!Array.isArray(raw)) return DEFAULT_ACTIONS.slice(0, 2);

  const seen = new Set<string>();
  const valid: NavAction[] = [];

  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const to = (item as { to?: unknown }).to;
    const label = (item as { label?: unknown }).label;
    if (typeof to !== "string" || !VALID_ROUTE_SET.has(to) || seen.has(to)) continue;
    seen.add(to);
    const routeMeta = APP_ROUTES.find((r) => r.to === to);
    valid.push({
      to: to as AppRoute,
      label:
        typeof label === "string" && label.trim()
          ? label.trim().slice(0, 32)
          : (routeMeta?.label ?? "Explore"),
    });
    if (valid.length >= 3) break;
  }

  return valid.length > 0 ? valid : DEFAULT_ACTIONS.slice(0, 2);
}

function sanitizePoints(raw: unknown): ChatPoint[] {
  if (!Array.isArray(raw)) return [];
  const valid: ChatPoint[] = [];

  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const title = (item as { title?: unknown }).title;
    const detail = (item as { detail?: unknown }).detail;
    if (typeof title === "string" && title.trim() && typeof detail === "string" && detail.trim()) {
      valid.push({ title: title.trim(), detail: detail.trim() });
    }
    if (valid.length >= 6) break;
  }

  return valid;
}

function parseStructuredReply(rawText: string): {
  text: string;
  points: ChatPoint[];
  actions: NavAction[];
} {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");

  try {
    const parsed = JSON.parse(cleaned) as {
      summary?: unknown;
      reply?: unknown;
      points?: unknown;
      actions?: unknown;
    };
    const summary =
      typeof parsed.summary === "string" && parsed.summary.trim()
        ? parsed.summary.trim()
        : typeof parsed.reply === "string" && parsed.reply.trim()
          ? parsed.reply.trim()
          : "";
    const points = sanitizePoints(parsed.points);
    if (summary || points.length > 0) {
      return {
        text: summary || "Here are the details:",
        points,
        actions: sanitizeActions(parsed.actions),
      };
    }
  } catch {
    /* Fall back to plain text + default navigation actions */
  }

  return {
    text: rawText.trim(),
    points: [],
    actions: DEFAULT_ACTIONS.slice(0, 2),
  };
}

/**
 * Built-in grounded KRAFTIC-AI responder used automatically if no LLM API key is configured
 * in the hosting environment, so the chatbot never shows a broken error screen.
 */
function buildLocalKnowledgeReply(question: string): {
  text: string;
  points: ChatPoint[];
  actions: NavAction[];
} {
  const q = question.toLowerCase();

  if (
    /(contact|email|phone|call|address|location|quote|hire|start a project|price|cost|pricing)/.test(
      q,
    )
  ) {
    return {
      text: "You can reach the KRAFTIC-AI team directly to discuss your project requirements, architecture, and timeline:",
      points: [
        {
          title: "Email",
          detail:
            "Send your project brief to rahulkirad2@gmail.com for an architecture-first plan.",
        },
        {
          title: "Phone",
          detail: "Call us directly at 9028560335 to discuss your goals and scope.",
        },
        {
          title: "Office Address",
          detail:
            "Ganga Millennia, near The Bishop's School, Kad Nagar, Undri, Pune, Maharashtra 411060, India (serving clients remotely worldwide).",
        },
      ],
      actions: [
        { label: "Start a Project", to: "/contact" },
        { label: "Explore Services", to: "/services" },
      ],
    };
  }

  if (/(project|portfolio|work|case study|flux|cotton|kalkata|jewel|client)/.test(q)) {
    return {
      text: "Here are KRAFTIC-AI's featured live projects with interactive previews and full case studies:",
      points: projects.map((p) => ({
        title: `${p.name} — ${p.kind}`,
        detail: `${p.description} Key focus: ${p.focus.slice(0, 3).join(", ")}.`,
      })),
      actions: [
        { label: "View All Projects", to: "/portfolio" },
        { label: "Flux Corporation", to: "/portfolio/flux-corporation" },
        { label: "Kalkata Jewels", to: "/portfolio/kalkata-jewels" },
      ],
    };
  }

  if (/(process|step|delivery|workflow|how do you work|methodology|lifecycle)/.test(q)) {
    return {
      text: "KRAFTIC-AI follows a structured 7-step delivery process from idea to production:",
      points: deliveryProcess.slice(0, 6).map(([step, desc], i) => ({
        title: `0${i + 1}. ${step}`,
        detail: desc,
      })),
      actions: [
        { label: "View on Home", to: "/" },
        { label: "Start a Project", to: "/contact" },
      ],
    };
  }

  if (/(ai|llm|rag|chatbot|agent|openai|gemini|ollama|automation)/.test(q)) {
    const ai = services[0]!;
    return {
      text: ai.intro,
      points: ai.groups.map((g) => ({
        title: g.name,
        detail: `${g.text ?? ""} Deliverables: ${g.items.slice(0, 4).join(", ")}.`.trim(),
      })),
      actions: [
        { label: "AI Solutions Blueprint", to: "/services/ai-development" },
        { label: "All Services", to: "/services" },
        { label: "Start a Project", to: "/contact" },
      ],
    };
  }

  if (
    /(service|offer|build|develop|software|saas|ui|ux|design|ecommerce|commerce|cloud|deploy|mern|stack)/.test(
      q,
    )
  ) {
    return {
      text: "KRAFTIC-AI delivers end-to-end engineering across 6 core service practices:",
      points: services.map((s) => ({
        title: s.title,
        detail: `${s.headline} ${s.intro}`,
      })),
      actions: [
        { label: "Explore All Services", to: "/services" },
        { label: "AI Solutions", to: "/services/ai-development" },
        { label: "Start a Project", to: "/contact" },
      ],
    };
  }

  if (/(about|who are you|company|value|why|faq|industr)/.test(q)) {
    return {
      text: "KRAFTIC-AI is an AI-first software engineering studio building custom digital products from discovery to production:",
      points: [
        ...whyUs.slice(0, 3).map(([title, desc]) => ({ title, detail: desc })),
        { title: "Industries Served", detail: industries.slice(0, 6).join(", ") + ", and more." },
      ],
      actions: [
        { label: "About KRAFTIC-AI", to: "/about" },
        { label: "View Projects", to: "/portfolio" },
        { label: "Start a Project", to: "/contact" },
      ],
    };
  }

  return {
    text: "I can only help with questions about KRAFTIC-AI — our services, featured projects, delivery process, and how to work with us:",
    points: [
      {
        title: "AI & Software Services",
        detail:
          "Explore Generative AI, RAG, chatbots, MERN full-stack engineering, SaaS, UI/UX, e-commerce, and cloud deployment.",
      },
      {
        title: "Featured Client Work",
        detail:
          "Inspect live website previews and case studies for Flux Corporation, Cottonunique, and Kalkata Jewels.",
      },
      {
        title: "Start a Project",
        detail: "Reach us at rahulkirad2@gmail.com or 9028560335 to plan your next build.",
      },
    ],
    actions: DEFAULT_ACTIONS,
  };
}

/**
 * Server function for KRAFTIC-AI chat on Netlify, Vercel, and local dev.
 * - On Netlify: automatically uses Netlify AI Gateway's injected GEMINI_API_KEY + GOOGLE_GEMINI_BASE_URL.
 * - On Vercel / local dev: uses GEMINI_API_KEY (or VITE_GEMINI_API_KEY / GOOGLE_API_KEY) if set.
 * - If no key is configured in the environment, seamlessly falls back to the built-in KRAFTIC-AI knowledge engine.
 */
const geminiChatServerFn = createServerFn({ method: "POST" })
  .validator((data: { history: ChatMessage[] }) => data)
  .handler(async ({ data }) => {
    const apiKey = (
      process.env["GEMINI_API_KEY"] ??
      process.env["GOOGLE_API_KEY"] ??
      process.env["VITE_GEMINI_API_KEY"] ??
      ""
    ).trim();

    const lastUserMessage = [...data.history].reverse().find((m) => m.role === "user")?.text ?? "";

    if (!apiKey) {
      return buildLocalKnowledgeReply(lastUserMessage);
    }

    const baseUrl = (process.env["GOOGLE_GEMINI_BASE_URL"] ?? DEFAULT_GEMINI_BASE)
      .trim()
      .replace(/\/$/, "");

    const contents = data.history.map((msg) => {
      const serialized =
        msg.points && msg.points.length > 0
          ? `${msg.text}\n${msg.points.map((p) => `- ${p.title}: ${p.detail}`).join("\n")}`
          : msg.text;
      return {
        role: msg.role,
        parts: [{ text: serialized }],
      };
    });

    const body = JSON.stringify({
      systemInstruction: {
        parts: [{ text: SYSTEM_INSTRUCTION }],
      },
      contents,
      generationConfig: {
        temperature: 0.35,
        maxOutputTokens: 900,
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            summary: { type: "STRING" },
            points: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  title: { type: "STRING" },
                  detail: { type: "STRING" },
                },
                required: ["title", "detail"],
              },
            },
            actions: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  label: { type: "STRING" },
                  to: { type: "STRING", enum: APP_ROUTES.map((r) => r.to) },
                },
                required: ["label", "to"],
              },
            },
          },
          required: ["summary", "points", "actions"],
        },
      },
    });

    for (const model of GEMINI_MODELS) {
      try {
        const response = await fetch(`${baseUrl}/v1beta/models/${model}:generateContent`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body,
        });

        if (response.ok) {
          const payload = (await response.json()) as {
            candidates?: Array<{
              content?: { parts?: Array<{ text?: string }> };
            }>;
          };
          const raw = payload.candidates?.[0]?.content?.parts
            ?.map((p) => p.text ?? "")
            .join("")
            .trim();

          if (raw) return parseStructuredReply(raw);
        }

        if (response.status !== 404 && response.status !== 503) {
          break;
        }
      } catch {
        /* Try fallback model or local responder */
      }
    }

    return buildLocalKnowledgeReply(lastUserMessage);
  });

export async function sendGeminiChatMessage(
  history: ChatMessage[],
): Promise<{ text: string; points: ChatPoint[]; actions: NavAction[] }> {
  return geminiChatServerFn({ data: { history } });
}
