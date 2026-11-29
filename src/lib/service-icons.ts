import {
  Bot,
  BrainCircuit,
  Building2,
  Cloud,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Palette,
  PenTool,
  Plug,
  Rocket,
  Server,
  ServerCog,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export const serviceIconMap: Record<string, LucideIcon> = {
  "ai-development": BrainCircuit,
  "software-development": Code2,
  "saas-development": Layers,
  "ui-ux-design": Palette,
  "ecommerce-development": ShoppingBag,
  "cloud-deployment": Cloud,
};

export const groupIconMap: Record<string, LucideIcon> = {
  "Generative AI Applications": Sparkles,
  "AI Assistants & Chatbots": Bot,
  "Retrieval-Augmented Generation": Database,
  "AI Automation": Workflow,
  "Local AI & LLM Infrastructure": Server,
  "Full-Stack Web Development": Globe,
  "MERN Stack Development": Layers,
  "Enterprise Applications": Building2,
  "API Development & Integration": Plug,
  "Database Engineering": Database,
  "Custom SaaS Development": Rocket,
  "Platform Foundations": ShieldCheck,
  "Deployment lifecycle": ServerCog,
};

export function getServiceIcon(slug: string): LucideIcon {
  return serviceIconMap[slug] ?? Cpu;
}

export function getGroupIcon(groupName: string, serviceSlug: string): LucideIcon {
  if (groupIconMap[groupName]) return groupIconMap[groupName];
  if (serviceSlug === "ui-ux-design") return PenTool;
  if (serviceSlug === "ecommerce-development") return Store;
  return getServiceIcon(serviceSlug);
}
