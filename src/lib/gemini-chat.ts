import { createServerFn } from "@tanstack/react-start";
import { faqs, industries, process as deliveryProcess, projects, services, stack, values, whyUs } from "@/lib/content";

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
  { to: "/", label: "Home", desc: "Landing page, overview, featured projects, and 7-step delivery process" },
  { to: "/services", label: "All Services", desc: "Interactive overview of all 6 KRAFTIC-AI service practices" },
  { to: "/services/ai-development", label: "AI Solutions", desc: "Generative AI, chatbots, RAG, AI automation, local LLMs" },
  { to: "/services/software-development", label: "Software Engineering", desc: "Full-stack web, MERN, enterprise apps, APIs, databases" },
  { to: "/services/saas-development", label: "SaaS Platforms", desc: "Subscription platforms, multi-user systems, business dashboards" },
  { to: "/services/ui-ux-design", label: "UI/UX Design", desc: "User research, wireframes, prototypes, design systems" },
  { to: "/services/ecommerce-development", label: "E-commerce", desc: "B2B/B2C marketplaces, catalogues, inventory, checkout" },
  { to: "/services/cloud-deployment", label: "Cloud & Deployment", desc: "VPS/cloud servers, Linux, SSL, DNS, monitoring" },
  { to: "/portfolio", label: "Our Work", desc: "Interactive project showcase with live website previews" },
  { to: "/portfolio/flux-corporation", label: "Flux Corporation", desc: "Corporate website & digital experience case study" },
  { to: "/portfolio/cottonunique", label: "Cottonunique", desc: "Sustainable e-commerce & product platform case study" },
  { to: "/portfolio/kalkata-jewels", label: "Kalkata Jewels", desc: "B2B jewellery sourcing platform case study" },
  { to: "/about", label: "About KRAFTIC-AI", desc: "Company mission, engineering values, and approach" },
  { to: "/contact", label: "Start a Project", desc: "Contact form and email to start a project or request a quote" },
] as const;

export type AppRoute = (typeof APP_ROUTES)[number]["to"];

const VALID_ROUTE_SET = new Set<string>(APP_ROUTES.map((r) => r.to));

const DEFAULT_ACTIONS: NavAction[] = [
  { label: "Explore Services", to: "/services" },
  { label: "View Projects", to: "/portfolio" },
  { label: "Start a Project", to: "/contact" },
];

const GEMINI_MODELS = ["gemini-2.5-flash", "gemini-2.0-flash"] as const;
const GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models";

function buildSystemInstruction(): string {
  const routesList = APP_ROUTES.map((r) => `- ${r.to} (${r.label}): ${r.desc}`).join("\n");

  const servicesSummary = services
    .map(
      (s) =>
        `- ${s.title} (${s.short}, route: /services/${s.slug}): ${s.intro} Practice areas: ${s.groups
          .map((g) => `${g.name}${g.text ? ` — ${g.text}` : ""} [Deliverables: ${g.items.join(", ")}]`)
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
      label: typeof label === "string" && label.trim() ? label.trim().slice(0, 32) : (routeMeta?.label ?? "Explore"),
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

function parseStructuredReply(rawText: string): { text: string; points: ChatPoint[]; actions: NavAction[] } {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");

  try {
    const parsed = JSON.parse(cleaned) as { summary?: unknown; reply?: unknown; points?: unknown; actions?: unknown };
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
 * Server function that proxies Gemini chat requests on Netlify, Vercel, and local dev.
 * Reads GEMINI_API_KEY (or VITE_GEMINI_API_KEY) purely on the server so the key is never
 * shipped in client JS bundles or flagged by Netlify Secret Scanning.
 */
const geminiChatServerFn = createServerFn({ method: "POST" })
  .inputValidator((data: { history: ChatMessage[] }) => data)
  .handler(async ({ data }) => {
    const apiKey = (
      process.env["GEMINI_API_KEY"] ??
      process.env["VITE_GEMINI_API_KEY"] ??
      ""
    ).trim();

    if (!apiKey) {
      throw new Error(
        "Gemini API key is not configured on the server. Add GEMINI_API_KEY in your Netlify or Vercel Environment Variables and redeploy.",
      );
    }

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

    let lastError = "Could not reach Gemini right now. Please try again in a moment.";

    for (const model of GEMINI_MODELS) {
      const response = await fetch(`${GEMINI_BASE_URL}/${model}:generateContent`, {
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
        throw new Error("Received an empty response from Gemini.");
      }

      const errPayload = await response.text().catch(() => "");
      lastError = `Gemini API error (${response.status})${errPayload ? `: ${errPayload.slice(0, 180)}` : ""}`;

      if (response.status !== 404 && response.status !== 503) {
        break;
      }
    }

    throw new Error(lastError);
  });

export async function sendGeminiChatMessage(
  history: ChatMessage[],
): Promise<{ text: string; points: ChatPoint[]; actions: NavAction[] }> {
  return geminiChatServerFn({ data: { history } });
}
