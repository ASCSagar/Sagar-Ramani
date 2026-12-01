import { getPublishedProjects, type ProjectEntry } from "@/data/projects";

export interface SkillProjectReference {
  slug: string;
  title: string;
  employer: string;
  category: string;
}

/**
 * Curated architectural relationships connecting each technology inside skillsData
 * to directly complementary skills from the same verified skill directory.
 */
export const SKILL_CONNECTIONS: Record<string, string[]> = {
  JavaScript: ["TypeScript", "React", "Next.js", "Node.js", "Express.js"],
  TypeScript: ["JavaScript", "React", "Next.js", "Node.js", "GraphQL"],
  Python: ["Django", "Django REST Framework", "FastAPI", "Playwright", "OpenAI API"],
  HTML: ["CSS", "React", "Next.js", "Tailwind CSS", "Responsive Web Development"],
  CSS: ["HTML", "Tailwind CSS", "Material UI", "Bootstrap", "Responsive Web Development"],

  React: ["TypeScript", "Next.js", "Redux", "Redux Toolkit", "React Hooks"],
  "Next.js": ["React", "TypeScript", "Tailwind CSS", "GraphQL", "REST APIs"],
  Redux: ["React", "Redux Toolkit", "React Hooks", "JavaScript"],
  "Redux Toolkit": ["React", "Redux", "TypeScript", "REST APIs"],
  "React Hooks": ["React", "TypeScript", "Redux", "Responsive Web Development"],
  "Responsive Web Development": ["HTML", "CSS", "Tailwind CSS", "Bootstrap", "React"],

  "Node.js": ["Express.js", "TypeScript", "REST APIs", "MongoDB", "PostgreSQL"],
  "Express.js": ["Node.js", "REST APIs", "JWT", "MongoDB", "Webhooks"],
  Django: ["Python", "Django REST Framework", "PostgreSQL", "Celery", "RBAC"],
  "Django REST Framework": ["Django", "Python", "REST APIs", "JWT", "PostgreSQL"],
  FastAPI: ["Python", "REST APIs", "OpenAI API", "Docker"],

  MongoDB: ["Node.js", "Express.js", "REST APIs", "JavaScript"],
  PostgreSQL: ["Django", "Django REST Framework", "Hasura", "GraphQL", "Node.js"],
  MySQL: ["Node.js", "Django", "REST APIs"],
  Redis: ["Celery", "Django", "Node.js", "Docker"],

  "Tailwind CSS": ["Next.js", "React", "CSS", "Responsive Web Development"],
  "Material UI": ["React", "TypeScript", "Responsive Web Development"],
  Bootstrap: ["React", "CSS", "Responsive Web Development"],

  "REST APIs": ["Django REST Framework", "Express.js", "Postman", "JWT", "Webhooks"],
  GraphQL: ["Next.js", "React", "Hasura", "PostgreSQL", "TypeScript"],
  Hasura: ["GraphQL", "PostgreSQL", "RBAC", "JWT"],
  Webhooks: ["REST APIs", "Express.js", "Node.js", "AI Integration"],
  OAuth: ["JWT", "RBAC", "REST APIs", "Next.js"],
  JWT: ["OAuth", "RBAC", "REST APIs", "Django REST Framework"],
  RBAC: ["JWT", "OAuth", "Hasura", "Django"],

  "OpenAI API": ["AI Integration", "Python", "RAG concepts", "REST APIs"],
  "AI Integration": ["OpenAI API", "RAG concepts", "Web Automation", "Webhooks"],
  Playwright: ["Python", "Web Automation", "TypeScript"],
  "Web Automation": ["Playwright", "Python", "AI Integration"],
  "RAG concepts": ["OpenAI API", "AI Integration", "Python", "PostgreSQL"],

  Git: ["GitHub", "VS Code", "Cursor"],
  GitHub: ["Git", "Docker", "Cursor"],
  Postman: ["REST APIs", "GraphQL", "JWT"],
  "VS Code": ["TypeScript", "Python", "Git"],
  Docker: ["PostgreSQL", "Redis", "FastAPI", "Django"],
  Celery: ["Django", "Python", "Redis"],
  Kafka: ["Python", "Node.js", "Docker"],

  "Google Antigravity": ["Cursor", "Claude", "Gemini", "OpenAI Codex"],
  Cursor: ["Google Antigravity", "Claude", "TypeScript", "Git"],
  "OpenAI Codex": ["OpenAI API", "Google Antigravity", "Python", "TypeScript"],
  Claude: ["Google Antigravity", "Cursor", "TypeScript"],
  Gemini: ["Google Antigravity", "AI Integration", "Python"],
};

export function getSkillProjectMap(): Record<string, SkillProjectReference[]> {
  const published = getPublishedProjects();
  const map: Record<string, SkillProjectReference[]> = {};

  for (const project of published) {
    const ref: SkillProjectReference = {
      slug: project.slug,
      title: project.title,
      employer: project.employer,
      category: project.category,
    };

    for (const tech of project.technologies) {
      if (!map[tech]) map[tech] = [];
      if (!map[tech].some((item) => item.slug === project.slug)) {
        map[tech].push(ref);
      }
    }
  }

  return map;
}

export function resolveRelatedSkills(
  skillName: string,
  allSkillNames: Set<string>
): string[] {
  const candidates = SKILL_CONNECTIONS[skillName] ?? [];
  return candidates.filter((name) => name !== skillName && allSkillNames.has(name));
}

export type { ProjectEntry };
