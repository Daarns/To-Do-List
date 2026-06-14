export const SITE_NAME = "Playful Tasks";

export const SITE_TITLE = "Playful Tasks | To Do List, Kanban & Task Board by Daarn";

export const SITE_DESCRIPTION =
  "Playful Tasks is a private browser-based to-do list and kanban board by Daarn and Nandana Aruna Apta Baswara. Organize tasks locally with cards, kanban, and light or dark themes.";

export const SITE_KEYWORDS = [
  "To Do List",
  "Kanban",
  "Task Board",
  "Task Manager",
  "Productivity",
  "Playful Tasks",
  "Personal Task Manager",
  "Browser To-Do App",
  "Local Storage Task Board",
  "Lightweight Kanban App",
  "Daarn",
  "Nandana",
  "M Nandana Aruna Apta Baswara",
];

export const SITE_AUTHORS = [
  { name: "Daarn" },
  { name: "Nandana" },
  { name: "M Nandana Aruna Apta Baswara" },
];

export const SITE_IMAGE = "/images/landing-page.png";

export const SITE_IMAGE_ALT =
  "Playful Tasks landing page preview showing a to-do list and kanban board by Daarn and Nandana Aruna Apta Baswara.";

export function getSiteUrl(): URL {
  const productionFallbackUrl = "https://playful-task.vercel.app";

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : productionFallbackUrl);

  return new URL(siteUrl);
}